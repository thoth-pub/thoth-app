'use client';

import { useReducer } from 'react';

import { useActivePublisherPermissions } from '@/src/entities/publisher';
import { useBulkCreateWorks } from '@/src/entities/work';
import {
  CsvImportPreExecutionRejection,
  extractErrorMessage,
  ImportExecutionError,
} from '@/src/entities/work/model/import-execution.error';
import { trackEvent } from '@/src/shared/analytics';
import type {
  CsvImportPreExecutionViolation,
  ImportExecutionFailure,
  ImportExecutionObserver,
  ImportExecutionProgress,
  ImportExecutionStage,
  ImportExecutionSummary,
  ImportExecutionWorkContext,
  ImportPlan,
  ImportSource,
} from '@/src/shared/types';
import { getDisplayTitle } from '@/src/shared/utils/work';

/**
 * A CSV plan refused before execution (APP-CSV-D11-A, thoth-app#281). `completed` and `issuedMutations` are zero by
 * construction, not by inference: the service's guard runs before its first mutation and its first progress reading,
 * and the state is only entered when no reading arrived. An unknown failure is never read as one.
 */
export type ImportExecutionRejection = {
  total: number;
  completed: 0;
  issuedMutations: 0;
  violations: readonly CsvImportPreExecutionViolation[];
  /** The service's fixed English sentence, for the report. */
  message: string;
};

/**
 * The states a bulk import passes through, held apart so a component can render exactly one
 * of them. `idle` before it starts; `running` while it works, carrying the latest reading;
 * `succeeded`/`failed` afterwards, each carrying what the modal needs to report the outcome;
 * `rejected` when a CSV plan was refused before execution, so nothing was sent at all.
 *
 * `running` may briefly have no `current` — between starting and the first reading — so the UI
 * shows a plain "starting" state rather than inventing a book that is not being processed yet.
 */
export type ImportExecutionState =
  | { phase: 'idle' }
  | {
      phase: 'running';
      source: ImportSource;
      total: number;
      completed: number;
      current: ImportExecutionWorkContext | null;
      stage: ImportExecutionStage | null;
    }
  | { phase: 'succeeded'; source: ImportSource; summary: ImportExecutionSummary; occurredAt: string }
  | { phase: 'failed'; source: ImportSource; failure: ImportExecutionFailure; occurredAt: string }
  | { phase: 'rejected'; source: ImportSource; rejection: ImportExecutionRejection; occurredAt: string };

type ImportExecutionAction =
  | { type: 'start'; source: ImportSource; total: number }
  | { type: 'progress'; progress: ImportExecutionProgress }
  | { type: 'succeed'; occurredAt: string }
  | { type: 'fail'; failure: ImportExecutionFailure; occurredAt: string }
  | { type: 'reject'; rejection: ImportExecutionRejection; occurredAt: string }
  | { type: 'reset' };

const IDLE: ImportExecutionState = { phase: 'idle' };

const reducer = (state: ImportExecutionState, action: ImportExecutionAction): ImportExecutionState => {
  switch (action.type) {
    case 'start':
      return { phase: 'running', source: action.source, total: action.total, completed: 0, current: null, stage: null };

    case 'progress':
      // Readings only mean anything while running; one arriving in any other phase is ignored
      // rather than allowed to resurrect a finished run.
      if (state.phase !== 'running') return state;

      return {
        ...state,
        total: action.progress.total,
        completed: action.progress.completed,
        current: action.progress.current,
        stage: action.progress.stage,
      };

    case 'succeed':
      if (state.phase !== 'running') return state;

      return {
        phase: 'succeeded',
        source: state.source,
        summary: { total: state.total, completed: state.total },
        // Captured once here, at the terminal transition, so the report timestamp is stable and
        // does not move on every re-render the way `new Date()` in the view would.
        occurredAt: action.occurredAt,
      };

    case 'fail':
      if (state.phase !== 'running') return state;

      return { phase: 'failed', source: state.source, failure: action.failure, occurredAt: action.occurredAt };

    case 'reject':
      // Terminal, and only from a run in flight, exactly like `succeed` and `fail`.
      if (state.phase !== 'running') return state;

      return { phase: 'rejected', source: state.source, rejection: action.rejection, occurredAt: action.occurredAt };

    case 'reset':
      return IDLE;

    default:
      return state;
  }
};

/**
 * Turns whatever the run threw into a failure the modal can render. An
 * {@link ImportExecutionError} already carries the execution context and the original message, so
 * it is used as-is. Anything else is a path that should not happen — the service wraps every
 * failure — so it falls back to the least misleading thing available: the first work, the work
 * stage, nothing processed, and the message we can extract. For an ONIX plan that means its first
 * execution unit, and a cleanup nothing proved (thoth-app#187): what the run wrote is not known,
 * so it is never offered as safe to try again.
 */
const toFailure = (error: unknown, plan: ImportPlan, total: number): ImportExecutionFailure => {
  if (error instanceof ImportExecutionError) {
    return { ...error.context, message: error.message };
  }

  const firstUnit = plan.execution?.units[0];

  if (plan.onix !== undefined) {
    return {
      total,
      completed: 0,
      current: {
        position: firstUnit?.sourceOrder ?? 0,
        title: firstUnit?.display.title ?? '',
        chapterCount: 0,
      },
      stage: 'noop',
      message: extractErrorMessage(error),
      cleanup: {
        status: 'FAILED_OR_UNKNOWN',
        retry: 'MANUAL_RECONCILIATION_REQUIRED',
        compensated: [],
        failures: [
          {
            operation: 'CREATE_OUTCOME_UNKNOWN',
            entityId: null,
            actionKey: '',
            stage: 'noop',
            reason: 'The import stopped without reporting what it had written',
          },
        ],
      },
    };
  }

  const firstWork = plan.works[0];
  const current: ImportExecutionWorkContext = firstWork
    ? { position: 1, title: getDisplayTitle(firstWork.titles).title, chapterCount: 0 }
    : { position: 0, title: '', chapterCount: 0 };

  return { total, completed: 0, current, stage: 'work', message: extractErrorMessage(error) };
};

/**
 * Owns the execution state for one bulk import and drives it through
 * {@link useBulkCreateWorks}. The plan and the observer are handed to the service together; every
 * reading the service emits becomes a state update, and the terminal outcome is derived from
 * whether the run returned or threw. Query invalidation and the toast stay in
 * {@link useBulkCreateWorks} — this hook adds only the persistent, in-modal execution state.
 */
export const useBulkImportExecution = () => {
  const { bulkCreateWorks } = useBulkCreateWorks();
  // Giving a CSV work its published status is a status change, which needs the work-lifecycle permission.
  const { isStatusEditable } = useActivePublisherPermissions();
  const [state, dispatch] = useReducer(reducer, IDLE);

  const runImport = async (plan: ImportPlan, source: ImportSource) => {
    // An ONIX plan is counted in execution units, a CSV plan in top-level works (thoth-app#187).
    const total = plan.onix === undefined ? plan.works.length : (plan.execution?.units.length ?? 0);

    const startedAt = Date.now();

    dispatch({ type: 'start', source, total });
    trackEvent('Import', 'start', source.type, total);

    // Whether the run reported any progress at all. The pre-execution refusal comes before the first reading, so a
    // refusal that followed one is not what it claims to be and is reported as the unknown failure it then is.
    let progressed = false;

    const observer: ImportExecutionObserver = {
      onProgress: (progress) => {
        progressed = true;
        dispatch({ type: 'progress', progress });
      },
    };

    try {
      await bulkCreateWorks(plan, observer, isStatusEditable);
      dispatch({ type: 'succeed', occurredAt: new Date().toISOString() });
      trackEvent('Import', 'succeeded', source.type, total);
      trackEvent('Import', 'duration_seconds', 'succeeded', Math.round((Date.now() - startedAt) / 1000));
    } catch (error) {
      // The rejection is handled here, so it never surfaces as an unhandled rejection; the
      // failure state is what the user sees, the toast from useBulkCreateWorks is supplementary.
      if (error instanceof CsvImportPreExecutionRejection && plan.onix === undefined && !progressed) {
        // APP-CSV-D11-A: recognised before the conservative fallback below. Nothing was sent, so no partial-write
        // warning applies; any other failure keeps it.
        const { total: works, violations } = error.context;

        trackEvent('Import', 'rejected', source.type, works);
        dispatch({
          type: 'reject',
          rejection: { total: works, completed: 0, issuedMutations: 0, violations, message: error.message },
          occurredAt: new Date().toISOString(),
        });

        return;
      }

      const failure = toFailure(error, plan, total);
      trackEvent('Import', 'failed', source.type, failure.completed);
      trackEvent('Import', 'duration_seconds', 'failed', Math.round((Date.now() - startedAt) / 1000));
      dispatch({ type: 'fail', failure, occurredAt: new Date().toISOString() });
    }
  };

  const reset = () => dispatch({ type: 'reset' });

  return { state, runImport, reset };
};
