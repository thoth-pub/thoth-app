/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** An exact signed integer serialized as a canonical base-10 string, for example "-42" or "18446744073709551614". It is never a JSON number, never rounded and never truncated */
  BigInt: { input: any; output: any; }
  /**
   * Date in the proleptic Gregorian calendar (without time zone).
   *
   * Represents a description of the date (as used for birthdays, for example).
   * It cannot represent an instant on the time-line.
   *
   * [`Date` scalar][1] compliant.
   *
   * See also [`chrono::NaiveDate`][2] for details.
   *
   * [1]: https://graphql-scalars.dev/docs/scalars/date
   * [2]: https://docs.rs/chrono/latest/chrono/naive/struct.NaiveDate.html
   */
  Date: { input: any; output: any; }
  /** Digital Object Identifier. Expressed as `^https:\/\/doi\.org\/10\.\d{4,9}\/[-._;()\/:a-zA-Z0-9<>+\[\]]+$` */
  Doi: { input: any; output: any; }
  /** 13-digit International Standard Book Number, with its parts separated by hyphens */
  Isbn: { input: any; output: any; }
  /** ORCID (Open Researcher and Contributor ID) identifier. Expressed as `^https:\/\/orcid\.org\/\d{4}-\d{4}-\d{4}-\d{3}[\dX]$` */
  Orcid: { input: any; output: any; }
  /** ROR (Research Organization Registry) identifier. Expressed as `^https:\/\/ror\.org\/0[a-hjkmnp-z0-9]{6}\d{2}$` */
  Ror: { input: any; output: any; }
  /** RFC 3339 combined date and time in UTC time zone (e.g. "1999-12-31T23:59:00Z") */
  Timestamp: { input: any; output: any; }
  Uuid: { input: any; output: any; }
};

/** Which resumable monthly rebuild run to abandon */
export type AbandonMetricRollupMonthRebuildInput = {
  /** The run to abandon */
  runId: Scalars['Uuid']['input'];
};

/** An abstract associated with a work. */
export type Abstract = {
  __typename?: 'Abstract';
  /** Thoth ID of the abstract */
  abstractId: Scalars['Uuid']['output'];
  /** Type of the abstract */
  abstractType: AbstractType;
  /** Whether this is the canonical abstract for the work */
  canonical: Scalars['Boolean']['output'];
  /** Content of the abstract */
  content: Scalars['String']['output'];
  /** Locale code of the abstract */
  localeCode: LocaleCode;
  /** Get the work to which the abstract is linked */
  work: Work;
  /** Thoth ID of the work to which the abstract is linked */
  workId: Scalars['Uuid']['output'];
};

/** Field to use when sorting abstract list */
export enum AbstractField {
  AbstractId = 'ABSTRACT_ID',
  AbstractType = 'ABSTRACT_TYPE',
  Canonical = 'CANONICAL',
  Content = 'CONTENT',
  LocaleCode = 'LOCALE_CODE',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting titles list */
export type AbstractOrderBy = {
  direction: Direction;
  field: AbstractField;
};

/** BCP-47 code representing locale */
export enum AbstractType {
  /** Long */
  Long = 'LONG',
  /** Short */
  Short = 'SHORT'
}

/** Reason for publication not being required to comply with accessibility standards */
export enum AccessibilityException {
  /** Making the publication accessible would financially overburden the publisher */
  DisproportionateBurden = 'DISPROPORTIONATE_BURDEN',
  /** Making the publication accessible would fundamentally modify the nature of it */
  FundamentalAlteration = 'FUNDAMENTAL_ALTERATION',
  /** Publisher is a micro-enterprise */
  MicroEnterprises = 'MICRO_ENTERPRISES'
}

/** Standardised specification for accessibility to which a publication may conform */
export enum AccessibilityStandard {
  /** EPUB Accessibility Specification 1.0 AA */
  EpubA11Y10Aa = 'EPUB_A11Y10AA',
  /** EPUB Accessibility Specification 1.0 AAA */
  EpubA11Y10Aaa = 'EPUB_A11Y10AAA',
  /** EPUB Accessibility Specification 1.1 AA */
  EpubA11Y11Aa = 'EPUB_A11Y11AA',
  /** EPUB Accessibility Specification 1.1 AAA */
  EpubA11Y11Aaa = 'EPUB_A11Y11AAA',
  /** PDF/UA-1 */
  PdfUa1 = 'PDF_UA1',
  /** PDF/UA-2 */
  PdfUa2 = 'PDF_UA2',
  /** WCAG 2.1 AA */
  Wcag21Aa = 'WCAG21AA',
  /** WCAG 2.1 AAA */
  Wcag21Aaa = 'WCAG21AAA',
  /** WCAG 2.2 AA */
  Wcag22Aa = 'WCAG22AA',
  /** WCAG 2.2 AAA */
  Wcag22Aaa = 'WCAG22AAA'
}

/** Field to use when sorting additional resources list */
export enum AdditionalResourceField {
  AdditionalResourceId = 'ADDITIONAL_RESOURCE_ID',
  Attribution = 'ATTRIBUTION',
  CreatedAt = 'CREATED_AT',
  Date = 'DATE',
  Doi = 'DOI',
  Handle = 'HANDLE',
  ResourceOrdinal = 'RESOURCE_ORDINAL',
  ResourceType = 'RESOURCE_TYPE',
  Title = 'TITLE',
  UpdatedAt = 'UPDATED_AT',
  Url = 'URL',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting additional resources list */
export type AdditionalResourceOrderBy = {
  direction: Direction;
  field: AdditionalResourceField;
};

/** Which resumable monthly rebuild run to advance by one step or page */
export type AdvanceMetricRollupMonthRebuildInput = {
  /** The run's stepCount the caller last saw, as a decimal string holding a non-negative 64-bit integer. The advance commits a step or page only while the run still has exactly this count, so a retry after a lost response is safe */
  expectedStepCount: Scalars['String']['input'];
  /** The run to advance */
  runId: Scalars['Uuid']['input'];
};

/** An association between a person and an institution for a specific contribution. */
export type Affiliation = {
  __typename?: 'Affiliation';
  /** Thoth ID of the affiliation */
  affiliationId: Scalars['Uuid']['output'];
  /** Number representing this affiliation's position in an ordered list of affiliations within the contribution */
  affiliationOrdinal: Scalars['Int']['output'];
  /** Get the contribution linked to this affiliation */
  contribution: Contribution;
  /** Thoth ID of the contribution linked to this affiliation */
  contributionId: Scalars['Uuid']['output'];
  /** Date and time at which the affiliation record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Get the institution linked to this affiliation */
  institution: Institution;
  /** Thoth ID of the institution linked to this affiliation */
  institutionId: Scalars['Uuid']['output'];
  /** Position of the contributor at the institution at the time of contribution */
  position?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the affiliation record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
};

/** Field to use when sorting affiliations list */
export enum AffiliationField {
  AffiliationId = 'AFFILIATION_ID',
  AffiliationOrdinal = 'AFFILIATION_ORDINAL',
  ContributionId = 'CONTRIBUTION_ID',
  CreatedAt = 'CREATED_AT',
  InstitutionId = 'INSTITUTION_ID',
  Position = 'POSITION',
  UpdatedAt = 'UPDATED_AT'
}

/** Field and order to use when sorting affiliations list */
export type AffiliationOrderBy = {
  direction: Direction;
  field: AffiliationField;
};

/** What an async job attempt was opened for */
export enum AsyncAttemptPurpose {
  /** An executor ran the job */
  Execution = 'EXECUTION',
  /** An executor reconciled the job */
  Reconciliation = 'RECONCILIATION',
  /** Staff resolved the job's reconciliation */
  StaffReconciliation = 'STAFF_RECONCILIATION'
}

/** How an async job attempt closed */
export enum AsyncAttemptResult {
  /** Staff stopped the attempt */
  Cancelled = 'CANCELLED',
  /** The attempt ended without proof of whether its effect holds */
  Indeterminate = 'INDETERMINATE',
  /** The claim's lease expired */
  LeaseExpired = 'LEASE_EXPIRED',
  /** The attempt failed permanently */
  PermanentFailure = 'PERMANENT_FAILURE',
  /** The executor yielded the claim before any effect started */
  Released = 'RELEASED',
  /** The attempt failed before its effect started and the job may be retried */
  RetryableFailure = 'RETRYABLE_FAILURE',
  /** The reconciler could not establish the outcome yet */
  StillRequired = 'STILL_REQUIRED',
  /** The attempt finished the job successfully */
  Succeeded = 'SUCCEEDED',
  /** The attempt checkpointed the job and yielded */
  Waiting = 'WAITING'
}

/** Which operator command a command record is */
export enum AsyncControlCommandKind {
  /** cancelAsyncJob */
  CancelJob = 'CANCEL_JOB',
  /** redactAsyncJobDiagnostics */
  RedactJobDiagnostics = 'REDACT_JOB_DIAGNOSTICS',
  /** resolveAsyncJobReconciliationAsStaff */
  ResolveReconciliation = 'RESOLVE_RECONCILIATION',
  /** retryAsyncJob */
  RetryJob = 'RETRY_JOB'
}

/** The recorded decision of an operator command */
export enum AsyncControlCommandOutcome {
  /** The command was applied */
  Applied = 'APPLIED',
  /** The command was refused and changed no job. The refusal is recorded */
  Refused = 'REFUSED'
}

/** How far an async job's external effect has progressed. It only advances */
export enum AsyncEffectPhase {
  /** The provider acknowledged the external effect */
  EffectConfirmed = 'EFFECT_CONFIRMED',
  /** The external effect has started */
  EffectStarted = 'EFFECT_STARTED',
  /** No external effect has started */
  PreWrite = 'PRE_WRITE'
}

/** An async job and the policy snapshot it was created with. No claim token is ever returned here */
export type AsyncJob = {
  __typename?: 'AsyncJob';
  /** ID of the job */
  asyncJobId: Scalars['Uuid']['output'];
  /** How many attempts the job has had */
  attemptCount: Scalars['Int']['output'];
  /** When the current attempt must end */
  attemptRuntimeDeadline?: Maybe<Scalars['Timestamp']['output']>;
  /** When the job may next be claimed */
  availableAt: Scalars['Timestamp']['output'];
  /** The base of the job's retry backoff, in seconds */
  backoffBaseSeconds: Scalars['Int']['output'];
  /** The cap of the job's retry backoff, in seconds */
  backoffMaxSeconds: Scalars['Int']['output'];
  /** What caused the job's creation, as its creator recorded it */
  causationRef?: Maybe<Scalars['String']['output']>;
  /** The job's checkpoint as a JSON string, if any */
  checkpoint?: Maybe<Scalars['String']['output']>;
  /** How many checkpoints the job has written */
  checkpointVersion: Scalars['Int']['output'];
  /** When the current claim was granted */
  claimedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** The name of the executor holding the current claim */
  claimedBy?: Maybe<Scalars['String']['output']>;
  /** The correlation ID its creator gave the job */
  correlationId?: Maybe<Scalars['Uuid']['output']>;
  /** When the job was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Who created the job */
  createdBy: Scalars['String']['output'];
  /** Whether the job writes an external effect */
  effectClass: AsyncJobEffectClass;
  /** How far the job's external effect has progressed */
  effectPhase: AsyncEffectPhase;
  /** How many execution claims the job has received */
  executionClaimCount: Scalars['Int']['output'];
  /** The authenticated identity holding the current claim */
  executorPrincipal?: Maybe<Scalars['String']['output']>;
  /** When the job was first claimed */
  firstClaimedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** The key that makes the job's creation idempotent */
  idempotencyKey: Scalars['String']['output'];
  /** The job's kind */
  kind: Scalars['String']['output'];
  /** The outcome code of the job's latest transition that recorded one */
  lastOutcomeCode?: Maybe<Scalars['String']['output']>;
  /** When the current claim's lease expires */
  leaseExpiresAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Whether the job is original or a staff retry */
  lineage: AsyncJobLineage;
  /** How many execution claims the job may receive */
  maxExecutionClaims: Scalars['Int']['output'];
  /** How many reconciliation claims the job may receive */
  maxReconciliationAttempts: Scalars['Int']['output'];
  /** The job a staff retry was made from */
  parentJobId?: Maybe<Scalars['Uuid']['output']>;
  /** The payload as a JSON string */
  payload: Scalars['String']['output'];
  /** The payload's version */
  payloadVersion: Scalars['Int']['output'];
  /** How many failures the job has had before its effect started */
  prewriteFailureCount: Scalars['Int']['output'];
  /** The job's priority within its kind, from -100 to 100 */
  priority: Scalars['Int']['output'];
  /** The provider's reference for the job's effect, if any */
  providerRef?: Maybe<Scalars['String']['output']>;
  /** How many reconciliation claims the job has received */
  reconciliationAttemptCount: Scalars['Int']['output'];
  /** When the job's diagnostics were redacted */
  redactedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** How many failures before the effect started the job may retry */
  retryBudget: Scalars['Int']['output'];
  /** How the job's applied evidence is ordered */
  revisionMode: AsyncJobRevisionMode;
  /** The source revision's fingerprint, for a REVISION_BOUND job */
  sourceFingerprint?: Maybe<Scalars['String']['output']>;
  /** The source revision's order, for a REVISION_BOUND job */
  sourceOrder?: Maybe<Scalars['BigInt']['output']>;
  /** The source revision's reference, for a REVISION_BOUND job */
  sourceRef?: Maybe<Scalars['String']['output']>;
  /** The job's lifecycle state */
  status: AsyncJobStatus;
  /** The job's target keys, ascending */
  targetKeys: Array<Scalars['String']['output']>;
  /** When the job reached a terminal state */
  terminalAt?: Maybe<Scalars['Timestamp']['output']>;
  /** When the job last changed */
  updatedAt: Scalars['Timestamp']['output'];
  /** When the job's waiting ends, if it has waited */
  waitingDeadline?: Maybe<Scalars['Timestamp']['output']>;
};

/** One recorded attempt of an async job. No claim token is ever returned here */
export type AsyncJobAttempt = {
  __typename?: 'AsyncJobAttempt';
  /** ID of the attempt */
  asyncJobAttemptId: Scalars['Uuid']['output'];
  /** The attempt's job */
  asyncJobId: Scalars['Uuid']['output'];
  /** Ordinal of the attempt within its job */
  attemptNumber: Scalars['Int']['output'];
  /** The executor name, or the staff label for a staff attempt */
  claimedBy: Scalars['String']['output'];
  /** The operator command behind a staff attempt */
  controlCommandId?: Maybe<Scalars['Uuid']['output']>;
  /** When the attempt recorded the provider's acknowledgement */
  effectConfirmedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** When the attempt started the effect */
  effectStartedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** The error code the executor reported */
  errorCode?: Maybe<Scalars['String']['output']>;
  /** The error detail the executor reported, until redacted */
  errorDetail?: Maybe<Scalars['String']['output']>;
  /** The evidence object the attempt closed with, as a JSON string, until redacted */
  evidence?: Maybe<Scalars['String']['output']>;
  /** The authenticated identity behind the attempt */
  executorPrincipal: Scalars['String']['output'];
  /** When the attempt closed; null while it is open */
  finishedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** The job's status after the attempt closed */
  jobStatusAfter?: Maybe<AsyncJobStatus>;
  /** When the attempt last renewed its lease */
  lastHeartbeatAt: Scalars['Timestamp']['output'];
  /** The attempt's outcome code */
  outcomeCode?: Maybe<Scalars['String']['output']>;
  /** The job's effect phase when the attempt opened */
  phaseAtStart: AsyncEffectPhase;
  /** The provider reference the attempt recorded, until redacted */
  providerRef?: Maybe<Scalars['String']['output']>;
  /** What the attempt was opened for */
  purpose: AsyncAttemptPurpose;
  /** When the attempt's diagnostics were redacted */
  redactedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** The operator command that redacted the attempt */
  redactionCommandId?: Maybe<Scalars['Uuid']['output']>;
  /** How the attempt closed */
  result?: Maybe<AsyncAttemptResult>;
  /** When the attempt opened */
  startedAt: Scalars['Timestamp']['output'];
};

/** A ready job that waits because another job holds one of its targets */
export type AsyncJobBlockedJob = {
  __typename?: 'AsyncJobBlockedJob';
  /** The waiting job */
  asyncJobId: Scalars['Uuid']['output'];
  /** The job holding the key */
  holderJobId: Scalars['Uuid']['output'];
  /** The holding job's kind */
  holderKind: Scalars['String']['output'];
  /** The held target key */
  targetKey: Scalars['String']['output'];
};

/** A claimed job and the claim token its claim returned */
export type AsyncJobClaimInput = {
  /** The claimed job */
  asyncJobId: Scalars['Uuid']['input'];
  /** The token the claim returned */
  claimToken: Scalars['Uuid']['input'];
};

/** The jobs one claim granted */
export type AsyncJobClaimResult = {
  __typename?: 'AsyncJobClaimResult';
  /** The claimed jobs, in claim order */
  jobs: Array<ClaimedAsyncJob>;
  /** Requested kinds this server does not know. None of their jobs was claimed */
  skippedKinds: Array<Scalars['String']['output']>;
};

/** An operator command on one async job */
export type AsyncJobCommandInput = {
  /** The job */
  asyncJobId: Scalars['Uuid']['input'];
  /** Why staff issue the command: audit text kept for the life of the record, non-blank and at most 1000 characters. Do not paste provider diagnostics or personal data into it */
  reason: Scalars['String']['input'];
  /** A new ID for each command attempt. A repeat with the same ID and inputs returns the stored outcome, REFUSED included, for ever, so a new attempt needs a new ID */
  requestId: Scalars['Uuid']['input'];
};

/** The recorded decision of an operator command. A refusal is a recorded result, not an error */
export type AsyncJobCommandResult = {
  __typename?: 'AsyncJobCommandResult';
  /** ID of the command record */
  asyncControlCommandId: Scalars['Uuid']['output'];
  /** Which command was recorded */
  commandKind: AsyncControlCommandKind;
  /** The command's job as it stands after the command */
  job: AsyncJob;
  /** Whether the command was applied or refused */
  outcome: AsyncControlCommandOutcome;
  /** The outcome code, which names the reason for a refusal */
  outcomeCode: Scalars['String']['output'];
  /** True when this is the stored decision of an earlier call with the same request ID and inputs */
  replayed: Scalars['Boolean']['output'];
  /** The new job an applied retry created */
  resultJob?: Maybe<AsyncJob>;
};

/** What a completion reports about the job's effect */
export enum AsyncJobCompletionOutcome {
  /** A read-only job finished. Entries are key-only */
  Completed = 'COMPLETED',
  /** The effect was written at the provider. Entries carry the applied evidence */
  EffectApplied = 'EFFECT_APPLIED',
  /** Before any effect started, the provider was found to hold the job's state already. Entries carry the observed evidence */
  NoOp = 'NO_OP',
  /** Before any effect started, a newer revision was found applied to the job's target. Entries are key-only */
  Superseded = 'SUPERSEDED'
}

/** One async job with its attempts and its status changes */
export type AsyncJobDetail = {
  __typename?: 'AsyncJobDetail';
  /** The job's attempts, by attempt number */
  attempts: Array<AsyncJobAttempt>;
  /** The job */
  job: AsyncJob;
  /** The job's status changes, in order */
  transitions: Array<AsyncJobTransition>;
};

/** Whether an async job kind writes an external effect */
export enum AsyncJobEffectClass {
  /** The kind writes an external effect */
  Effectful = 'EFFECTFUL',
  /** The kind writes no external effect */
  ReadOnly = 'READ_ONLY'
}

/** One target's completion evidence. Which fields an entry carries depends on the outcome and the kind's revision mode */
export type AsyncJobEvidenceEntryInput = {
  /** The applied state's fingerprint, absent from key-only entries */
  fingerprint?: InputMaybe<Scalars['String']['input']>;
  /** The applied revision order, for REVISION_BOUND kinds only. It must be in the PostgreSQL bigint range */
  order?: InputMaybe<Scalars['BigInt']['input']>;
  /** The applied source reference, where the outcome lists one */
  sourceRef?: InputMaybe<Scalars['String']['input']>;
  /** The target key. The entries name every job target exactly once */
  targetKey: Scalars['String']['input'];
};

/** When one executor last polled, claimed and renewed a lease for one kind */
export type AsyncJobExecutorActivity = {
  __typename?: 'AsyncJobExecutorActivity';
  /** The executor name */
  executorName: Scalars['String']['output'];
  /** The authenticated identity behind the executor */
  executorPrincipal: Scalars['String']['output'];
  /** The kind */
  kind: Scalars['String']['output'];
  /** When the executor last claimed a job of the kind */
  lastExecutionClaimAt?: Maybe<Scalars['Timestamp']['output']>;
  /** When the executor last asked to claim jobs of the kind */
  lastExecutionPollAt?: Maybe<Scalars['Timestamp']['output']>;
  /** When the executor last asked to claim reconciliations of the kind */
  lastReconciliationPollAt?: Maybe<Scalars['Timestamp']['output']>;
  /** The latest lease renewal of the executor's open attempts of the kind */
  latestOpenHeartbeatAt?: Maybe<Scalars['Timestamp']['output']>;
};

/** How an executor classifies a failure */
export enum AsyncJobFailureClass {
  /** A failure whose effect at the provider is unknown */
  Indeterminate = 'INDETERMINATE',
  /** A failure that must not be retried */
  Permanent = 'PERMANENT',
  /** A failure before the effect started that may be retried */
  RetryablePreWrite = 'RETRYABLE_PRE_WRITE'
}

/** Filters of the async job list: a list matches any of its values, and filters combine with AND. An absent or empty filter matches every job */
export type AsyncJobFilterInput = {
  /** Only jobs with this correlation ID */
  correlationId?: InputMaybe<Scalars['Uuid']['input']>;
  /** Only jobs of these kinds */
  kinds?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Only jobs in these statuses */
  statuses?: InputMaybe<Array<AsyncJobStatus>>;
  /** Only jobs with this target key */
  targetKey?: InputMaybe<Scalars['String']['input']>;
};

/** The operational signals of one kind present in this server's registry or in the job table. Counts are exact and lists are bounded */
export type AsyncJobKindSignals = {
  __typename?: 'AsyncJobKindSignals';
  /** The median duration of attempts finished in the last 24 hours, in seconds */
  attemptDurationP50Seconds?: Maybe<Scalars['Float']['output']>;
  /** The 95th percentile duration of attempts finished in the last 24 hours, in seconds */
  attemptDurationP95Seconds?: Maybe<Scalars['Float']['output']>;
  /** At most 100 of the blocked jobs, each with the key's holder */
  blocked: Array<AsyncJobBlockedJob>;
  /** Claimable jobs blocked by a target another job holds */
  blockedCount: Scalars['BigInt']['output'];
  /** Jobs cancelled in the last 24 hours */
  cancelledLast24h: Scalars['BigInt']['output'];
  /** Jobs that failed in the last 24 hours */
  failedLast24h: Scalars['BigInt']['output'];
  /** The kind */
  kind: Scalars['String']['output'];
  /** Whether this server's registry knows the kind */
  known: Scalars['Boolean']['output'];
  /** Unfinished jobs whose kind this server's registry does not know */
  nonTerminalUnknownKindCount: Scalars['BigInt']['output'];
  /** Unfinished jobs whose payload version this server cannot execute */
  nonTerminalVersionNotExecutableCount: Scalars['BigInt']['output'];
  /** How long the oldest claimable job has been claimable, in seconds */
  oldestReadyAgeSeconds?: Maybe<Scalars['BigInt']['output']>;
  /** When the oldest claimable job became claimable */
  oldestReadyAt?: Maybe<Scalars['Timestamp']['output']>;
  /** How long the oldest job requiring reconciliation has required it, in seconds */
  oldestReconciliationRequiredAgeSeconds?: Maybe<Scalars['BigInt']['output']>;
  /** When the oldest current recovery failure first happened */
  oldestRecoveryFailureAt?: Maybe<Scalars['Timestamp']['output']>;
  /** The earliest waiting deadline of a waiting job */
  oldestWaitingDeadline?: Maybe<Scalars['Timestamp']['output']>;
  /** Jobs past their lease or waiting deadline for more than 10 minutes */
  overdueCount: Scalars['BigInt']['output'];
  /** Jobs claimable now */
  readyCount: Scalars['BigInt']['output'];
  /** Claimable jobs whose payload version no executor polled for in the last hour */
  readyUnpolledCount: Scalars['BigInt']['output'];
  /** Unclaimed jobs requiring reconciliation at their reconciliation cap (RECONCILIATION_EXHAUSTED), which only staff can resolve */
  reconciliationExhaustedCount: Scalars['BigInt']['output'];
  /** Jobs that require reconciliation */
  reconciliationRequiredCount: Scalars['BigInt']['output'];
  /** The error codes of the current recovery failures */
  recoveryFailureCodes: Array<Scalars['String']['output']>;
  /** Jobs whose last recovery failed */
  recoveryFailureCount: Scalars['BigInt']['output'];
  /** Targets last written by this kind with an accepted regression */
  regressedTargetCount: Scalars['BigInt']['output'];
  /** At most 100 of those targets, ascending by target key */
  regressedTargets: Array<AsyncJobRegressedTarget>;
  /** Jobs scheduled for another attempt */
  retryScheduledCount: Scalars['BigInt']['output'];
  /** Running jobs */
  runningCount: Scalars['BigInt']['output'];
  /** Running jobs past their lease */
  runningPastLeaseCount: Scalars['BigInt']['output'];
  /** Jobs that succeeded in the last 24 hours */
  succeededLast24h: Scalars['BigInt']['output'];
  /** Those jobs' payload versions */
  unpolledVersions: Array<Scalars['Int']['output']>;
  /** Waiting jobs */
  waitingCount: Scalars['BigInt']['output'];
};

/** One kind and the payload versions the executor supports for it */
export type AsyncJobKindVersionsInput = {
  /** The kind code */
  kind: Scalars['String']['input'];
  /** The supported payload versions, at least one */
  payloadVersions: Array<Scalars['Int']['input']>;
};

/** A renewed lease */
export type AsyncJobLeaseRenewal = {
  __typename?: 'AsyncJobLeaseRenewal';
  /** When this attempt must end, whatever its renewals */
  attemptRuntimeDeadline: Scalars['Timestamp']['output'];
  /** When the renewed lease expires unless renewed again */
  leaseExpiresAt: Scalars['Timestamp']['output'];
};

/** Whether an async job is original or a staff retry of another job */
export enum AsyncJobLineage {
  /** Created by a staff retry of its parent job */
  ManualRetry = 'MANUAL_RETRY',
  /** Created by its owning domain */
  Original = 'ORIGINAL'
}

/** A position in the async job list: the createdAt and asyncJobId of the last job of the previous page */
export type AsyncJobListPositionInput = {
  /** asyncJobId of the last job of the previous page */
  asyncJobId: Scalars['Uuid']['input'];
  /** createdAt of the last job of the previous page */
  createdAt: Scalars['Timestamp']['input'];
};

/** The outcomes an executor reconciler may record */
export enum AsyncJobReconcilerOutcome {
  /** As FAILED, recorded as cancelled */
  Cancelled = 'CANCELLED',
  /** No effect exists at the provider, which only a job at EFFECT_STARTED can record. Evidence proves it */
  Failed = 'FAILED',
  /** The outcome cannot be established yet, and the job stays RECONCILIATION_REQUIRED */
  StillRequired = 'STILL_REQUIRED',
  /** The job's effect holds at the provider. Entries carry the applied evidence */
  Succeeded = 'SUCCEEDED',
  /** Check again later, from checkpoint at resumeAt */
  Waiting = 'WAITING'
}

/** A target with an accepted regression, awaiting an ordinary write that reaches the revision the regression replaced */
export type AsyncJobRegressedTarget = {
  __typename?: 'AsyncJobRegressedTarget';
  /** The applied state's fingerprint */
  appliedFingerprint: Scalars['String']['output'];
  /** The applied revision order */
  appliedOrder?: Maybe<Scalars['BigInt']['output']>;
  /** When staff accepted the regression */
  regressedAt: Scalars['Timestamp']['output'];
  /** The fingerprint the accepted regression replaced */
  regressedFromFingerprint?: Maybe<Scalars['String']['output']>;
  /** The order the accepted regression replaced */
  regressedFromOrder?: Maybe<Scalars['BigInt']['output']>;
  /** The target key */
  targetKey: Scalars['String']['output'];
};

/** How an async job kind's applied evidence is ordered */
export enum AsyncJobRevisionMode {
  /** Evidence is a fingerprint of the target's current state */
  CurrentState = 'CURRENT_STATE',
  /** Evidence is an ordered revision of the job's source */
  RevisionBound = 'REVISION_BOUND'
}

/** The outcomes a staff reconciliation may record, as far as the job's kind lists them */
export enum AsyncJobStaffOutcome {
  /** The provider holds this job's own revision although the stored evidence is newer or conflicts. Evidence proves it */
  AcceptRegression = 'ACCEPT_REGRESSION',
  /** No effect exists at the provider, recorded as cancelled. Evidence proves it */
  Cancelled = 'CANCELLED',
  /** No effect exists at the provider, or a confirmed effect does not hold there. Evidence proves it */
  Failed = 'FAILED',
  /** The job's effect holds at the provider. Entries carry the applied evidence */
  Succeeded = 'SUCCEEDED',
  /** Check again later, from checkpoint at resumeAt */
  Waiting = 'WAITING'
}

/** Lifecycle state of an async job */
export enum AsyncJobStatus {
  /** Cancelled by staff before its effect started */
  Cancelled = 'CANCELLED',
  /** Finished without success */
  Failed = 'FAILED',
  /** Created and not claimed */
  Pending = 'PENDING',
  /** Its effect may have started, and a reconciler or staff must establish what happened */
  ReconciliationRequired = 'RECONCILIATION_REQUIRED',
  /** Failed before its effect started and scheduled for another attempt */
  RetryScheduled = 'RETRY_SCHEDULED',
  /** Claimed by an executor */
  Running = 'RUNNING',
  /** Finished successfully */
  Succeeded = 'SUCCEEDED',
  /** Checkpointed and yielded until its resume time */
  Waiting = 'WAITING'
}

/** The applied evidence of one of a claimed job's targets. Every field after targetKey is null when no evidence was ever written for the target */
export type AsyncJobTargetState = {
  __typename?: 'AsyncJobTargetState';
  /** The applied state's fingerprint */
  appliedFingerprint?: Maybe<Scalars['String']['output']>;
  /** The applied revision order, for a REVISION_BOUND target */
  appliedOrder?: Maybe<Scalars['BigInt']['output']>;
  /** The applied source reference */
  appliedSourceRef?: Maybe<Scalars['String']['output']>;
  /** The job that last wrote the target's evidence */
  lastJobId?: Maybe<Scalars['Uuid']['output']>;
  /** When staff accepted a regression of this target, until an ordinary write reaches the revision it replaced */
  regressedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** The fingerprint the accepted regression replaced */
  regressedFromFingerprint?: Maybe<Scalars['String']['output']>;
  /** The order the accepted regression replaced */
  regressedFromOrder?: Maybe<Scalars['BigInt']['output']>;
  /** The target key */
  targetKey: Scalars['String']['output'];
  /** When the target's evidence last changed */
  updatedAt?: Maybe<Scalars['Timestamp']['output']>;
};

/** One status change of an async job */
export type AsyncJobTransition = {
  __typename?: 'AsyncJobTransition';
  /** The operator command behind the change, if any */
  asyncControlCommandId?: Maybe<Scalars['Uuid']['output']>;
  /** The attempt behind the change, if any */
  asyncJobAttemptId?: Maybe<Scalars['Uuid']['output']>;
  /** The transition's job */
  asyncJobId: Scalars['Uuid']['output'];
  /** ID of the transition, ascending in the order they happened */
  asyncJobTransitionId: Scalars['BigInt']['output'];
  /** The engine transition that caused the change */
  cause: Scalars['String']['output'];
  /** The status before; null for the job's creation */
  fromStatus?: Maybe<AsyncJobStatus>;
  /** When the change happened */
  occurredAt: Scalars['Timestamp']['output'];
  /** The status after */
  toStatus: AsyncJobStatus;
};

/** An award linked to a work. */
export type Award = {
  __typename?: 'Award';
  /** Thoth ID of the award */
  awardId: Scalars['Uuid']['output'];
  /** Number representing this award's position in an ordered list of awards within the work */
  awardOrdinal: Scalars['Int']['output'];
  /** Category of the award */
  category?: Maybe<Scalars['String']['output']>;
  /** Country associated with the award */
  country?: Maybe<CountryCode>;
  /** Date and time at which the award record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Jury associated with the award */
  jury?: Maybe<Scalars['String']['output']>;
  /** Prize statement for this award */
  prizeStatement?: Maybe<Scalars['String']['output']>;
  /** Role of the work in this award */
  role?: Maybe<AwardRole>;
  /** Title of the award */
  title: Scalars['String']['output'];
  /** Date and time at which the award record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** URL of the award page */
  url?: Maybe<Scalars['String']['output']>;
  /** Get the work linked to this award */
  work: Work;
  /** Thoth ID of the work to which this award belongs */
  workId: Scalars['Uuid']['output'];
  /** Year or year span associated with the award */
  year?: Maybe<Scalars['String']['output']>;
};


/** An award linked to a work. */
export type AwardPrizeStatementArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};


/** An award linked to a work. */
export type AwardTitleArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};

/** Field to use when sorting awards list */
export enum AwardField {
  AwardId = 'AWARD_ID',
  AwardOrdinal = 'AWARD_ORDINAL',
  Category = 'CATEGORY',
  Country = 'COUNTRY',
  CreatedAt = 'CREATED_AT',
  Jury = 'JURY',
  Role = 'ROLE',
  Title = 'TITLE',
  UpdatedAt = 'UPDATED_AT',
  Url = 'URL',
  WorkId = 'WORK_ID',
  Year = 'YEAR'
}

/** Field and order to use when sorting awards list */
export type AwardOrderBy = {
  direction: Direction;
  field: AwardField;
};

/** Role of the work in an award */
export enum AwardRole {
  Commended = 'COMMENDED',
  JointWinner = 'JOINT_WINNER',
  LongListed = 'LONG_LISTED',
  Nominated = 'NOMINATED',
  RunnerUp = 'RUNNER_UP',
  ShortListed = 'SHORT_LISTED',
  Winner = 'WINNER'
}

/** How a destination's existing back catalogue is handled. Newly activating a group that contains at least one AUTOMATIC_PUSH destination qualifies that activation for durable back-catalogue job creation; PULL_FEED and MANUAL create no automatic job. This classification itself performs no dissemination */
export enum BackCatalogueBehaviour {
  /** Thoth is expected to push records to the destination */
  AutomaticPush = 'AUTOMATIC_PUSH',
  /** Staff action or destination-specific coordination is required */
  Manual = 'MANUAL',
  /** The destination retrieves a Thoth feed */
  PullFeed = 'PULL_FEED'
}

/** A claimed source account and its lease token */
export type BeginCitationRefreshInput = {
  leaseToken: Scalars['Uuid']['input'];
  sourceAccountCode: Scalars['String']['input'];
};

/** The import envelope for one collected unit of a claimed managed DRIVER source account */
export type BeginMetricImportInput = {
  /** Every batch key that will be ingested for this import: 1 to 100 unique non-blank keys of at most 256 UTF-8 bytes */
  expectedBatchKeys: Array<Scalars['String']['input']>;
  /** Source format code. Non-blank, at most 128 UTF-8 bytes */
  formatCode: Scalars['String']['input'];
  /** Source format version. Non-blank, at most 128 UTF-8 bytes */
  formatVersion: Scalars['String']['input'];
  /** The lease token returned by the claim */
  leaseToken: Scalars['Uuid']['input'];
  /** SHA-256 of the deterministic source manifest for this unit: 64 lowercase hexadecimal characters */
  manifestDigest: Scalars['String']['input'];
  /** Normalizer version. Non-blank, at most 128 UTF-8 bytes */
  normalizerVersion: Scalars['String']['input'];
  /** Exclusive end of the collected unit; exactly one day after periodStart */
  periodEnd: Scalars['Date']['input'];
  /** First day of the collected unit */
  periodStart: Scalars['Date']['input'];
  /** SHA-256 of the raw source evidence, if known: 64 lowercase hexadecimal characters */
  rawSha256?: InputMaybe<Scalars['String']['input']>;
  /** Exact stable code of the claimed source account */
  sourceAccountCode: Scalars['String']['input'];
  /** Deterministic upstream report identity, unique within the source account. Non-blank, at most 512 UTF-8 bytes */
  upstreamReportId: Scalars['String']['input'];
};

/** A biography associated with a work and contribution. */
export type Biography = {
  __typename?: 'Biography';
  /** Thoth ID of the biography */
  biographyId: Scalars['Uuid']['output'];
  /** Whether this is the canonical biography for the contribution/work */
  canonical: Scalars['Boolean']['output'];
  /** Content of the biography */
  content: Scalars['String']['output'];
  /** Get the contribution to which the biography is linked */
  contribution: Contribution;
  /** Thoth ID of the contribution to which the biography is linked */
  contributionId: Scalars['Uuid']['output'];
  /** Locale code of the biography */
  localeCode: LocaleCode;
  /** Get the work to which the biography is linked via contribution */
  work: Work;
};

/** Field to use when sorting biography list */
export enum BiographyField {
  BiographyId = 'BIOGRAPHY_ID',
  Canonical = 'CANONICAL',
  Content = 'CONTENT',
  ContributionId = 'CONTRIBUTION_ID',
  LocaleCode = 'LOCALE_CODE'
}

/** Field and order to use when sorting biography list */
export type BiographyOrderBy = {
  direction: Direction;
  field: BiographyField;
};

/** A review of a work. */
export type BookReview = {
  __typename?: 'BookReview';
  /** Name of the review author */
  authorName?: Maybe<Scalars['String']['output']>;
  /** Thoth ID of the book review */
  bookReviewId: Scalars['Uuid']['output'];
  /** Date and time at which the review record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** DOI of the review as full URL, using the HTTPS scheme and the doi.org domain */
  doi?: Maybe<Scalars['Doi']['output']>;
  /** ISSN of the journal where the review was published */
  journalIssn?: Maybe<Scalars['String']['output']>;
  /** Name of the journal where the review was published */
  journalName?: Maybe<Scalars['String']['output']>;
  /** Number of the journal where the review was published */
  journalNumber?: Maybe<Scalars['String']['output']>;
  /** Volume of the journal where the review was published */
  journalVolume?: Maybe<Scalars['String']['output']>;
  /** Page range of the review */
  pageRange?: Maybe<Scalars['String']['output']>;
  /** Publication date of the review */
  reviewDate?: Maybe<Scalars['Date']['output']>;
  /** Number representing this review's position in an ordered list of reviews within the work */
  reviewOrdinal: Scalars['Int']['output'];
  /** Get the reviewer's institution */
  reviewerInstitution?: Maybe<Institution>;
  /** Thoth ID of the reviewer's institution */
  reviewerInstitutionId?: Maybe<Scalars['Uuid']['output']>;
  /** ORCID (Open Researcher and Contributor ID) of the reviewer as full URL, using the HTTPS scheme and the orcid.org domain */
  reviewerOrcid?: Maybe<Scalars['Orcid']['output']>;
  /** Text of the review */
  text?: Maybe<Scalars['String']['output']>;
  /** Title of the review */
  title?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the review record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** URL of the review publication */
  url?: Maybe<Scalars['String']['output']>;
  /** Get the work linked to this review */
  work: Work;
  /** Thoth ID of the work to which this review belongs */
  workId: Scalars['Uuid']['output'];
};


/** A review of a work. */
export type BookReviewTextArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};


/** A review of a work. */
export type BookReviewTitleArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};

/** Field to use when sorting book reviews list */
export enum BookReviewField {
  AuthorName = 'AUTHOR_NAME',
  BookReviewId = 'BOOK_REVIEW_ID',
  CreatedAt = 'CREATED_AT',
  JournalName = 'JOURNAL_NAME',
  ReviewDate = 'REVIEW_DATE',
  ReviewOrdinal = 'REVIEW_ORDINAL',
  Title = 'TITLE',
  UpdatedAt = 'UPDATED_AT',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting book reviews list */
export type BookReviewOrderBy = {
  direction: Direction;
  field: BookReviewField;
};

/** Algorithm used to create file checksum */
export enum ChecksumAlgorithm {
  Md5 = 'MD5',
  Sha1 = 'SHA1',
  Sha256 = 'SHA256'
}

/** The committed outcome of one citation batch */
export type CitationBatchResult = {
  __typename?: 'CitationBatchResult';
  batchKey: Scalars['String']['output'];
  linksMerged: Scalars['Int']['output'];
  linksRefused: Scalars['Int']['output'];
  linksUpserted: Scalars['Int']['output'];
  refreshId: Scalars['Uuid']['output'];
  /** True when this exact batch had already been committed */
  replayed: Scalars['Boolean']['output'];
  worksAccepted: Scalars['Int']['output'];
};

/** One work that cites a Thoth work, as the source reports it. All text is plain text */
export type CitationLinkInput = {
  /** Up to the first five author names */
  citingAuthorNames?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Total number of authors the source reports */
  citingAuthorsTotal?: InputMaybe<Scalars['Int']['input']>;
  /** DOI of the citing work, with or without a doi.org prefix */
  citingDoi?: InputMaybe<Scalars['String']['input']>;
  /** The source's own id of the citing work. Non-blank and at most 200 characters after sanitising, else the link is refused but still counted as read */
  citingExternalId: Scalars['String']['input'];
  citingPublicationDate?: InputMaybe<Scalars['Date']['input']>;
  citingPublicationYear?: InputMaybe<Scalars['Int']['input']>;
  citingTitle?: InputMaybe<Scalars['String']['input']>;
  citingType?: InputMaybe<Scalars['String']['input']>;
  /** https URL of the citing work */
  citingUrl?: InputMaybe<Scalars['String']['input']>;
  citingVenue?: InputMaybe<Scalars['String']['input']>;
};

/** What the driver found for one work */
export enum CitationLookupStatus {
  /** The driver could not finish the lookup (transport or upstream failure) */
  Failed = 'FAILED',
  /** The source knows the work; its citing works were read */
  Matched = 'MATCHED',
  /** The source does not know the work's DOI */
  NotFound = 'NOT_FOUND'
}

/** One claimed citation refresh run */
export type CitationRefresh = {
  __typename?: 'CitationRefresh';
  linksMerged: Scalars['Int']['output'];
  linksRefused: Scalars['Int']['output'];
  linksUpserted: Scalars['Int']['output'];
  linksWithdrawn: Scalars['Int']['output'];
  refreshId: Scalars['Uuid']['output'];
  status: MetricCitationRefreshStatus;
  worksMatched: Scalars['Int']['output'];
  worksNotFound: Scalars['Int']['output'];
  worksSeen: Scalars['Int']['output'];
};

/** One work to look up at the source */
export type CitationRefreshWork = {
  __typename?: 'CitationRefreshWork';
  /** The work's DOI, lower-case, without a doi.org prefix */
  doi: Scalars['String']['output'];
  workId: Scalars['Uuid']['output'];
};

/** Which works of a running refresh to look up next */
export type CitationRefreshWorksInput = {
  /** The nextAfter value of the previous page */
  after?: InputMaybe<Scalars['String']['input']>;
  leaseToken: Scalars['Uuid']['input'];
  /** Page size, 1 to 200 */
  limit?: InputMaybe<Scalars['Int']['input']>;
  refreshId: Scalars['Uuid']['input'];
  sourceAccountCode: Scalars['String']['input'];
};

/** A page of works to look up */
export type CitationRefreshWorksPage = {
  __typename?: 'CitationRefreshWorksPage';
  /** True when no qualifying work remains or this claim's cap of 400 works is reached; the driver then completes the refresh */
  done: Scalars['Boolean']['output'];
  /** Pass as `after` for the next page; null when there is none */
  nextAfter?: Maybe<Scalars['String']['output']>;
  works: Array<CitationRefreshWork>;
};

/** One work's lookup outcome and the citing works read in this batch */
export type CitationWorkEntryInput = {
  /** When complete: the number of distinct citing ids read in all, including ones that could not be sent. Required when complete */
  enumeratedTotal?: InputMaybe<Scalars['Int']['input']>;
  /** True only when the driver has now read every citing work of this work, across all of its batches */
  enumerationComplete: Scalars['Boolean']['input'];
  /** The source's id of the cited work. Required when MATCHED */
  externalWorkId?: InputMaybe<Scalars['String']['input']>;
  /** Citing works read in this batch. Empty unless MATCHED */
  links: Array<CitationLinkInput>;
  matchStatus: CitationLookupStatus;
  /** The source's own cited-by count, if reported */
  reportedCount?: InputMaybe<Scalars['Int']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Which kinds and payload versions to claim, how many jobs and for how long. The executor's domain, risk class, capabilities and revision modes come from its credentials, never from this input */
export type ClaimAsyncJobsInput = {
  /** The executor name recorded on the claim, non-blank and at most 128 characters */
  claimedBy: Scalars['String']['input'];
  /** The kinds to claim, each with the payload versions the executor supports. Kinds this server does not know are reported in skippedKinds */
  kinds: Array<AsyncJobKindVersionsInput>;
  /** The requested lease in seconds, clamped to each kind's bounds. The kind's default when absent */
  leaseSeconds?: InputMaybe<Scalars['Int']['input']>;
  /** How many jobs to claim at most, from 1 to 50 */
  maxJobs: Scalars['Int']['input'];
};

/** Which managed DRIVER source to claim units of, how many and for how long */
export type ClaimMetricSourceUnitsInput = {
  /** Requested lease duration in seconds, clamped to the range 60 to 3600 */
  leaseSeconds?: InputMaybe<Scalars['Int']['input']>;
  /** Maximum units to claim. Values above 50 are clamped to 50; values at or below 0 claim nothing */
  limit?: InputMaybe<Scalars['Int']['input']>;
  /** Exact stable code of the source. It is never normalised */
  sourceCode: Scalars['String']['input'];
};

/** A job together with the claim just granted on it. Only a claim returns a claim token */
export type ClaimedAsyncJob = {
  __typename?: 'ClaimedAsyncJob';
  /** ID of the job */
  asyncJobId: Scalars['Uuid']['output'];
  /** Ordinal of the attempt this claim opened */
  attemptNumber: Scalars['Int']['output'];
  /** When this attempt must end, whatever its renewals */
  attemptRuntimeDeadline: Scalars['Timestamp']['output'];
  /** The checkpoint the attempt resumes from, as a JSON string, if any */
  checkpoint?: Maybe<Scalars['String']['output']>;
  /** How many checkpoints the job has written */
  checkpointVersion: Scalars['Int']['output'];
  /** Present this token on every write and read for this claim. It is returned only here */
  claimToken: Scalars['Uuid']['output'];
  /** The job's effect phase as the attempt starts */
  effectPhase: AsyncEffectPhase;
  /** The job's kind */
  kind: Scalars['String']['output'];
  /** When this claim's lease expires unless renewed */
  leaseExpiresAt: Scalars['Timestamp']['output'];
  /** The payload as a JSON string */
  payload: Scalars['String']['output'];
  /** The payload's version */
  payloadVersion: Scalars['Int']['output'];
  /** The provider's reference for the job's effect, if any */
  providerRef?: Maybe<Scalars['String']['output']>;
  /** The source revision's fingerprint, for a REVISION_BOUND job */
  sourceFingerprint?: Maybe<Scalars['String']['output']>;
  /** The source revision's order, for a REVISION_BOUND job */
  sourceOrder?: Maybe<Scalars['BigInt']['output']>;
  /** The source revision's reference, for a REVISION_BOUND job */
  sourceRef?: Maybe<Scalars['String']['output']>;
  /** The job's target keys, ascending */
  targetKeys: Array<Scalars['String']['output']>;
};

/** A claimed job's completion and its evidence */
export type CompleteAsyncJobInput = {
  /** The claimed job */
  asyncJobId: Scalars['Uuid']['input'];
  /** The token the claim returned */
  claimToken: Scalars['Uuid']['input'];
  /** One entry per job target, none for a job without targets: evidence for EFFECT_APPLIED and NO_OP, key-only for SUPERSEDED and COMPLETED */
  entries: Array<AsyncJobEvidenceEntryInput>;
  /** The kind's applied evidence object as a JSON string. Optional with EFFECT_APPLIED and NO_OP, refused with any other outcome */
  evidence?: InputMaybe<Scalars['String']['input']>;
  /** What the completion reports */
  outcome: AsyncJobCompletionOutcome;
};

/** Which refresh to complete, and under which claim */
export type CompleteCitationRefreshInput = {
  leaseToken: Scalars['Uuid']['input'];
  refreshId: Scalars['Uuid']['input'];
  sourceAccountCode: Scalars['String']['input'];
};

/** Input for completing a file upload and promoting it to its final DOI-based location. */
export type CompleteFileUpload = {
  /** ID of the upload session to complete. */
  fileUploadId: Scalars['Uuid']['input'];
};

/** Which claimed metric import to complete */
export type CompleteMetricImportInput = {
  /** Thoth ID of the import */
  importId: Scalars['Uuid']['input'];
  /** The lease token returned by the claim */
  leaseToken: Scalars['Uuid']['input'];
};

/** Which claimed rollup delta batch to apply */
export type CompleteMetricRollupDeltasInput = {
  /** The batch token returned by every row of one successful claim. It is the only accepted input: all values, dimensions and the resulting watermark are derived from durable state */
  claimToken: Scalars['Uuid']['input'];
};

/** A way to get in touch with a publisher. */
export type Contact = {
  __typename?: 'Contact';
  /** Thoth ID of the contact */
  contactId: Scalars['Uuid']['output'];
  /** Type of the contact */
  contactType: ContactType;
  /** Date and time at which the contact record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Email address of the contact */
  email: Scalars['String']['output'];
  /** Get the publisher to which this contact belongs */
  publisher: Publisher;
  /** Thoth ID of the publisher to which this contact belongs */
  publisherId: Scalars['Uuid']['output'];
  /** Date and time at which the contact record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
};

/** Field to use when sorting contacts list */
export enum ContactField {
  ContactId = 'CONTACT_ID',
  ContactType = 'CONTACT_TYPE',
  CreatedAt = 'CREATED_AT',
  Email = 'EMAIL',
  PublisherId = 'PUBLISHER_ID',
  UpdatedAt = 'UPDATED_AT'
}

/** Field and order to use when sorting contacts list */
export type ContactOrderBy = {
  direction: Direction;
  field: ContactField;
};

/** Type of a contact */
export enum ContactType {
  /** Contact for accessibility queries */
  Accessibility = 'ACCESSIBILITY'
}

/** A person's involvement in the production of a written text. */
export type Contribution = {
  __typename?: 'Contribution';
  /** Get affiliations linked to this contribution */
  affiliations: Array<Affiliation>;
  /** Query the full list of biographies */
  biographies: Array<Biography>;
  /**
   * Biography of the contributor at the time of contribution
   * @deprecated Please use Contribution `biographies` field instead to get the correct biography in a multilingual manner
   */
  biography?: Maybe<Scalars['String']['output']>;
  /** Thoth ID of the contribution */
  contributionId: Scalars['Uuid']['output'];
  /** Number representing this contribution's position in an ordered list of contributions within the work */
  contributionOrdinal: Scalars['Int']['output'];
  /** Nature of the contribution */
  contributionType: ContributionType;
  /** Get the contributor who created the contribution */
  contributor: Contributor;
  /** Thoth ID of the contributor who created the contribution */
  contributorId: Scalars['Uuid']['output'];
  /** Date and time at which the contribution record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Given or first name(s) of the contributor, as credited in this contribution */
  firstName?: Maybe<Scalars['String']['output']>;
  /** Full, serialized name of the contributor, as credited in this contribution */
  fullName: Scalars['String']['output'];
  /** Family or surname of the contributor, as credited in this contribution */
  lastName: Scalars['String']['output'];
  /** Whether this is a main contribution to the work (e.g. contributor credited on title page) */
  mainContribution: Scalars['Boolean']['output'];
  /** Date and time at which the contribution record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Get the work in which the contribution appears */
  work: Work;
  /** Thoth ID of the work in which the contribution appears */
  workId: Scalars['Uuid']['output'];
};


/** A person's involvement in the production of a written text. */
export type ContributionAffiliationsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<AffiliationOrderBy>;
};


/** A person's involvement in the production of a written text. */
export type ContributionBiographiesArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  localeCodes?: InputMaybe<Array<LocaleCode>>;
  markupFormat?: InputMaybe<MarkupFormat>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<BiographyOrderBy>;
};

/** Field to use when sorting contributions list */
export enum ContributionField {
  Biography = 'BIOGRAPHY',
  ContributionId = 'CONTRIBUTION_ID',
  ContributionOrdinal = 'CONTRIBUTION_ORDINAL',
  ContributionType = 'CONTRIBUTION_TYPE',
  ContributorId = 'CONTRIBUTOR_ID',
  CreatedAt = 'CREATED_AT',
  FirstName = 'FIRST_NAME',
  FullName = 'FULL_NAME',
  LastName = 'LAST_NAME',
  MainContribution = 'MAIN_CONTRIBUTION',
  UpdatedAt = 'UPDATED_AT',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting contributions list */
export type ContributionOrderBy = {
  direction: Direction;
  field: ContributionField;
};

/** Role describing the type of contribution to the work */
export enum ContributionType {
  /** Author of afterword */
  AfterwordBy = 'AFTERWORD_BY',
  /** Author of the work */
  Author = 'AUTHOR',
  /** Author of additional contributions to the work */
  ContributionsBy = 'CONTRIBUTIONS_BY',
  /** Editor of the work */
  Editor = 'EDITOR',
  /** Author of foreword */
  ForewordBy = 'FOREWORD_BY',
  /** Artist when named as the creator of artwork which illustrates a work */
  Illustrator = 'ILLUSTRATOR',
  /** Compiler of index */
  Indexer = 'INDEXER',
  /** Author of introduction */
  IntroductionBy = 'INTRODUCTION_BY',
  /** Person responsible for editing any piece of music referenced in the work */
  MusicEditor = 'MUSIC_EDITOR',
  /** Photographer when named as the primary creator of, eg, a book of photographs */
  Photographer = 'PHOTOGRAPHER',
  /** Author of preface */
  PrefaceBy = 'PREFACE_BY',
  /** Person responsible for performing research on which the work is based */
  ResearchBy = 'RESEARCH_BY',
  /** Writer of computer programs ancillary to the work */
  SoftwareBy = 'SOFTWARE_BY',
  /** Translator of the work */
  Translator = 'TRANSLATOR'
}

/** A person who has been involved in the production of a written text. */
export type Contributor = {
  __typename?: 'Contributor';
  /** Get contributions linked to this contributor */
  contributions: Array<Contribution>;
  /** Thoth ID of the contributor */
  contributorId: Scalars['Uuid']['output'];
  /** Date and time at which the contributor record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Given or first name(s) of the contributor */
  firstName?: Maybe<Scalars['String']['output']>;
  /** Full, serialized name of the contributor. Serialization is often culturally determined. */
  fullName: Scalars['String']['output'];
  /** Family or surname of the contributor */
  lastName: Scalars['String']['output'];
  /** ORCID (Open Researcher and Contributor ID) of the contributor as full URL, using the HTTPS scheme and the orcid.org domain (e.g. https://orcid.org/0000-0002-1825-0097) */
  orcid?: Maybe<Scalars['Orcid']['output']>;
  /** Date and time at which the contributor record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** URL of the contributor's website */
  website?: Maybe<Scalars['String']['output']>;
};


/** A person who has been involved in the production of a written text. */
export type ContributorContributionsArgs = {
  contributionTypes?: InputMaybe<Array<ContributionType>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ContributionOrderBy>;
};

/** Field to use when sorting contributors list */
export enum ContributorField {
  ContributorId = 'CONTRIBUTOR_ID',
  CreatedAt = 'CREATED_AT',
  FirstName = 'FIRST_NAME',
  FullName = 'FULL_NAME',
  LastName = 'LAST_NAME',
  Orcid = 'ORCID',
  UpdatedAt = 'UPDATED_AT',
  Website = 'WEBSITE'
}

/** Field and order to use when sorting contributors list */
export type ContributorOrderBy = {
  direction: Direction;
  field: ContributorField;
};

/** Three-letter ISO 3166-1 code representing a country */
export enum CountryCode {
  /** Aruba */
  Abw = 'ABW',
  /** Afghanistan */
  Afg = 'AFG',
  /** Angola */
  Ago = 'AGO',
  /** Anguilla */
  Aia = 'AIA',
  /** Åland Islands */
  Ala = 'ALA',
  /** Albania */
  Alb = 'ALB',
  /** Andorra */
  And = 'AND',
  /** United Arab Emirates */
  Are = 'ARE',
  /** Argentina */
  Arg = 'ARG',
  /** Armenia */
  Arm = 'ARM',
  /** American Samoa */
  Asm = 'ASM',
  /** Antarctica */
  Ata = 'ATA',
  /** French Southern Territories */
  Atf = 'ATF',
  /** Antigua and Barbuda */
  Atg = 'ATG',
  /** Australia */
  Aus = 'AUS',
  /** Austria */
  Aut = 'AUT',
  /** Azerbaijan */
  Aze = 'AZE',
  /** Burundi */
  Bdi = 'BDI',
  /** Belgium */
  Bel = 'BEL',
  /** Benin */
  Ben = 'BEN',
  /** Bonaire, Sint Eustatius and Saba */
  Bes = 'BES',
  /** Burkina Faso */
  Bfa = 'BFA',
  /** Bangladesh */
  Bgd = 'BGD',
  /** Bulgaria */
  Bgr = 'BGR',
  /** Bahrain */
  Bhr = 'BHR',
  /** Bahamas */
  Bhs = 'BHS',
  /** Bosnia and Herzegovina */
  Bih = 'BIH',
  /** Saint Barthélemy */
  Blm = 'BLM',
  /** Belarus */
  Blr = 'BLR',
  /** Belize */
  Blz = 'BLZ',
  /** Bermuda */
  Bmu = 'BMU',
  /** Bolivia */
  Bol = 'BOL',
  /** Brazil */
  Bra = 'BRA',
  /** Barbados */
  Brb = 'BRB',
  /** Brunei */
  Brn = 'BRN',
  /** Bhutan */
  Btn = 'BTN',
  /** Bouvet Island */
  Bvt = 'BVT',
  /** Botswana */
  Bwa = 'BWA',
  /** Central African Republic */
  Caf = 'CAF',
  /** Canada */
  Can = 'CAN',
  /** Cocos (Keeling) Islands */
  Cck = 'CCK',
  /** Switzerland */
  Che = 'CHE',
  /** Chile */
  Chl = 'CHL',
  /** China */
  Chn = 'CHN',
  /** Côte d'Ivoire */
  Civ = 'CIV',
  /** Cameroon */
  Cmr = 'CMR',
  /** Democratic Republic of the Congo */
  Cod = 'COD',
  /** Republic of the Congo */
  Cog = 'COG',
  /** Cook Islands */
  Cok = 'COK',
  /** Colombia */
  Col = 'COL',
  /** Comoros */
  Com = 'COM',
  /** Cabo Verde */
  Cpv = 'CPV',
  /** Costa Rica */
  Cri = 'CRI',
  /** Cuba */
  Cub = 'CUB',
  /** Curaçao */
  Cuw = 'CUW',
  /** Christmas Island */
  Cxr = 'CXR',
  /** Cayman Islands */
  Cym = 'CYM',
  /** Cyprus */
  Cyp = 'CYP',
  /** Czechia */
  Cze = 'CZE',
  /** Germany */
  Deu = 'DEU',
  /** Djibouti */
  Dji = 'DJI',
  /** Dominica */
  Dma = 'DMA',
  /** Denmark */
  Dnk = 'DNK',
  /** Dominican Republic */
  Dom = 'DOM',
  /** Algeria */
  Dza = 'DZA',
  /** Ecuador */
  Ecu = 'ECU',
  /** Egypt */
  Egy = 'EGY',
  /** Eritrea */
  Eri = 'ERI',
  /** Western Sahara */
  Esh = 'ESH',
  /** Spain */
  Esp = 'ESP',
  /** Estonia */
  Est = 'EST',
  /** Ethiopia */
  Eth = 'ETH',
  /** Finland */
  Fin = 'FIN',
  /** Fiji */
  Fji = 'FJI',
  /** Falkland Islands */
  Flk = 'FLK',
  /** France */
  Fra = 'FRA',
  /** Faroe Islands */
  Fro = 'FRO',
  /** Micronesia */
  Fsm = 'FSM',
  /** Gabon */
  Gab = 'GAB',
  /** United Kingdom */
  Gbr = 'GBR',
  /** Georgia */
  Geo = 'GEO',
  /** Guernsey */
  Ggy = 'GGY',
  /** Ghana */
  Gha = 'GHA',
  /** Gibraltar */
  Gib = 'GIB',
  /** Guinea */
  Gin = 'GIN',
  /** Guadeloupe */
  Glp = 'GLP',
  /** Gambia */
  Gmb = 'GMB',
  /** Guinea-Bissau */
  Gnb = 'GNB',
  /** Equatorial Guinea */
  Gnq = 'GNQ',
  /** Greece */
  Grc = 'GRC',
  /** Grenada */
  Grd = 'GRD',
  /** Greenland */
  Grl = 'GRL',
  /** Guatemala */
  Gtm = 'GTM',
  /** French Guiana */
  Guf = 'GUF',
  /** Guam */
  Gum = 'GUM',
  /** Guyana */
  Guy = 'GUY',
  /** Hong Kong */
  Hkg = 'HKG',
  /** Heard Island and McDonald Islands */
  Hmd = 'HMD',
  /** Honduras */
  Hnd = 'HND',
  /** Croatia */
  Hrv = 'HRV',
  /** Haiti */
  Hti = 'HTI',
  /** Hungary */
  Hun = 'HUN',
  /** Indonesia */
  Idn = 'IDN',
  /** Isle of Man */
  Imn = 'IMN',
  /** India */
  Ind = 'IND',
  /** British Indian Ocean Territory */
  Iot = 'IOT',
  /** Ireland */
  Irl = 'IRL',
  /** Iran */
  Irn = 'IRN',
  /** Iraq */
  Irq = 'IRQ',
  /** Iceland */
  Isl = 'ISL',
  /** Israel */
  Isr = 'ISR',
  /** Italy */
  Ita = 'ITA',
  /** Jamaica */
  Jam = 'JAM',
  /** Jersey */
  Jey = 'JEY',
  /** Jordan */
  Jor = 'JOR',
  /** Japan */
  Jpn = 'JPN',
  /** Kazakhstan */
  Kaz = 'KAZ',
  /** Kenya */
  Ken = 'KEN',
  /** Kyrgyzstan */
  Kgz = 'KGZ',
  /** Cambodia */
  Khm = 'KHM',
  /** Kiribati */
  Kir = 'KIR',
  /** Saint Kitts and Nevis */
  Kna = 'KNA',
  /** South Korea */
  Kor = 'KOR',
  /** Kuwait */
  Kwt = 'KWT',
  /** Laos */
  Lao = 'LAO',
  /** Lebanon */
  Lbn = 'LBN',
  /** Liberia */
  Lbr = 'LBR',
  /** Libya */
  Lby = 'LBY',
  /** Saint Lucia */
  Lca = 'LCA',
  /** Liechtenstein */
  Lie = 'LIE',
  /** Sri Lanka */
  Lka = 'LKA',
  /** Lesotho */
  Lso = 'LSO',
  /** Lithuania */
  Ltu = 'LTU',
  /** Luxembourg */
  Lux = 'LUX',
  /** Latvia */
  Lva = 'LVA',
  /** Macao */
  Mac = 'MAC',
  /** Saint Martin */
  Maf = 'MAF',
  /** Morocco */
  Mar = 'MAR',
  /** Monaco */
  Mco = 'MCO',
  /** Moldova */
  Mda = 'MDA',
  /** Madagascar */
  Mdg = 'MDG',
  /** Maldives */
  Mdv = 'MDV',
  /** Mexico */
  Mex = 'MEX',
  /** Marshall Islands */
  Mhl = 'MHL',
  /** North Macedonia */
  Mkd = 'MKD',
  /** Mali */
  Mli = 'MLI',
  /** Malta */
  Mlt = 'MLT',
  /** Myanmar */
  Mmr = 'MMR',
  /** Montenegro */
  Mne = 'MNE',
  /** Mongolia */
  Mng = 'MNG',
  /** Northern Mariana Islands */
  Mnp = 'MNP',
  /** Mozambique */
  Moz = 'MOZ',
  /** Mauritania */
  Mrt = 'MRT',
  /** Montserrat */
  Msr = 'MSR',
  /** Martinique */
  Mtq = 'MTQ',
  /** Mauritius */
  Mus = 'MUS',
  /** Malawi */
  Mwi = 'MWI',
  /** Malaysia */
  Mys = 'MYS',
  /** Mayotte */
  Myt = 'MYT',
  /** Namibia */
  Nam = 'NAM',
  /** New Caledonia */
  Ncl = 'NCL',
  /** Niger */
  Ner = 'NER',
  /** Norfolk Island */
  Nfk = 'NFK',
  /** Nigeria */
  Nga = 'NGA',
  /** Nicaragua */
  Nic = 'NIC',
  /** Niue */
  Niu = 'NIU',
  /** Netherlands */
  Nld = 'NLD',
  /** Norway */
  Nor = 'NOR',
  /** Nepal */
  Npl = 'NPL',
  /** Nauru */
  Nru = 'NRU',
  /** New Zealand */
  Nzl = 'NZL',
  /** Oman */
  Omn = 'OMN',
  /** Pakistan */
  Pak = 'PAK',
  /** Panama */
  Pan = 'PAN',
  /** Pitcairn */
  Pcn = 'PCN',
  /** Peru */
  Per = 'PER',
  /** Philippines */
  Phl = 'PHL',
  /** Palau */
  Plw = 'PLW',
  /** Papua New Guinea */
  Png = 'PNG',
  /** Poland */
  Pol = 'POL',
  /** Puerto Rico */
  Pri = 'PRI',
  /** North Korea */
  Prk = 'PRK',
  /** Portugal */
  Prt = 'PRT',
  /** Paraguay */
  Pry = 'PRY',
  /** Palestine */
  Pse = 'PSE',
  /** French Polynesia */
  Pyf = 'PYF',
  /** Qatar */
  Qat = 'QAT',
  /** Réunion */
  Reu = 'REU',
  /** Romania */
  Rou = 'ROU',
  /** Russia */
  Rus = 'RUS',
  /** Rwanda */
  Rwa = 'RWA',
  /** Saudi Arabia */
  Sau = 'SAU',
  /** Sudan */
  Sdn = 'SDN',
  /** Senegal */
  Sen = 'SEN',
  /** Singapore */
  Sgp = 'SGP',
  /** South Georgia and the South Sandwich Islands */
  Sgs = 'SGS',
  /** Saint Helena, Ascension and Tristan da Cunha */
  Shn = 'SHN',
  /** Svalbard and Jan Mayen */
  Sjm = 'SJM',
  /** Solomon Islands */
  Slb = 'SLB',
  /** Sierra Leone */
  Sle = 'SLE',
  /** El Salvador */
  Slv = 'SLV',
  /** San Marino */
  Smr = 'SMR',
  /** Somalia */
  Som = 'SOM',
  /** Saint Pierre and Miquelon */
  Spm = 'SPM',
  /** Serbia */
  Srb = 'SRB',
  /** South Sudan */
  Ssd = 'SSD',
  /** Sao Tome and Principe */
  Stp = 'STP',
  /** Suriname */
  Sur = 'SUR',
  /** Slovakia */
  Svk = 'SVK',
  /** Slovenia */
  Svn = 'SVN',
  /** Sweden */
  Swe = 'SWE',
  /** Eswatini */
  Swz = 'SWZ',
  /** Sint Maarten */
  Sxm = 'SXM',
  /** Seychelles */
  Syc = 'SYC',
  /** Syria */
  Syr = 'SYR',
  /** Turks and Caicos Islands */
  Tca = 'TCA',
  /** Chad */
  Tcd = 'TCD',
  /** Togo */
  Tgo = 'TGO',
  /** Thailand */
  Tha = 'THA',
  /** Tajikistan */
  Tjk = 'TJK',
  /** Tokelau */
  Tkl = 'TKL',
  /** Turkmenistan */
  Tkm = 'TKM',
  /** Timor-Leste */
  Tls = 'TLS',
  /** Tonga */
  Ton = 'TON',
  /** Trinidad and Tobago */
  Tto = 'TTO',
  /** Tunisia */
  Tun = 'TUN',
  /** Turkey */
  Tur = 'TUR',
  /** Tuvalu */
  Tuv = 'TUV',
  /** Taiwan */
  Twn = 'TWN',
  /** Tanzania */
  Tza = 'TZA',
  /** Uganda */
  Uga = 'UGA',
  /** Ukraine */
  Ukr = 'UKR',
  /** United States Minor Outlying Islands */
  Umi = 'UMI',
  /** Uruguay */
  Ury = 'URY',
  /** United States of America */
  Usa = 'USA',
  /** Uzbekistan */
  Uzb = 'UZB',
  /** Vatican City */
  Vat = 'VAT',
  /** Saint Vincent and the Grenadines */
  Vct = 'VCT',
  /** Venezuela */
  Ven = 'VEN',
  /** Virgin Islands (British) */
  Vgb = 'VGB',
  /** Virgin Islands (U.S.) */
  Vir = 'VIR',
  /** Viet Nam */
  Vnm = 'VNM',
  /** Vanuatu */
  Vut = 'VUT',
  /** Wallis and Futuna */
  Wlf = 'WLF',
  /** Samoa */
  Wsm = 'WSM',
  /** Yemen */
  Yem = 'YEM',
  /** South Africa */
  Zaf = 'ZAF',
  /** Zambia */
  Zmb = 'ZMB',
  /** Zimbabwe */
  Zwe = 'ZWE'
}

/** Three-letter ISO 4217 code representing a currency */
export enum CurrencyCode {
  /** Andorran peseta */
  Adp = 'ADP',
  /** United Arab Emirates dirham */
  Aed = 'AED',
  /** Afghan afghani (first) */
  Afa = 'AFA',
  /** Afghan afghani */
  Afn = 'AFN',
  /** Old Albanian lek */
  Alk = 'ALK',
  /** Albanian lek */
  All = 'ALL',
  /** Armenian dram */
  Amd = 'AMD',
  /** Netherlands Antillean guilder */
  Ang = 'ANG',
  /** Angolan kwanza */
  Aoa = 'AOA',
  /** Angolan kwanza (first) */
  Aok = 'AOK',
  /** Angolan novo kwanza */
  Aon = 'AON',
  /** Angolan kwanza reajustado */
  Aor = 'AOR',
  /** Argentine austral */
  Ara = 'ARA',
  /** Argentine peso argentino */
  Arp = 'ARP',
  /** Argentine peso */
  Ars = 'ARS',
  /** Argentine peso ley */
  Ary = 'ARY',
  /** Austrian schilling */
  Ats = 'ATS',
  /** Australian dollar */
  Aud = 'AUD',
  /** Aruban florin */
  Awg = 'AWG',
  /** Azerbaijani manat (first) */
  Aym = 'AYM',
  /** Azerbaijani manat (second) */
  Azm = 'AZM',
  /** Azerbaijani manat */
  Azn = 'AZN',
  /** Bosnia and Herzegovina dinar */
  Bad = 'BAD',
  /** Bosnia and Herzegovina convertible mark */
  Bam = 'BAM',
  /** Barbados dollar */
  Bbd = 'BBD',
  /** Bangladeshi taka */
  Bdt = 'BDT',
  /** Belgian convertible franc */
  Bec = 'BEC',
  /** Belgian franc */
  Bef = 'BEF',
  /** Belgian financial franc */
  Bel = 'BEL',
  /** Bulgarian lev (first) */
  Bgj = 'BGJ',
  /** Bulgarian lev (second) */
  Bgk = 'BGK',
  /** Bulgarian lev (third) */
  Bgl = 'BGL',
  /** Bulgarian lev */
  Bgn = 'BGN',
  /** Bahraini dinar */
  Bhd = 'BHD',
  /** Burundian franc */
  Bif = 'BIF',
  /** Bermudian dollar */
  Bmd = 'BMD',
  /** Brunei dollar */
  Bnd = 'BND',
  /** Boliviano */
  Bob = 'BOB',
  /** Bolivian peso */
  Bop = 'BOP',
  /** Bolivian Mvdol */
  Bov = 'BOV',
  /** Brazilian cruzeiro (1967-1986) */
  Brb = 'BRB',
  /** Brazilian cruzado */
  Brc = 'BRC',
  /** Brazilian cruzeiro (1990–1993) */
  Bre = 'BRE',
  /** Brazilian real */
  Brl = 'BRL',
  /** Brazilian cruzado novo */
  Brn = 'BRN',
  /** Brazilian cruzeiro real */
  Brr = 'BRR',
  /** Bahamian dollar */
  Bsd = 'BSD',
  /** Bhutanese ngultrum */
  Btn = 'BTN',
  /** Burmese kyat */
  Buk = 'BUK',
  /** Botswana pula */
  Bwp = 'BWP',
  /** Belarusian ruble (first) */
  Byb = 'BYB',
  /** Belarusian ruble */
  Byn = 'BYN',
  /** Belarusian ruble (second) */
  Byr = 'BYR',
  /** Belize dollar */
  Bzd = 'BZD',
  /** Canadian dollar */
  Cad = 'CAD',
  /** Congolese franc */
  Cdf = 'CDF',
  /** WIR franc (for electronic currency) */
  Chc = 'CHC',
  /** WIR euro */
  Che = 'CHE',
  /** Swiss franc */
  Chf = 'CHF',
  /** WIR franc */
  Chw = 'CHW',
  /** Unidad de Fomento */
  Clf = 'CLF',
  /** Chilean peso */
  Clp = 'CLP',
  /** Renminbi */
  Cny = 'CNY',
  /** Colombian peso */
  Cop = 'COP',
  /** Unidad de Valor Real (UVR) */
  Cou = 'COU',
  /** Costa Rican colon */
  Crc = 'CRC',
  /** Serbian dinar */
  Csd = 'CSD',
  /** Czechoslovak koruna (second) */
  Csj = 'CSJ',
  /** Czechoslovak koruna */
  Csk = 'CSK',
  /** Cuban convertible peso */
  Cuc = 'CUC',
  /** Cuban peso */
  Cup = 'CUP',
  /** Cape Verdean escudo */
  Cve = 'CVE',
  /** Cypriot pound */
  Cyp = 'CYP',
  /** Czech koruna */
  Czk = 'CZK',
  /** East German mark */
  Ddm = 'DDM',
  /** German mark */
  Dem = 'DEM',
  /** Djiboutian franc */
  Djf = 'DJF',
  /** Danish krone */
  Dkk = 'DKK',
  /** Dominican peso */
  Dop = 'DOP',
  /** Algerian dinar */
  Dzd = 'DZD',
  /** Ecuadorian sucre */
  Ecs = 'ECS',
  /** Ecuador Unidad de Valor Constante */
  Ecv = 'ECV',
  /** Estonian kroon */
  Eek = 'EEK',
  /** Egyptian pound */
  Egp = 'EGP',
  /** Eritrean nakfa */
  Ern = 'ERN',
  /** Spanish peseta (account A) */
  Esa = 'ESA',
  /** Spanish peseta (account B) */
  Esb = 'ESB',
  /** Spanish peseta */
  Esp = 'ESP',
  /** Ethiopian birr */
  Etb = 'ETB',
  /** Euro */
  Eur = 'EUR',
  /** Finnish markka */
  Fim = 'FIM',
  /** Fiji dollar */
  Fjd = 'FJD',
  /** Falkland Islands pound */
  Fkp = 'FKP',
  /** French franc */
  Frf = 'FRF',
  /** Pound sterling */
  Gbp = 'GBP',
  /** Georgian kuponi */
  Gek = 'GEK',
  /** Georgian lari */
  Gel = 'GEL',
  /** Ghanaian cedi (second) */
  Ghc = 'GHC',
  /** Ghanaian cedi (first) */
  Ghp = 'GHP',
  /** Ghanaian cedi */
  Ghs = 'GHS',
  /** Gibraltar pound */
  Gip = 'GIP',
  /** Gambian dalasi */
  Gmd = 'GMD',
  /** Guinean syli (first) */
  Gne = 'GNE',
  /** Guinean franc */
  Gnf = 'GNF',
  /** Guinean syli (second) */
  Gns = 'GNS',
  /** Equatorial Guinean ekwele */
  Gqe = 'GQE',
  /** Greek drachma */
  Grd = 'GRD',
  /** Guatemalan quetzal */
  Gtq = 'GTQ',
  /** Guinean escudo */
  Gwe = 'GWE',
  /** Guinea-Bissau peso */
  Gwp = 'GWP',
  /** Guyanese dollar */
  Gyd = 'GYD',
  /** Hong Kong dollar */
  Hkd = 'HKD',
  /** Honduran lempira */
  Hnl = 'HNL',
  /** Croatian dinar */
  Hrd = 'HRD',
  /** Croatian kuna */
  Hrk = 'HRK',
  /** Haitian gourde */
  Htg = 'HTG',
  /** Hungarian forint */
  Huf = 'HUF',
  /** Indonesian rupiah */
  Idr = 'IDR',
  /** Irish pound */
  Iep = 'IEP',
  /** Israeli pound */
  Ilp = 'ILP',
  /** Israeli shekel */
  Ilr = 'ILR',
  /** Israeli new shekel */
  Ils = 'ILS',
  /** Indian rupee */
  Inr = 'INR',
  /** Iraqi dinar */
  Iqd = 'IQD',
  /** Iranian rial */
  Irr = 'IRR',
  /** Icelandic króna (first) */
  Isj = 'ISJ',
  /** Icelandic króna */
  Isk = 'ISK',
  /** Italian lira */
  Itl = 'ITL',
  /** Jamaican dollar */
  Jmd = 'JMD',
  /** Jordanian dinar */
  Jod = 'JOD',
  /** Japanese yen */
  Jpy = 'JPY',
  /** Kenyan shilling */
  Kes = 'KES',
  /** Kyrgyzstani som */
  Kgs = 'KGS',
  /** Cambodian riel */
  Khr = 'KHR',
  /** Comoro franc */
  Kmf = 'KMF',
  /** North Korean won */
  Kpw = 'KPW',
  /** South Korean won */
  Krw = 'KRW',
  /** Kuwaiti dinar */
  Kwd = 'KWD',
  /** Cayman Islands dollar */
  Kyd = 'KYD',
  /** Kazakhstani tenge */
  Kzt = 'KZT',
  /** Pathet Lao kip */
  Laj = 'LAJ',
  /** Lao kip */
  Lak = 'LAK',
  /** Lebanese pound */
  Lbp = 'LBP',
  /** Sri Lankan rupee */
  Lkr = 'LKR',
  /** Liberian dollar */
  Lrd = 'LRD',
  /** Lesotho loti */
  Lsl = 'LSL',
  /** Lesotho loti (historic code) */
  Lsm = 'LSM',
  /** Lithuanian litas */
  Ltl = 'LTL',
  /** Lithuanian talonas */
  Ltt = 'LTT',
  /** Luxembourg convertible franc */
  Luc = 'LUC',
  /** Luxembourg franc */
  Luf = 'LUF',
  /** Luxembourg financial franc */
  Lul = 'LUL',
  /** Latvian lats */
  Lvl = 'LVL',
  /** Latvian rublis */
  Lvr = 'LVR',
  /** Libyan dinar */
  Lyd = 'LYD',
  /** Moroccan dirham */
  Mad = 'MAD',
  /** Moldovan leu */
  Mdl = 'MDL',
  /** Malagasy ariary */
  Mga = 'MGA',
  /** Malagasy franc */
  Mgf = 'MGF',
  /** Macedonian denar */
  Mkd = 'MKD',
  /** Malian franc */
  Mlf = 'MLF',
  /** Myanmar kyat */
  Mmk = 'MMK',
  /** Mongolian tögrög */
  Mnt = 'MNT',
  /** Macanese pataca */
  Mop = 'MOP',
  /** Mauritanian ouguiya (first) */
  Mro = 'MRO',
  /** Mauritanian ouguiya */
  Mru = 'MRU',
  /** Maltese lira */
  Mtl = 'MTL',
  /** Maltese pound */
  Mtp = 'MTP',
  /** Mauritian rupee */
  Mur = 'MUR',
  /** Maldivian rupee */
  Mvq = 'MVQ',
  /** Maldivian rufiyaa */
  Mvr = 'MVR',
  /** Malawian kwacha */
  Mwk = 'MWK',
  /** Mexican peso */
  Mxn = 'MXN',
  /** Mexican peso (first) */
  Mxp = 'MXP',
  /** Mexican Unidad de Inversion (UDI) */
  Mxv = 'MXV',
  /** Malaysian ringgit */
  Myr = 'MYR',
  /** Mozambican escudo */
  Mze = 'MZE',
  /** Mozambican metical (first) */
  Mzm = 'MZM',
  /** Mozambican metical */
  Mzn = 'MZN',
  /** Namibian dollar */
  Nad = 'NAD',
  /** Nigerian naira */
  Ngn = 'NGN',
  /** Nicaraguan córdoba (second) */
  Nic = 'NIC',
  /** Nicaraguan córdoba */
  Nio = 'NIO',
  /** Dutch guilder */
  Nlg = 'NLG',
  /** Norwegian krone */
  Nok = 'NOK',
  /** Nepalese rupee */
  Npr = 'NPR',
  /** New Zealand dollar */
  Nzd = 'NZD',
  /** Omani rial */
  Omr = 'OMR',
  /** Panamanian balboa */
  Pab = 'PAB',
  /** Peruvian old sol */
  Peh = 'PEH',
  /** Peruvian inti */
  Pei = 'PEI',
  /** Peruvian sol */
  Pen = 'PEN',
  /** Peruvian sol (historic code) */
  Pes = 'PES',
  /** Papua New Guinean kina */
  Pgk = 'PGK',
  /** Philippine peso */
  Php = 'PHP',
  /** Pakistani rupee */
  Pkr = 'PKR',
  /** Polish złoty */
  Pln = 'PLN',
  /** Polish złoty (third) */
  Plz = 'PLZ',
  /** Portuguese escudo */
  Pte = 'PTE',
  /** Paraguayan guaraní */
  Pyg = 'PYG',
  /** Qatari riyal */
  Qar = 'QAR',
  /** Rhodesian dollar (historic code) */
  Rhd = 'RHD',
  /** Romanian leu (second) */
  Rok = 'ROK',
  /** Romanian leu (third) */
  Rol = 'ROL',
  /** Romanian leu */
  Ron = 'RON',
  /** Serbian dinar */
  Rsd = 'RSD',
  /** Russian ruble */
  Rub = 'RUB',
  /** Russian ruble (old) */
  Rur = 'RUR',
  /** Rwandan franc */
  Rwf = 'RWF',
  /** Saudi riyal */
  Sar = 'SAR',
  /** Solomon Islands dollar */
  Sbd = 'SBD',
  /** Seychelles rupee */
  Scr = 'SCR',
  /** Sudanese dinar */
  Sdd = 'SDD',
  /** Sudanese pound */
  Sdg = 'SDG',
  /** Sudanese old pound */
  Sdp = 'SDP',
  /** Swedish krona */
  Sek = 'SEK',
  /** Singapore dollar */
  Sgd = 'SGD',
  /** Saint Helena pound */
  Shp = 'SHP',
  /** Slovenian tolar */
  Sit = 'SIT',
  /** Slovak koruna */
  Skk = 'SKK',
  /** Sierra Leonean leone (old leone) */
  Sll = 'SLL',
  /** Somalian shilling */
  Sos = 'SOS',
  /** Surinamese dollar */
  Srd = 'SRD',
  /** Surinamese guilder */
  Srg = 'SRG',
  /** South Sudanese pound */
  Ssp = 'SSP',
  /** São Tomé and Príncipe dobra (first) */
  Std = 'STD',
  /** São Tomé and Príncipe dobra */
  Stn = 'STN',
  /** Soviet Union ruble */
  Sur = 'SUR',
  /** Salvadoran colón */
  Svc = 'SVC',
  /** Syrian pound */
  Syp = 'SYP',
  /** Swazi lilangeni */
  Szl = 'SZL',
  /** Thai baht */
  Thb = 'THB',
  /** Tajikistani ruble */
  Tjr = 'TJR',
  /** Tajikistani somoni */
  Tjs = 'TJS',
  /** Turkmenistani manat (first) */
  Tmm = 'TMM',
  /** Turkmenistani manat */
  Tmt = 'TMT',
  /** Tunisian dinar */
  Tnd = 'TND',
  /** Tongan paʻanga */
  Top = 'TOP',
  /** Portuguese Timorese escudo */
  Tpe = 'TPE',
  /** Turkish lira (first) */
  Trl = 'TRL',
  /** Turkish lira */
  Try = 'TRY',
  /** Trinidad and Tobago dollar */
  Ttd = 'TTD',
  /** New Taiwan dollar */
  Twd = 'TWD',
  /** Tanzanian shilling */
  Tzs = 'TZS',
  /** Ukrainian hryvnia */
  Uah = 'UAH',
  /** Ukrainian karbovanets */
  Uak = 'UAK',
  /** Ugandan shilling */
  Ugs = 'UGS',
  /** Old Shilling */
  Ugw = 'UGW',
  /** Ugandan shilling */
  Ugx = 'UGX',
  /** United States dollar */
  Usd = 'USD',
  /** United States dollar (next day) */
  Usn = 'USN',
  /** United States dollar (same day) */
  Uss = 'USS',
  /** Uruguay Peso en Unidades Indexadas (URUIURUI) */
  Uyi = 'UYI',
  /** Uruguayan peso (gold standard) */
  Uyn = 'UYN',
  /** Uruguayan nuevo peso */
  Uyp = 'UYP',
  /** Uruguayan peso */
  Uyu = 'UYU',
  /** Unidad previsional */
  Uyw = 'UYW',
  /** Uzbekistani sum */
  Uzs = 'UZS',
  /** Venezuelan bolívar */
  Veb = 'VEB',
  /** Venezuelan bolívar fuerte */
  Vef = 'VEF',
  /** Venezuelan sovereign bolívar */
  Ves = 'VES',
  /** Old Vietnamese dong */
  Vnc = 'VNC',
  /** Vietnamese đồng */
  Vnd = 'VND',
  /** Vanuatu vatu */
  Vuv = 'VUV',
  /** Samoan tala */
  Wst = 'WST',
  /** CFA franc BEAC */
  Xaf = 'XAF',
  /** Silver */
  Xag = 'XAG',
  /** Gold */
  Xau = 'XAU',
  /** European Composite Unit */
  Xba = 'XBA',
  /** European Monetary Unit */
  Xbb = 'XBB',
  /** European Unit of Account 9 */
  Xbc = 'XBC',
  /** European Unit of Account 17 */
  Xbd = 'XBD',
  /** East Caribbean dollar */
  Xcd = 'XCD',
  /** Special drawing rights */
  Xdr = 'XDR',
  /** European Currency Unit */
  Xeu = 'XEU',
  /** Gold franc */
  Xfo = 'XFO',
  /** UIC franc */
  Xfu = 'XFU',
  /** CFA franc BCEAO */
  Xof = 'XOF',
  /** Palladium */
  Xpd = 'XPD',
  /** CFP franc (franc Pacifique) */
  Xpf = 'XPF',
  /** Platinum */
  Xpt = 'XPT',
  /** RINET funds code */
  Xre = 'XRE',
  /** SUCRE */
  Xsu = 'XSU',
  /** Code reserved for testing */
  Xts = 'XTS',
  /** ADB Unit of Account */
  Xua = 'XUA',
  /** No currency */
  Xxx = 'XXX',
  /** South Yemeni dinar */
  Ydd = 'YDD',
  /** Yemeni rial */
  Yer = 'YER',
  /** Yugoslav dinar (hard) */
  Yud = 'YUD',
  /** Yugoslav dinar (Novi) */
  Yum = 'YUM',
  /** Yugoslav dinar (convertible) */
  Yun = 'YUN',
  /** South African financial rand */
  Zal = 'ZAL',
  /** South African rand */
  Zar = 'ZAR',
  /** Zambian kwacha */
  Zmk = 'ZMK',
  /** Zambian new kwacha */
  Zmw = 'ZMW',
  /** Zairean new zaire */
  Zrn = 'ZRN',
  /** Zairean zaire */
  Zrz = 'ZRZ',
  /** Rhodesian dollar */
  Zwc = 'ZWC',
  /** Zimbabwean dollar (first) */
  Zwd = 'ZWD',
  /** Zimbabwean dollar */
  Zwl = 'ZWL',
  /** Zimbabwean dollar (second) */
  Zwn = 'ZWN',
  /** Zimbabwean dollar (third) */
  Zwr = 'ZWR'
}

/** Order in which to sort query results */
export enum Direction {
  /** Ascending order */
  Asc = 'ASC',
  /** Descending order */
  Desc = 'DESC'
}

/** Destination to which a publisher's works may be distributed */
export enum DistributionPlatform {
  /** Book Citation Index */
  Bkci = 'BKCI',
  /** Cambridge University Library */
  CambridgeUniversityLibrary = 'CAMBRIDGE_UNIVERSITY_LIBRARY',
  /** Crossref */
  Crossref = 'CROSSREF',
  /** Directory of Open Access Books; linked with OAPEN */
  Doab = 'DOAB',
  /** EBSCOHost */
  EbscoHost = 'EBSCO_HOST',
  /** Ex Libris Knowledge Base */
  ExLibrisKb = 'EX_LIBRIS_KB',
  /** Figshare */
  Figshare = 'FIGSHARE',
  /** Google Play Books */
  GooglePlay = 'GOOGLE_PLAY',
  /** Internet Archive */
  InternetArchive = 'INTERNET_ARCHIVE',
  /** Jisc NBK; included but currently inactive and non-assignable */
  JiscNbk = 'JISC_NBK',
  /** JSTOR */
  Jstor = 'JSTOR',
  /** OAPEN; linked with DOAB */
  Oapen = 'OAPEN',
  /** OCLC Knowledge Base */
  OclcKb = 'OCLC_KB',
  /** Project MUSE */
  ProjectMuse = 'PROJECT_MUSE',
  /** ProQuest Ebook Central */
  ProquestEbookCentral = 'PROQUEST_EBOOK_CENTRAL',
  /** ScienceOpen */
  ScienceOpen = 'SCIENCE_OPEN',
  /** Zenodo */
  Zenodo = 'ZENODO'
}

/** Group of destinations whose assignments are enabled and disabled together */
export enum DistributionPlatformGroup {
  /** OAPEN and DOAB, which share one deposit and are enabled together */
  OapenDoab = 'OAPEN_DOAB'
}

/** A distribution platform to which a publisher's works may be distributed, with its code-owned metadata. */
export type DistributionPlatformOption = {
  __typename?: 'DistributionPlatformOption';
  /** Whether an assignment for this platform may currently be enabled for a publisher */
  assignable: Scalars['Boolean']['output'];
  /** How this platform is expected to receive a publisher's existing back catalogue */
  backCatalogueBehaviour: BackCatalogueBehaviour;
  /** Human-readable name of the distribution platform */
  displayLabel: Scalars['String']['output'];
  /** Group of platforms whose assignments are enabled and disabled together, if any */
  linkedGroup?: Maybe<DistributionPlatformGroup>;
  /** Stable code identifying the distribution platform */
  platform: DistributionPlatform;
};

/** An endorsement linked to a work. */
export type Endorsement = {
  __typename?: 'Endorsement';
  /** Get the endorsement author's institution */
  authorInstitution?: Maybe<Institution>;
  /** Thoth ID of the endorsement author's institution */
  authorInstitutionId?: Maybe<Scalars['Uuid']['output']>;
  /** Name of the endorsement author */
  authorName: Scalars['String']['output'];
  /** ORCID (Open Researcher and Contributor ID) of the endorsement author as full URL, using the HTTPS scheme and the orcid.org domain */
  authorOrcid?: Maybe<Scalars['Orcid']['output']>;
  /** Role of the endorsement author */
  authorRole?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the endorsement record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Thoth ID of the endorsement */
  endorsementId: Scalars['Uuid']['output'];
  /** Number representing this endorsement's position in an ordered list of endorsements within the work */
  endorsementOrdinal: Scalars['Int']['output'];
  /** Text of the endorsement */
  text?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the endorsement record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** URL associated with this endorsement */
  url?: Maybe<Scalars['String']['output']>;
  /** Get the work linked to this endorsement */
  work: Work;
  /** Thoth ID of the work to which this endorsement belongs */
  workId: Scalars['Uuid']['output'];
};


/** An endorsement linked to a work. */
export type EndorsementAuthorRoleArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};


/** An endorsement linked to a work. */
export type EndorsementTextArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};

/** Field to use when sorting endorsements list */
export enum EndorsementField {
  AuthorName = 'AUTHOR_NAME',
  AuthorRole = 'AUTHOR_ROLE',
  CreatedAt = 'CREATED_AT',
  EndorsementId = 'ENDORSEMENT_ID',
  EndorsementOrdinal = 'ENDORSEMENT_ORDINAL',
  UpdatedAt = 'UPDATED_AT',
  Url = 'URL',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting endorsements list */
export type EndorsementOrderBy = {
  direction: Direction;
  field: EndorsementField;
};

/** Expression to use when filtering by numeric value */
export enum Expression {
  /** Return only results with values which are greater than the value supplied */
  GreaterThan = 'GREATER_THAN',
  /** Return only results with values which are less than the value supplied */
  LessThan = 'LESS_THAN'
}

/** A claimed job's failure */
export type FailAsyncJobInput = {
  /** The claimed job */
  asyncJobId: Scalars['Uuid']['input'];
  /** The token the claim returned */
  claimToken: Scalars['Uuid']['input'];
  /** A machine-readable error code */
  errorCode: Scalars['String']['input'];
  /** Free text, stripped of control characters and truncated to 2048 characters. Never include credentials */
  errorDetail?: InputMaybe<Scalars['String']['input']>;
  /** The kind's no-effect evidence object as a JSON string. Required with noEffectProven and refused without it */
  evidence?: InputMaybe<Scalars['String']['input']>;
  /** How the failure is classified */
  failureClass: AsyncJobFailureClass;
  /** True to record that the started effect provably does not exist: PERMANENT at EFFECT_STARTED only, for a kind that allows it, with evidence */
  noEffectProven: Scalars['Boolean']['input'];
};

/** A file stored in the system (publication file, front cover, additional resource, or featured video). */
export type File = {
  __typename?: 'File';
  /** Thoth ID of the additional resource (for additional resource files) */
  additionalResourceId?: Maybe<Scalars['Uuid']['output']>;
  /** Size of the file in bytes */
  bytes: Scalars['Int']['output'];
  /** Public CDN URL */
  cdnUrl: Scalars['String']['output'];
  /** Date and time at which the file record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Thoth ID of the file */
  fileId: Scalars['Uuid']['output'];
  /** Type of file (publication, frontcover, additional_resource, work_featured_video, or accessibility_report) */
  fileType: FileType;
  /** MIME type used when serving the file */
  mimeType: Scalars['String']['output'];
  /** S3 object key (canonical DOI-based path) */
  objectKey: Scalars['String']['output'];
  /** Thoth ID of the publication (for publication files and accessibility reports) */
  publicationId?: Maybe<Scalars['Uuid']['output']>;
  /** SHA-256 checksum of the stored file */
  sha256: Scalars['String']['output'];
  /** Date and time at which the file record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Thoth ID of the featured video (for featured video files) */
  workFeaturedVideoId?: Maybe<Scalars['Uuid']['output']>;
  /** Thoth ID of the work (for frontcovers) */
  workId?: Maybe<Scalars['Uuid']['output']>;
};

/** Type of file being uploaded */
export enum FileType {
  /** Accessibility report for a publication (HTML or PDF) */
  AccessibilityReport = 'ACCESSIBILITY_REPORT',
  /** Additional resource file (audio, video, image, spreadsheet, etc.) */
  AdditionalResource = 'ADDITIONAL_RESOURCE',
  /** Front cover image */
  Frontcover = 'FRONTCOVER',
  /** Publication file (PDF, EPUB, XML, etc.) */
  Publication = 'PUBLICATION',
  /** Featured video file hosted on CDN */
  WorkFeaturedVideo = 'WORK_FEATURED_VIDEO'
}

/** Response from initiating a file upload, containing the upload URL and expiration time. */
export type FileUploadResponse = {
  __typename?: 'FileUploadResponse';
  /** Time when the upload URL expires. */
  expiresAt: Scalars['Timestamp']['output'];
  /** ID of the upload session. */
  fileUploadId: Scalars['Uuid']['output'];
  /** Headers that must be sent with the HTTP PUT request to uploadUrl. */
  uploadHeaders: Array<UploadRequestHeader>;
  /** Presigned S3 PUT URL for uploading the file. */
  uploadUrl: Scalars['String']['output'];
};

/** A grant awarded for the publication of a work by an institution. */
export type Funding = {
  __typename?: 'Funding';
  /** Date and time at which the funding record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Thoth ID of the funding */
  fundingId: Scalars['Uuid']['output'];
  /** Grant number of the award */
  grantNumber?: Maybe<Scalars['String']['output']>;
  /** Get the funding institution */
  institution: Institution;
  /** Thoth ID of the funding institution */
  institutionId: Scalars['Uuid']['output'];
  /** Name of the funding program */
  program?: Maybe<Scalars['String']['output']>;
  /** Name of the funding project */
  projectName?: Maybe<Scalars['String']['output']>;
  /** Short name of the funding project */
  projectShortname?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the funding record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Get the funded work */
  work: Work;
  /** Thoth ID of the funded work */
  workId: Scalars['Uuid']['output'];
};

/** Field to use when sorting fundings list */
export enum FundingField {
  CreatedAt = 'CREATED_AT',
  FundingId = 'FUNDING_ID',
  GrantNumber = 'GRANT_NUMBER',
  InstitutionId = 'INSTITUTION_ID',
  Program = 'PROGRAM',
  ProjectName = 'PROJECT_NAME',
  ProjectShortname = 'PROJECT_SHORTNAME',
  UpdatedAt = 'UPDATED_AT',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting fundings list */
export type FundingOrderBy = {
  direction: Direction;
  field: FundingField;
};

/** Whether identity administration reads are served by this API */
export enum IdentityAccessMode {
  /** No identity operation is served */
  Off = 'OFF',
  /** Superuser directory reads are served */
  Read = 'READ'
}

/** One person and every grant they hold in the managed project */
export type IdentityAccount = {
  __typename?: 'IdentityAccount';
  accountKind: IdentityAccountKind;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  emailVerified?: Maybe<Scalars['Boolean']['output']>;
  grants: Array<IdentityAccountGrant>;
  loginName?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  userId: Scalars['String']['output'];
};

/** One grant of a person, in one organisation */
export type IdentityAccountGrant = {
  __typename?: 'IdentityAccountGrant';
  grant: IdentityGrant;
  organisationId: Scalars['String']['output'];
  /** The publisher the organisation is linked to, if any */
  publisherId?: Maybe<Scalars['Uuid']['output']>;
  publisherName?: Maybe<Scalars['String']['output']>;
};

/** The kind of account behind a grant */
export enum IdentityAccountKind {
  Human = 'HUMAN',
  /** A machine user: protected, never given a target */
  Machine = 'MACHINE',
  /** The identity provider did not say, or does not know the account: treated as protected */
  Unknown = 'UNKNOWN'
}

/** What one grant holds, judged against the publisher's package */
export type IdentityGrant = {
  __typename?: 'IdentityGrant';
  /** Roles the grant holds that the package does not allow */
  excessRoles: Array<ManagedRole>;
  /** A hint: whether the account also holds a role outside the managed roles in this project (SUPERUSER, a machine role, a future role). It does not see grants in other projects */
  holdsUnmanagedRoles: Scalars['Boolean']['output'];
  /** Roles of the target the grant lacks */
  missingRoles: Array<ManagedRole>;
  /** The preset of the grant, if its base roles equal one exactly */
  preset?: Maybe<IdentityPreset>;
  /** The managed roles the grant holds */
  roles: Array<ManagedRole>;
};

/** A role preset, read from a grant: the preset whose base roles equal the grant's base roles exactly */
export enum IdentityPreset {
  /** Publisher user, publisher admin and work lifecycle */
  Admin = 'ADMIN',
  /** Publisher user and work lifecycle */
  User = 'USER'
}

/** Who has access to one publisher, read from the identity provider */
export type IdentityPublisherAccess = {
  __typename?: 'IdentityPublisherAccess';
  /** Whether the publisher has an identity organisation to read */
  linked: Scalars['Boolean']['output'];
  people: Array<IdentityPublisherPerson>;
  publisherId: Scalars['Uuid']['output'];
  publisherName: Scalars['String']['output'];
};

/** One person's access at one publisher */
export type IdentityPublisherPerson = {
  __typename?: 'IdentityPublisherPerson';
  accountKind: IdentityAccountKind;
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  emailVerified?: Maybe<Scalars['Boolean']['output']>;
  grant: IdentityGrant;
  loginName?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  userId: Scalars['String']['output'];
};

/** The identity administration settings of this API */
export type IdentityStatus = {
  __typename?: 'IdentityStatus';
  /** The effective mode. A deployment without a credential is OFF */
  mode: IdentityAccessMode;
  /** Whether a publisher-scoped role counts only while the publisher's package allows it */
  packageRuleOn: Scalars['Boolean']['output'];
};

/** The brand under which a publisher issues works. */
export type Imprint = {
  __typename?: 'Imprint';
  /** CDN domain used for files belonging to this imprint */
  cdnDomain?: Maybe<Scalars['String']['output']>;
  /** CloudFront distribution ID used for files belonging to this imprint */
  cloudfrontDistId?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the imprint record was created */
  createdAt: Scalars['Timestamp']['output'];
  /**
   * DOI of the imprint's Crossmark policy page, if publisher participates. Crossmark 'gives readers quick and easy access to the
   *     current status of an item of content, including any corrections, retractions, or updates'. More: https://www.crossref.org/services/crossmark/
   */
  crossmarkDoi?: Maybe<Scalars['Doi']['output']>;
  /** Default currency code for works under this imprint */
  defaultCurrency?: Maybe<CurrencyCode>;
  /** Default locale code for works under this imprint */
  defaultLocale?: Maybe<LocaleCode>;
  /** Default publication place for works under this imprint */
  defaultPlace?: Maybe<Scalars['String']['output']>;
  /** Thoth ID of the imprint */
  imprintId: Scalars['Uuid']['output'];
  /** Name of the imprint */
  imprintName: Scalars['String']['output'];
  /** URL of the imprint's landing page */
  imprintUrl?: Maybe<Scalars['String']['output']>;
  /** Get the publisher to which this imprint belongs */
  publisher: Publisher;
  /** Thoth ID of the publisher to which this imprint belongs */
  publisherId: Scalars['Uuid']['output'];
  /** S3 bucket used for files belonging to this imprint */
  s3Bucket?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the imprint record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Get works linked to this imprint */
  works: Array<Work>;
};


/** The brand under which a publisher issues works. */
export type ImprintWorksArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<WorkOrderBy>;
  publicationDate?: InputMaybe<TimeExpression>;
  updatedAtWithRelations?: InputMaybe<TimeExpression>;
  workStatus?: InputMaybe<WorkStatus>;
  workStatuses?: InputMaybe<Array<WorkStatus>>;
  workTypes?: InputMaybe<Array<WorkType>>;
};

/** Field to use when sorting imprints list */
export enum ImprintField {
  CreatedAt = 'CREATED_AT',
  CrossmarkDoi = 'CROSSMARK_DOI',
  DefaultCurrency = 'DEFAULT_CURRENCY',
  DefaultLocale = 'DEFAULT_LOCALE',
  DefaultPlace = 'DEFAULT_PLACE',
  ImprintId = 'IMPRINT_ID',
  ImprintName = 'IMPRINT_NAME',
  ImprintUrl = 'IMPRINT_URL',
  UpdatedAt = 'UPDATED_AT'
}

/** Field and order to use when sorting imprints list */
export type ImprintOrderBy = {
  direction: Direction;
  field: ImprintField;
};

/** One bounded thoth-normalized-metrics/1 batch for a claimed metric import */
export type IngestMetricBatchInput = {
  /** One of the import's expected batch keys; also the batch idempotency key */
  batchKey: Scalars['String']['input'];
  /** At most 100 explicit coverage assertions */
  coverage: Array<NormalizedMetricCoverageAssertionInput>;
  /** Thoth ID of the import returned by beginMetricImport */
  importId: Scalars['Uuid']['input'];
  /** The lease token returned by the claim */
  leaseToken: Scalars['Uuid']['input'];
  /** At most 500 observations, in batch row order */
  observations: Array<NormalizedMetricObservationInput>;
  /** Exactly thoth-normalized-metrics/1 */
  schemaVersion: Scalars['String']['input'];
};

/** An organisation with which contributors may be affiliated or by which works may be funded. */
export type Institution = {
  __typename?: 'Institution';
  /** Get affiliations linked to this institution */
  affiliations: Array<Affiliation>;
  /** Three-letter ISO 3166-1 code representing the country where this institution is based */
  countryCode?: Maybe<CountryCode>;
  /** Date and time at which the institution record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Get fundings linked to this institution */
  fundings: Array<Funding>;
  /** Digital Object Identifier of the organisation as full URL, using the HTTPS scheme and the doi.org domain (e.g. https://doi.org/10.13039/100014013) */
  institutionDoi?: Maybe<Scalars['Doi']['output']>;
  /** Thoth ID of the institution */
  institutionId: Scalars['Uuid']['output'];
  /** Name of the institution */
  institutionName: Scalars['String']['output'];
  /** Research Organisation Registry identifier of the organisation as full URL, using the HTTPS scheme and the ror.org domain (e.g. https://ror.org/051z6e826) */
  ror?: Maybe<Scalars['Ror']['output']>;
  /** Status of the ROR record named by `ror`. ACTIVE is the default, and is not evidence of anything when `ror` is null or has just changed; the next ROR sync corrects it. */
  rorStatus: RorStatus;
  /** ROR ID of the single successor that ROR lists for an inactive or withdrawn record; null otherwise. */
  rorSuccessor?: Maybe<Scalars['Ror']['output']>;
  /** Date and time at which the institution record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
};


/** An organisation with which contributors may be affiliated or by which works may be funded. */
export type InstitutionAffiliationsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<AffiliationOrderBy>;
};


/** An organisation with which contributors may be affiliated or by which works may be funded. */
export type InstitutionFundingsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<FundingOrderBy>;
};

/** Field to use when sorting institutions list */
export enum InstitutionField {
  CountryCode = 'COUNTRY_CODE',
  CreatedAt = 'CREATED_AT',
  InstitutionDoi = 'INSTITUTION_DOI',
  InstitutionId = 'INSTITUTION_ID',
  InstitutionName = 'INSTITUTION_NAME',
  Ror = 'ROR',
  RorStatus = 'ROR_STATUS',
  UpdatedAt = 'UPDATED_AT'
}

/** Field and order to use when sorting institutions list */
export type InstitutionOrderBy = {
  direction: Direction;
  field: InstitutionField;
};

/** Outcome of matching one ISBN to a Thoth work */
export enum IsbnMatchStatus {
  /** Publications of more than one work in scope have this ISBN */
  Ambiguous = 'AMBIGUOUS',
  /** Not a valid ISBN-10 or ISBN-13 (shape or check digit) */
  Invalid = 'INVALID',
  /** Exactly one work owns a publication with this ISBN, and it has a DOI */
  Matched = 'MATCHED',
  /** Exactly one work owns it, but the work has no DOI */
  NoDoi = 'NO_DOI',
  /** No publication in scope has this ISBN */
  Unknown = 'UNKNOWN'
}

/** The work matched by one ISBN of a workIsbnMatches call */
export type IsbnWorkMatch = {
  __typename?: 'IsbnWorkMatch';
  /** The ISBN exactly as supplied */
  isbn: Scalars['String']['output'];
  /** The ISBN-13, hyphenated as Thoth stores it; null when the input is invalid */
  normalisedIsbn?: Maybe<Scalars['String']['output']>;
  /** The publisher of the work's imprint, when MATCHED or NO_DOI */
  publisherId?: Maybe<Scalars['Uuid']['output']>;
  status: IsbnMatchStatus;
  /** The work's DOI, when MATCHED */
  workDoi?: Maybe<Scalars['Doi']['output']>;
  /** The owning work, when MATCHED or NO_DOI */
  workId?: Maybe<Scalars['Uuid']['output']>;
  /** The work's type, when MATCHED or NO_DOI */
  workType?: Maybe<WorkType>;
};

/** A work published as a number in a periodical. */
export type Issue = {
  __typename?: 'Issue';
  /** Date and time at which the issue record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Thoth ID of the issue */
  issueId: Scalars['Uuid']['output'];
  /** Published issue number given to this issue within the series, if any */
  issueNumber?: Maybe<Scalars['Int']['output']>;
  /** Number representing this issue's position in an ordered list of issues within the series (does not have to correspond to published issue number) */
  issueOrdinal: Scalars['Int']['output'];
  /** Get the series to which the issue belongs */
  series: Series;
  /** Thoth ID of the series to which the issue belongs */
  seriesId: Scalars['Uuid']['output'];
  /** Date and time at which the issue record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Get the work represented by the issue */
  work: Work;
  /** Thoth ID of the work represented by the issue */
  workId: Scalars['Uuid']['output'];
};

/** Field to use when sorting issues list */
export enum IssueField {
  CreatedAt = 'CREATED_AT',
  IssueId = 'ISSUE_ID',
  IssueNumber = 'ISSUE_NUMBER',
  IssueOrdinal = 'ISSUE_ORDINAL',
  SeriesId = 'SERIES_ID',
  UpdatedAt = 'UPDATED_AT',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting issues list */
export type IssueOrderBy = {
  direction: Direction;
  field: IssueField;
};

/** Description of a work's language. */
export type Language = {
  __typename?: 'Language';
  /** Date and time at which the language record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Three-letter ISO 639 code representing the language */
  languageCode: LanguageCode;
  /** Thoth ID of the language */
  languageId: Scalars['Uuid']['output'];
  /** Relation between this language and the original language of the text */
  languageRelation: LanguageRelation;
  /** Date and time at which the language record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Get the work which has this language */
  work: Work;
  /** Thoth ID of the work which has this language */
  workId: Scalars['Uuid']['output'];
};

/** Three-letter ISO 639 code representing a language */
export enum LanguageCode {
  /** Afar */
  Aar = 'AAR',
  /** Abkhazian */
  Abk = 'ABK',
  /** Achinese */
  Ace = 'ACE',
  /** Acoli */
  Ach = 'ACH',
  /** Adangme */
  Ada = 'ADA',
  /** Adyghe */
  Ady = 'ADY',
  /** Afro-Asiatic languages */
  Afa = 'AFA',
  /** Afrihili */
  Afh = 'AFH',
  /** Afrikaans */
  Afr = 'AFR',
  /** Ainu (Japan) */
  Ain = 'AIN',
  /** Akan */
  Aka = 'AKA',
  /** Akkadian */
  Akk = 'AKK',
  /** Albanian */
  Alb = 'ALB',
  /** Aleut */
  Ale = 'ALE',
  /** Algonquian languages */
  Alg = 'ALG',
  /** Southern Altai */
  Alt = 'ALT',
  /** Amharic */
  Amh = 'AMH',
  /** Old English (ca. 450-1100) */
  Ang = 'ANG',
  /** Angika */
  Anp = 'ANP',
  /** Apache languages */
  Apa = 'APA',
  /** Arabic */
  Ara = 'ARA',
  /** Official Aramaic (700-300 BCE) */
  Arc = 'ARC',
  /** Aragonese */
  Arg = 'ARG',
  /** Armenian */
  Arm = 'ARM',
  /** Mapudungun */
  Arn = 'ARN',
  /** Arapaho */
  Arp = 'ARP',
  /** Artificial languages */
  Art = 'ART',
  /** Arawak */
  Arw = 'ARW',
  /** Assamese */
  Asm = 'ASM',
  /** Asturian */
  Ast = 'AST',
  /** Athapascan languages */
  Ath = 'ATH',
  /** Australian languages */
  Aus = 'AUS',
  /** Avaric */
  Ava = 'AVA',
  /** Avestan */
  Ave = 'AVE',
  /** Awadhi */
  Awa = 'AWA',
  /** Aymara */
  Aym = 'AYM',
  /** Azerbaijani */
  Aze = 'AZE',
  /** Banda languages */
  Bad = 'BAD',
  /** Bamileke languages */
  Bai = 'BAI',
  /** Bashkir */
  Bak = 'BAK',
  /** Baluchi */
  Bal = 'BAL',
  /** Bambara */
  Bam = 'BAM',
  /** Balinese */
  Ban = 'BAN',
  /** Basque */
  Baq = 'BAQ',
  /** Basa (Cameroon) */
  Bas = 'BAS',
  /** Baltic languages */
  Bat = 'BAT',
  /** Beja */
  Bej = 'BEJ',
  /** Belarusian */
  Bel = 'BEL',
  /** Bemba (Zambia) */
  Bem = 'BEM',
  /** Bengali */
  Ben = 'BEN',
  /** Berber languages */
  Ber = 'BER',
  /** Bhojpuri */
  Bho = 'BHO',
  /** Bihari languages */
  Bih = 'BIH',
  /** Bikol */
  Bik = 'BIK',
  /** Bini */
  Bin = 'BIN',
  /** Bislama */
  Bis = 'BIS',
  /** Siksika */
  Bla = 'BLA',
  /** Bantu languages */
  Bnt = 'BNT',
  /** Bosnian */
  Bos = 'BOS',
  /** Braj */
  Bra = 'BRA',
  /** Breton */
  Bre = 'BRE',
  /** Batak languages */
  Btk = 'BTK',
  /** Buriat */
  Bua = 'BUA',
  /** Buginese */
  Bug = 'BUG',
  /** Bulgarian */
  Bul = 'BUL',
  /** Burmese */
  Bur = 'BUR',
  /** Bilin */
  Byn = 'BYN',
  /** Caddo */
  Cad = 'CAD',
  /** Central American Indian languages */
  Cai = 'CAI',
  /** Galibi Carib */
  Car = 'CAR',
  /** Catalan */
  Cat = 'CAT',
  /** Caucasian languages */
  Cau = 'CAU',
  /** Cebuano */
  Ceb = 'CEB',
  /** Celtic languages */
  Cel = 'CEL',
  /** Chamorro */
  Cha = 'CHA',
  /** Chibcha */
  Chb = 'CHB',
  /** Chechen */
  Che = 'CHE',
  /** Chagatai */
  Chg = 'CHG',
  /** Chinese */
  Chi = 'CHI',
  /** Chuukese */
  Chk = 'CHK',
  /** Mari (Russia) */
  Chm = 'CHM',
  /** Chinook jargon */
  Chn = 'CHN',
  /** Choctaw */
  Cho = 'CHO',
  /** Chipewyan */
  Chp = 'CHP',
  /** Cherokee */
  Chr = 'CHR',
  /** Church Slavic */
  Chu = 'CHU',
  /** Chuvash */
  Chv = 'CHV',
  /** Cheyenne */
  Chy = 'CHY',
  /** Chamic languages */
  Cmc = 'CMC',
  /** Montenegrin */
  Cnr = 'CNR',
  /** Coptic */
  Cop = 'COP',
  /** Cornish */
  Cor = 'COR',
  /** Corsican */
  Cos = 'COS',
  /** Creoles and pidgins, English‑based */
  Cpe = 'CPE',
  /** Creoles and pidgins, French‑based */
  Cpf = 'CPF',
  /** Creoles and pidgins, Portuguese-based */
  Cpp = 'CPP',
  /** Cree */
  Cre = 'CRE',
  /** Crimean Tatar */
  Crh = 'CRH',
  /** Creoles and pidgins */
  Crp = 'CRP',
  /** Kashubian */
  Csb = 'CSB',
  /** Cushitic languages */
  Cus = 'CUS',
  /** Czech */
  Cze = 'CZE',
  /** Dakota */
  Dak = 'DAK',
  /** Danish */
  Dan = 'DAN',
  /** Dargwa */
  Dar = 'DAR',
  /** Land Dayak languages */
  Day = 'DAY',
  /** Delaware */
  Del = 'DEL',
  /** Slave (Athapascan) */
  Den = 'DEN',
  /** Tlicho */
  Dgr = 'DGR',
  /** Dinka */
  Din = 'DIN',
  /** Dhivehi */
  Div = 'DIV',
  /** Dogri (macrolanguage) */
  Doi = 'DOI',
  /** Dravidian languages */
  Dra = 'DRA',
  /** Lower Sorbian */
  Dsb = 'DSB',
  /** Duala */
  Dua = 'DUA',
  /** Middle Dutch (ca. 1050-1350) */
  Dum = 'DUM',
  /** Dutch */
  Dut = 'DUT',
  /** Dyula */
  Dyu = 'DYU',
  /** Dzongkha */
  Dzo = 'DZO',
  /** Efik */
  Efi = 'EFI',
  /** Egyptian (Ancient) */
  Egy = 'EGY',
  /** Ekajuk */
  Eka = 'EKA',
  /** Elamite */
  Elx = 'ELX',
  /** English */
  Eng = 'ENG',
  /** Middle English (1100-1500) */
  Enm = 'ENM',
  /** Esperanto */
  Epo = 'EPO',
  /** Estonian */
  Est = 'EST',
  /** Ewe */
  Ewe = 'EWE',
  /** Ewondo */
  Ewo = 'EWO',
  /** Fang (Equatorial Guinea) */
  Fan = 'FAN',
  /** Faroese */
  Fao = 'FAO',
  /** Fanti */
  Fat = 'FAT',
  /** Fijian */
  Fij = 'FIJ',
  /** Filipino */
  Fil = 'FIL',
  /** Finnish */
  Fin = 'FIN',
  /** Finno-Ugrian languages */
  Fiu = 'FIU',
  /** Fon */
  Fon = 'FON',
  /** French */
  Fre = 'FRE',
  /** Middle French (ca. 1400-1600) */
  Frm = 'FRM',
  /** Old French (842-ca. 1400) */
  Fro = 'FRO',
  /** Northern Frisian */
  Frr = 'FRR',
  /** Eastern Frisian */
  Frs = 'FRS',
  /** Western Frisian */
  Fry = 'FRY',
  /** Fulah */
  Ful = 'FUL',
  /** Friulian */
  Fur = 'FUR',
  /** Ga */
  Gaa = 'GAA',
  /** Gayo */
  Gay = 'GAY',
  /** Gbaya (Central African Republic) */
  Gba = 'GBA',
  /** Germanic languages */
  Gem = 'GEM',
  /** Georgian */
  Geo = 'GEO',
  /** German */
  Ger = 'GER',
  /** Geez */
  Gez = 'GEZ',
  /** Gilbertese */
  Gil = 'GIL',
  /** Scottish Gaelic */
  Gla = 'GLA',
  /** Irish */
  Gle = 'GLE',
  /** Galician */
  Glg = 'GLG',
  /** Manx */
  Glv = 'GLV',
  /** Middle High German (ca. 1050-1500) */
  Gmh = 'GMH',
  /** Old High German (ca. 750-1050) */
  Goh = 'GOH',
  /** Gondi */
  Gon = 'GON',
  /** Gorontalo */
  Gor = 'GOR',
  /** Gothic */
  Got = 'GOT',
  /** Grebo */
  Grb = 'GRB',
  /** Ancient Greek (to 1453) */
  Grc = 'GRC',
  /** Modern Greek (1453-) */
  Gre = 'GRE',
  /** Guarani */
  Grn = 'GRN',
  /** Swiss German */
  Gsw = 'GSW',
  /** Gujarati */
  Guj = 'GUJ',
  /** Gwichʼin */
  Gwi = 'GWI',
  /** Haida */
  Hai = 'HAI',
  /** Haitian */
  Hat = 'HAT',
  /** Hausa */
  Hau = 'HAU',
  /** Hawaiian */
  Haw = 'HAW',
  /** Hebrew */
  Heb = 'HEB',
  /** Herero */
  Her = 'HER',
  /** Hiligaynon */
  Hil = 'HIL',
  /** Himachali languages */
  Him = 'HIM',
  /** Hindi */
  Hin = 'HIN',
  /** Hittite */
  Hit = 'HIT',
  /** Hmong */
  Hmn = 'HMN',
  /** Hiri Motu */
  Hmo = 'HMO',
  /** Croatian */
  Hrv = 'HRV',
  /** Upper Sorbian */
  Hsb = 'HSB',
  /** Hungarian */
  Hun = 'HUN',
  /** Hupa */
  Hup = 'HUP',
  /** Iban */
  Iba = 'IBA',
  /** Igbo */
  Ibo = 'IBO',
  /** Icelandic */
  Ice = 'ICE',
  /** Ido */
  Ido = 'IDO',
  /** Sichuan Yi */
  Iii = 'III',
  /** Ijo languages */
  Ijo = 'IJO',
  /** Inuktitut */
  Iku = 'IKU',
  /** Interlingue */
  Ile = 'ILE',
  /** Iloko */
  Ilo = 'ILO',
  /** Interlingua (International Auxiliary Language Association) */
  Ina = 'INA',
  /** Indic languages */
  Inc = 'INC',
  /** Indonesian */
  Ind = 'IND',
  /** Indo-European languages */
  Ine = 'INE',
  /** Ingush */
  Inh = 'INH',
  /** Inupiaq */
  Ipk = 'IPK',
  /** Iranian languages */
  Ira = 'IRA',
  /** Iroquoian languages */
  Iro = 'IRO',
  /** Italian */
  Ita = 'ITA',
  /** Javanese */
  Jav = 'JAV',
  /** Lojban */
  Jbo = 'JBO',
  /** Japanese */
  Jpn = 'JPN',
  /** Judeo-Persian */
  Jpr = 'JPR',
  /** Judeo-Arabic */
  Jrb = 'JRB',
  /** Kara-Kalpak */
  Kaa = 'KAA',
  /** Kabyle */
  Kab = 'KAB',
  /** Kachin */
  Kac = 'KAC',
  /** Kalaallisut */
  Kal = 'KAL',
  /** Kamba (Kenya) */
  Kam = 'KAM',
  /** Kannada */
  Kan = 'KAN',
  /** Karen languages */
  Kar = 'KAR',
  /** Kashmiri */
  Kas = 'KAS',
  /** Kanuri */
  Kau = 'KAU',
  /** Kawi */
  Kaw = 'KAW',
  /** Kazakh */
  Kaz = 'KAZ',
  /** Kabardian */
  Kbd = 'KBD',
  /** Khasi */
  Kha = 'KHA',
  /** Khoisan languages */
  Khi = 'KHI',
  /** Khmer */
  Khm = 'KHM',
  /** Khotanese */
  Kho = 'KHO',
  /** Kikuyu */
  Kik = 'KIK',
  /** Kinyarwanda */
  Kin = 'KIN',
  /** Kirghiz */
  Kir = 'KIR',
  /** Kimbundu */
  Kmb = 'KMB',
  /** Konkani (macrolanguage) */
  Kok = 'KOK',
  /** Komi */
  Kom = 'KOM',
  /** Kongo */
  Kon = 'KON',
  /** Korean */
  Kor = 'KOR',
  /** Kosraean */
  Kos = 'KOS',
  /** Kpelle */
  Kpe = 'KPE',
  /** Karachay-Balkar */
  Krc = 'KRC',
  /** Karelian */
  Krl = 'KRL',
  /** Kru languages */
  Kro = 'KRO',
  /** Kurukh */
  Kru = 'KRU',
  /** Kuanyama */
  Kua = 'KUA',
  /** Kumyk */
  Kum = 'KUM',
  /** Kurdish */
  Kur = 'KUR',
  /** Kutenai */
  Kut = 'KUT',
  /** Ladino */
  Lad = 'LAD',
  /** Lahnda */
  Lah = 'LAH',
  /** Lamba */
  Lam = 'LAM',
  /** Lao */
  Lao = 'LAO',
  /** Latin */
  Lat = 'LAT',
  /** Latvian */
  Lav = 'LAV',
  /** Lezghian */
  Lez = 'LEZ',
  /** Limburgan */
  Lim = 'LIM',
  /** Lingala */
  Lin = 'LIN',
  /** Lithuanian */
  Lit = 'LIT',
  /** Mongo */
  Lol = 'LOL',
  /** Lozi */
  Loz = 'LOZ',
  /** Luxembourgish */
  Ltz = 'LTZ',
  /** Luba-Lulua */
  Lua = 'LUA',
  /** Luba-Katanga */
  Lub = 'LUB',
  /** Ganda */
  Lug = 'LUG',
  /** Luiseno */
  Lui = 'LUI',
  /** Lunda */
  Lun = 'LUN',
  /** Luo (Kenya and Tanzania) */
  Luo = 'LUO',
  /** Lushai */
  Lus = 'LUS',
  /** Macedonian */
  Mac = 'MAC',
  /** Madurese */
  Mad = 'MAD',
  /** Magahi */
  Mag = 'MAG',
  /** Marshallese */
  Mah = 'MAH',
  /** Maithili */
  Mai = 'MAI',
  /** Makasar */
  Mak = 'MAK',
  /** Malayalam */
  Mal = 'MAL',
  /** Mandingo */
  Man = 'MAN',
  /** Maori */
  Mao = 'MAO',
  /** Austronesian languages */
  Map = 'MAP',
  /** Marathi */
  Mar = 'MAR',
  /** Masai */
  Mas = 'MAS',
  /** Malay (macrolanguage) */
  May = 'MAY',
  /** Moksha */
  Mdf = 'MDF',
  /** Mandar */
  Mdr = 'MDR',
  /** Mende (Sierra Leone) */
  Men = 'MEN',
  /** Middle Irish (900-1200) */
  Mga = 'MGA',
  /** Mi'kmaq */
  Mic = 'MIC',
  /** Minangkabau */
  Min = 'MIN',
  /** Uncoded languages */
  Mis = 'MIS',
  /** Mon-Khmer languages */
  Mkh = 'MKH',
  /** Malagasy */
  Mlg = 'MLG',
  /** Maltese */
  Mlt = 'MLT',
  /** Manchu */
  Mnc = 'MNC',
  /** Manipuri */
  Mni = 'MNI',
  /** Manobo languages */
  Mno = 'MNO',
  /** Mohawk */
  Moh = 'MOH',
  /** Mongolian */
  Mon = 'MON',
  /** Mossi */
  Mos = 'MOS',
  /** Multiple languages */
  Mul = 'MUL',
  /** Munda languages */
  Mun = 'MUN',
  /** Creek */
  Mus = 'MUS',
  /** Mirandese */
  Mwl = 'MWL',
  /** Marwari */
  Mwr = 'MWR',
  /** Mayan languages */
  Myn = 'MYN',
  /** Erzya */
  Myv = 'MYV',
  /** Nahuatl languages */
  Nah = 'NAH',
  /** North American Indian languages */
  Nai = 'NAI',
  /** Neapolitan */
  Nap = 'NAP',
  /** Nauru */
  Nau = 'NAU',
  /** Navajo */
  Nav = 'NAV',
  /** South Ndebele */
  Nbl = 'NBL',
  /** North Ndebele */
  Nde = 'NDE',
  /** Ndonga */
  Ndo = 'NDO',
  /** Low German */
  Nds = 'NDS',
  /** Nepali (macrolanguage) */
  Nep = 'NEP',
  /** Newari */
  New = 'NEW',
  /** Nias */
  Nia = 'NIA',
  /** Niger-Kordofanian languages */
  Nic = 'NIC',
  /** Niuean */
  Niu = 'NIU',
  /** Norwegian Nynorsk */
  Nno = 'NNO',
  /** Norwegian Bokmål */
  Nob = 'NOB',
  /** Nogai */
  Nog = 'NOG',
  /** Old Norse */
  Non = 'NON',
  /** Norwegian */
  Nor = 'NOR',
  /** N'Ko */
  Nqo = 'NQO',
  /** Pedi */
  Nso = 'NSO',
  /** Nubian languages */
  Nub = 'NUB',
  /** Classical Newari */
  Nwc = 'NWC',
  /** Nyanja */
  Nya = 'NYA',
  /** Nyamwezi */
  Nym = 'NYM',
  /** Nyankole */
  Nyn = 'NYN',
  /** Nyoro */
  Nyo = 'NYO',
  /** Nzima */
  Nzi = 'NZI',
  /** Occitan (post 1500) */
  Oci = 'OCI',
  /** Ojibwa */
  Oji = 'OJI',
  /** Oriya (macrolanguage) */
  Ori = 'ORI',
  /** Oromo */
  Orm = 'ORM',
  /** Osage */
  Osa = 'OSA',
  /** Ossetian */
  Oss = 'OSS',
  /** Ottoman Turkish (1500-1928) */
  Ota = 'OTA',
  /** Otomian languages */
  Oto = 'OTO',
  /** Papuan languages */
  Paa = 'PAA',
  /** Pangasinan */
  Pag = 'PAG',
  /** Pahlavi */
  Pal = 'PAL',
  /** Pampanga */
  Pam = 'PAM',
  /** Panjabi */
  Pan = 'PAN',
  /** Papiamento */
  Pap = 'PAP',
  /** Palauan */
  Pau = 'PAU',
  /** Old Persian (ca. 600-400 B.C.) */
  Peo = 'PEO',
  /** Persian */
  Per = 'PER',
  /** Philippine languages */
  Phi = 'PHI',
  /** Phoenician */
  Phn = 'PHN',
  /** Pali */
  Pli = 'PLI',
  /** Polish */
  Pol = 'POL',
  /** Pohnpeian */
  Pon = 'PON',
  /** Portuguese */
  Por = 'POR',
  /** Prakrit languages */
  Pra = 'PRA',
  /** Old Provençal (to 1500) */
  Pro = 'PRO',
  /** Pushto */
  Pus = 'PUS',
  /** Reserved for local use */
  Qaa = 'QAA',
  /** Quechua */
  Que = 'QUE',
  /** Rajasthani */
  Raj = 'RAJ',
  /** Rapanui */
  Rap = 'RAP',
  /** Rarotongan */
  Rar = 'RAR',
  /** Romance languages */
  Roa = 'ROA',
  /** Romansh */
  Roh = 'ROH',
  /** Romany */
  Rom = 'ROM',
  /** Romanian */
  Rum = 'RUM',
  /** Rundi */
  Run = 'RUN',
  /** Macedo-Romanian */
  Rup = 'RUP',
  /** Russian */
  Rus = 'RUS',
  /** Sandawe */
  Sad = 'SAD',
  /** Sango */
  Sag = 'SAG',
  /** Yakut */
  Sah = 'SAH',
  /** South American Indian languages */
  Sai = 'SAI',
  /** Salishan languages */
  Sal = 'SAL',
  /** Samaritan Aramaic */
  Sam = 'SAM',
  /** Sanskrit */
  San = 'SAN',
  /** Sasak */
  Sas = 'SAS',
  /** Santali */
  Sat = 'SAT',
  /** Sicilian */
  Scn = 'SCN',
  /** Scots */
  Sco = 'SCO',
  /** Selkup */
  Sel = 'SEL',
  /** Semitic languages */
  Sem = 'SEM',
  /** Old Irish (to 900) */
  Sga = 'SGA',
  /** sign languages */
  Sgn = 'SGN',
  /** Shan */
  Shn = 'SHN',
  /** Sidamo */
  Sid = 'SID',
  /** Sinhala */
  Sin = 'SIN',
  /** Siouan languages */
  Sio = 'SIO',
  /** Sino-Tibetan languages */
  Sit = 'SIT',
  /** Slavic languages */
  Sla = 'SLA',
  /** Slovak */
  Slo = 'SLO',
  /** Slovenian */
  Slv = 'SLV',
  /** Southern Sami */
  Sma = 'SMA',
  /** Northern Sami */
  Sme = 'SME',
  /** Sami languages */
  Smi = 'SMI',
  /** Lule Sami */
  Smj = 'SMJ',
  /** Inari Sami */
  Smn = 'SMN',
  /** Samoan */
  Smo = 'SMO',
  /** Skolt Sami */
  Sms = 'SMS',
  /** Shona */
  Sna = 'SNA',
  /** Sindhi */
  Snd = 'SND',
  /** Soninke */
  Snk = 'SNK',
  /** Sogdian */
  Sog = 'SOG',
  /** Somali */
  Som = 'SOM',
  /** Songhai languages */
  Son = 'SON',
  /** Southern Sotho */
  Sot = 'SOT',
  /** Spanish */
  Spa = 'SPA',
  /** Sardinian */
  Srd = 'SRD',
  /** Sranan Tongo */
  Srn = 'SRN',
  /** Serbian */
  Srp = 'SRP',
  /** Serer */
  Srr = 'SRR',
  /** Nilo-Saharan languages */
  Ssa = 'SSA',
  /** Swati */
  Ssw = 'SSW',
  /** Sukuma */
  Suk = 'SUK',
  /** Sundanese */
  Sun = 'SUN',
  /** Susu */
  Sus = 'SUS',
  /** Sumerian */
  Sux = 'SUX',
  /** Swahili (macrolanguage) */
  Swa = 'SWA',
  /** Swedish */
  Swe = 'SWE',
  /** Classical Syriac */
  Syc = 'SYC',
  /** Syriac */
  Syr = 'SYR',
  /** Tahitian */
  Tah = 'TAH',
  /** Tai languages */
  Tai = 'TAI',
  /** Tamil */
  Tam = 'TAM',
  /** Tatar */
  Tat = 'TAT',
  /** Telugu */
  Tel = 'TEL',
  /** Timne */
  Tem = 'TEM',
  /** Tereno */
  Ter = 'TER',
  /** Tetum */
  Tet = 'TET',
  /** Tajik */
  Tgk = 'TGK',
  /** Tagalog */
  Tgl = 'TGL',
  /** Thai */
  Tha = 'THA',
  /** Tibetan */
  Tib = 'TIB',
  /** Tigre */
  Tig = 'TIG',
  /** Tigrinya */
  Tir = 'TIR',
  /** Tiv */
  Tiv = 'TIV',
  /** Tokelau */
  Tkl = 'TKL',
  /** Klingon */
  Tlh = 'TLH',
  /** Tlingit */
  Tli = 'TLI',
  /** Tamashek */
  Tmh = 'TMH',
  /** Tonga (Nyasa) */
  Tog = 'TOG',
  /** Tonga (Tonga Islands) */
  Ton = 'TON',
  /** Tok Pisin */
  Tpi = 'TPI',
  /** Tsimshian */
  Tsi = 'TSI',
  /** Tswana */
  Tsn = 'TSN',
  /** Tsonga */
  Tso = 'TSO',
  /** Turkmen */
  Tuk = 'TUK',
  /** Tumbuka */
  Tum = 'TUM',
  /** Tupi languages */
  Tup = 'TUP',
  /** Turkish */
  Tur = 'TUR',
  /** Altaic languages */
  Tut = 'TUT',
  /** Tuvalu */
  Tvl = 'TVL',
  /** Twi */
  Twi = 'TWI',
  /** Tuvinian */
  Tyv = 'TYV',
  /** Udmurt */
  Udm = 'UDM',
  /** Ugaritic */
  Uga = 'UGA',
  /** Uighur */
  Uig = 'UIG',
  /** Ukrainian */
  Ukr = 'UKR',
  /** Umbundu */
  Umb = 'UMB',
  /** Undetermined */
  Und = 'UND',
  /** Urdu */
  Urd = 'URD',
  /** Uzbek */
  Uzb = 'UZB',
  /** Vai */
  Vai = 'VAI',
  /** Venda */
  Ven = 'VEN',
  /** Vietnamese */
  Vie = 'VIE',
  /** Volapük */
  Vol = 'VOL',
  /** Votic */
  Vot = 'VOT',
  /** Wakashan languages */
  Wak = 'WAK',
  /** Wolaytta */
  Wal = 'WAL',
  /** Waray (Philippines) */
  War = 'WAR',
  /** Washo */
  Was = 'WAS',
  /** Welsh */
  Wel = 'WEL',
  /** Sorbian languages */
  Wen = 'WEN',
  /** Walloon */
  Wln = 'WLN',
  /** Wolof */
  Wol = 'WOL',
  /** Kalmyk */
  Xal = 'XAL',
  /** Xhosa */
  Xho = 'XHO',
  /** Yao */
  Yao = 'YAO',
  /** Yapese */
  Yap = 'YAP',
  /** Yiddish */
  Yid = 'YID',
  /** Yoruba */
  Yor = 'YOR',
  /** Yupik languages */
  Ypk = 'YPK',
  /** Zapotec */
  Zap = 'ZAP',
  /** Blissymbols */
  Zbl = 'ZBL',
  /** Zenaga */
  Zen = 'ZEN',
  /** Standard Moroccan Tamazight */
  Zgh = 'ZGH',
  /** Zhuang */
  Zha = 'ZHA',
  /** Zande languages */
  Znd = 'ZND',
  /** Zulu */
  Zul = 'ZUL',
  /** Zuni */
  Zun = 'ZUN',
  /** No linguistic content */
  Zxx = 'ZXX',
  /** Zaza */
  Zza = 'ZZA'
}

/** Field to use when sorting languages list */
export enum LanguageField {
  CreatedAt = 'CREATED_AT',
  LanguageCode = 'LANGUAGE_CODE',
  LanguageId = 'LANGUAGE_ID',
  LanguageRelation = 'LANGUAGE_RELATION',
  UpdatedAt = 'UPDATED_AT',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting languages list */
export type LanguageOrderBy = {
  direction: Direction;
  field: LanguageField;
};

/** Relation between a language listed for a work and the original language of the work's text */
export enum LanguageRelation {
  /** Original language of the text */
  Original = 'ORIGINAL',
  /** Language from which the text was translated */
  TranslatedFrom = 'TRANSLATED_FROM',
  /** Language into which the text has been translated */
  TranslatedInto = 'TRANSLATED_INTO'
}

/** Unit of measurement for physical Work dimensions (mm, cm or in) */
export enum LengthUnit {
  /** Centimetres */
  Cm = 'CM',
  /** Inches */
  In = 'IN',
  /** Millimetres */
  Mm = 'MM'
}

/** BCP-47 code representing locale */
export enum LocaleCode {
  /** Afrikaans (af) */
  Af = 'AF',
  /** Afrikaans (Namibia) (af-NA) */
  AfNa = 'AF_NA',
  /** Afrikaans (South Africa) (af-ZA) */
  AfZa = 'AF_ZA',
  /** Aghem (agq) */
  Agq = 'AGQ',
  /** Aghem (Cameroon) (agq-CM) */
  AgqCm = 'AGQ_CM',
  /** Antigua and Barbuda Creole English */
  Aig = 'AIG',
  /** Akan (ak) */
  Ak = 'AK',
  /** Akan (Ghana) (ak-GH) */
  AkGh = 'AK_GH',
  /** Amharic (am) */
  Am = 'AM',
  /** Amharic (Ethiopia) (am-ET) */
  AmEt = 'AM_ET',
  /** Arabic (ar) */
  Ar = 'AR',
  /** Arabic (World) (ar-001) */
  Ar001 = 'AR001',
  /** Arabic (United Arab Emirates) (ar-AE) */
  ArAe = 'AR_AE',
  /** Arabic (Bahrain) (ar-BH) */
  ArBh = 'AR_BH',
  /** Arabic (Algeria) (ar-DZ) */
  ArDz = 'AR_DZ',
  /** Arabic (Egypt) (ar-EG) */
  ArEg = 'AR_EG',
  /** Arabic (Iraq) (ar-IQ) */
  ArIq = 'AR_IQ',
  /** Arabic (Jordan) (ar-JO) */
  ArJo = 'AR_JO',
  /** Arabic (Kuwait) (ar-KW) */
  ArKw = 'AR_KW',
  /** Arabic (Lebanon) (ar-LB) */
  ArLb = 'AR_LB',
  /** Arabic (Libya) (ar-LY) */
  ArLy = 'AR_LY',
  /** Arabic (Morocco) (ar-MA) */
  ArMa = 'AR_MA',
  /** Arabic (Oman) (ar-OM) */
  ArOm = 'AR_OM',
  /** Arabic (Qatar) (ar-QA) */
  ArQa = 'AR_QA',
  /** Arabic (Saudi Arabia) (ar-SA) */
  ArSa = 'AR_SA',
  /** Arabic (Sudan) (ar-SD) */
  ArSd = 'AR_SD',
  /** Arabic (Syria) (ar-SY) */
  ArSy = 'AR_SY',
  /** Arabic (Tunisia) (ar-TN) */
  ArTn = 'AR_TN',
  /** Arabic (Yemen) (ar-YE) */
  ArYe = 'AR_YE',
  /** Assamese (as) */
  As = 'AS',
  /** Asu (asa) */
  Asa = 'ASA',
  /** Asu (Tanzania) (asa-TZ) */
  AsaTz = 'ASA_TZ',
  /** Asturian (ast) */
  Ast = 'AST',
  /** Asturian (Spain) (ast-ES) */
  AstEs = 'AST_ES',
  /** Assamese (India) (as-IN) */
  AsIn = 'AS_IN',
  /** Azerbaijani (az) */
  Az = 'AZ',
  /** Azerbaijani (Cyrillic) (az-Cyrl) */
  AzCyrl = 'AZ_CYRL',
  /** Azerbaijani (Cyrillic, Azerbaijan) (az-Cyrl-AZ) */
  AzCyrlAz = 'AZ_CYRL_AZ',
  /** Azerbaijani (Latin) (az-Latn) */
  AzLatn = 'AZ_LATN',
  /** Azerbaijani (Latin, Azerbaijan) (az-Latn-AZ) */
  AzLatnAz = 'AZ_LATN_AZ',
  /** Bahamas Creole English */
  Bah = 'BAH',
  /** Basaa (bas) */
  Bas = 'BAS',
  /** Basaa (Cameroon) (bas-CM) */
  BasCm = 'BAS_CM',
  /** Belarusian (be) */
  Be = 'BE',
  /** Bemba (bem) */
  Bem = 'BEM',
  /** Bemba (Zambia) (bem-ZM) */
  BemZm = 'BEM_ZM',
  /** Bena (bez) */
  Bez = 'BEZ',
  /** Bena (Tanzania) (bez-TZ) */
  BezTz = 'BEZ_TZ',
  /** Belarusian (Belarus) (be-BY) */
  BeBy = 'BE_BY',
  /** Bulgarian (bg) */
  Bg = 'BG',
  /** Bulgarian (Bulgaria) (bg-BG) */
  BgBg = 'BG_BG',
  /** Bambara (bm) */
  Bm = 'BM',
  /** Bambara (Mali) (bm-ML) */
  BmMl = 'BM_ML',
  /** Bengali (bn) */
  Bn = 'BN',
  /** Bengali (Bangladesh) (bn-BD) */
  BnBd = 'BN_BD',
  /** Bengali (India) (bn-IN) */
  BnIn = 'BN_IN',
  /** Tibetan (bo) */
  Bo = 'BO',
  /** Tibetan (China) (bo-CN) */
  BoCn = 'BO_CN',
  /** Tibetan (India) (bo-IN) */
  BoIn = 'BO_IN',
  /** Breton (br) */
  Br = 'BR',
  /** Bodo (brx) */
  Brx = 'BRX',
  /** Bodo (India) (brx-IN) */
  BrxIn = 'BRX_IN',
  /** Breton (France) (br-FR) */
  BrFr = 'BR_FR',
  /** Bosnian (bs) */
  Bs = 'BS',
  /** Bosnian (Bosnia and Herzegovina) (bs-BA) */
  BsBa = 'BS_BA',
  /** Catalan (ca) */
  Ca = 'CA',
  /** Catalan (Spain) (ca-ES) */
  CaEs = 'CA_ES',
  /** Valencian (Spain Catalan) (ca-ES-valencia) */
  CaEsValencia = 'CA_ES_VALENCIA',
  /** Chiga (cgg) */
  Cgg = 'CGG',
  /** Chiga (Uganda) (cgg-UG) */
  CggUg = 'CGG_UG',
  /** Cherokee (chr) */
  Chr = 'CHR',
  /** Cherokee (United States) (chr-US) */
  ChrUs = 'CHR_US',
  /** Central Kurdish (ckb) */
  Ckb = 'CKB',
  /** Czech (cs) */
  Cs = 'CS',
  /** Czech (Czech Republic) (cs-CZ) */
  CsCz = 'CS_CZ',
  /** Welsh (cy) */
  Cy = 'CY',
  /** Welsh (United Kingdom) (cy-GB) */
  CyGb = 'CY_GB',
  /** Danish (da) */
  Da = 'DA',
  /** Taita (dav) */
  Dav = 'DAV',
  /** Taita (Kenya) (dav-KE) */
  DavKe = 'DAV_KE',
  /** Danish (Denmark) (da-DK) */
  DaDk = 'DA_DK',
  /** German (de) */
  De = 'DE',
  /** German (Austria) (de-AT) */
  DeAt = 'DE_AT',
  /** German (Belgium) (de-BE) */
  DeBe = 'DE_BE',
  /** German (Switzerland) (de-CH) */
  DeCh = 'DE_CH',
  /** German (Germany) (de-DE) */
  DeDe = 'DE_DE',
  /** German (Liechtenstein) (de-LI) */
  DeLi = 'DE_LI',
  /** German (Luxembourg) (de-LU) */
  DeLu = 'DE_LU',
  /** Zarma (dje) */
  Dje = 'DJE',
  /** Zarma (Niger) (dje-NE) */
  DjeNe = 'DJE_NE',
  /** Duala (dua) */
  Dua = 'DUA',
  /** Duala (Cameroon) (dua-CM) */
  DuaCm = 'DUA_CM',
  /** Dhivehi (Maldives) */
  Dv = 'DV',
  /** Jola-Fonyi (dyo) */
  Dyo = 'DYO',
  /** Jola-Fonyi (Senegal) (dyo-SN) */
  DyoSn = 'DYO_SN',
  /** Embu (ebu) */
  Ebu = 'EBU',
  /** Embu (Kenya) (ebu-KE) */
  EbuKe = 'EBU_KE',
  /** Ewe (ee) */
  Ee = 'EE',
  /** Ewe (Ghana) (ee-GH) */
  EeGh = 'EE_GH',
  /** Ewe (Togo) (ee-TG) */
  EeTg = 'EE_TG',
  /** Greek (el) */
  El = 'EL',
  /** Greek (Cyprus) (el-CY) */
  ElCy = 'EL_CY',
  /** Greek (Greece) (el-GR) */
  ElGr = 'EL_GR',
  /** English */
  En = 'EN',
  /** English (U.A.E.) (en-AE) */
  EnAe = 'EN_AE',
  /** English (Anguilla) (en-AI) */
  EnAi = 'EN_AI',
  /** English (American Samoa) (en-AS) */
  EnAs = 'EN_AS',
  /** English (Austria) (en-AT) */
  EnAt = 'EN_AT',
  /** English (Australia) (en-AU) */
  EnAu = 'EN_AU',
  /** English (Barbados) (en-BB) */
  EnBb = 'EN_BB',
  /** English (Belgium) (en-BE) */
  EnBe = 'EN_BE',
  /** English (Burundi) (en-BI) */
  EnBi = 'EN_BI',
  /** English (Bermuda) (en-BM) */
  EnBm = 'EN_BM',
  /** English (Botswana) (en-BW) */
  EnBw = 'EN_BW',
  /** English (Belize) (en-BZ) */
  EnBz = 'EN_BZ',
  /** English (Canada) (en-CA) */
  EnCa = 'EN_CA',
  /** English (Cocos [Keeling] Islands) (en-CC) */
  EnCc = 'EN_CC',
  /** English (Switzerland) (en-CH) */
  EnCh = 'EN_CH',
  /** English (Cook Islands) (en-CK) */
  EnCk = 'EN_CK',
  /** English (Cameroon) (en-CM) */
  EnCm = 'EN_CM',
  /** English (Christmas Island) (en-CX) */
  EnCx = 'EN_CX',
  /** English (Cyprus) (en-CY) */
  EnCy = 'EN_CY',
  /** English (Germany) (en-DE) */
  EnDe = 'EN_DE',
  /** English (Diego Garcia) (en-DG) */
  EnDg = 'EN_DG',
  /** English (Denmark) (en-DK) */
  EnDk = 'EN_DK',
  /** English (Dominica) (en-DM) */
  EnDm = 'EN_DM',
  /** English (Egypt) (en-EG) */
  EnEg = 'EN_EG',
  /** English (Eritrea) (en-ER) */
  EnEr = 'EN_ER',
  /** English (Europe) (en-EU) */
  EnEu = 'EN_EU',
  /** English (Finland) (en-FI) */
  EnFi = 'EN_FI',
  /** English (Fiji) (en-FJ) */
  EnFj = 'EN_FJ',
  /** English (Falkland Islands) (en-FK) */
  EnFk = 'EN_FK',
  /** English (Micronesia) (en-FM) */
  EnFm = 'EN_FM',
  /** English (United Kingdom) (en-GB) */
  EnGb = 'EN_GB',
  /** English (Grenada) (en-GD) */
  EnGd = 'EN_GD',
  /** English (Guernsey) (en-GG) */
  EnGg = 'EN_GG',
  /** English (Ghana) (en-GH) */
  EnGh = 'EN_GH',
  /** English (Gibraltar) (en-GI) */
  EnGi = 'EN_GI',
  /** English (Gambia) (en-GM) */
  EnGm = 'EN_GM',
  /** English (Guam) (en-GU) */
  EnGu = 'EN_GU',
  /** English (Guyana) (en-GY) */
  EnGy = 'EN_GY',
  /** English (Hong Kong SAR China) (en-HK) */
  EnHk = 'EN_HK',
  /** English (Ireland) (en-IE) */
  EnIe = 'EN_IE',
  /** English (Israel) (en-IL) */
  EnIl = 'EN_IL',
  /** English (Isle of Man) (en-IM) */
  EnIm = 'EN_IM',
  /** English (India) (en-IN) */
  EnIn = 'EN_IN',
  /** English (British Indian Ocean Territory) (en-IO) */
  EnIo = 'EN_IO',
  /** English (Jersey) (en-JE) */
  EnJe = 'EN_JE',
  /** English (Jamaica) (en-JM) */
  EnJm = 'EN_JM',
  /** English (Kenya) (en-KE) */
  EnKe = 'EN_KE',
  /** English (Kiribati) (en-KI) */
  EnKi = 'EN_KI',
  /** English (St Kitts & Nevis) (en-KN) */
  EnKn = 'EN_KN',
  /** English (Kuwait) (en-KW) */
  EnKw = 'EN_KW',
  /** English (Cayman Islands) (en-KY) */
  EnKy = 'EN_KY',
  /** English (St Lucia) (en-LC) */
  EnLc = 'EN_LC',
  /** English (Lesotho) (en-LS) */
  EnLs = 'EN_LS',
  /** English (Madagascar) (en-MG) */
  EnMg = 'EN_MG',
  /** English (Marshall Islands) (en-MH) */
  EnMh = 'EN_MH',
  /** English (Macao SAR China) (en-MO) */
  EnMo = 'EN_MO',
  /** English (Northern Mariana Islands) (en-MP) */
  EnMp = 'EN_MP',
  /** English (Montserrat) (en-MS) */
  EnMs = 'EN_MS',
  /** English (Malta) (en-MT) */
  EnMt = 'EN_MT',
  /** English (Mauritius) (en-MU) */
  EnMu = 'EN_MU',
  /** English (Malawi) (en-MW) */
  EnMw = 'EN_MW',
  /** English (Malaysia) (en-MY) */
  EnMy = 'EN_MY',
  /** English (Namibia) (en-NA) */
  EnNa = 'EN_NA',
  /** English (Norfolk Island) (en-NF) */
  EnNf = 'EN_NF',
  /** English (Nigeria) (en-NG) */
  EnNg = 'EN_NG',
  /** English (Netherlands) (en-NL) */
  EnNl = 'EN_NL',
  /** English (Norway) (en-NO) */
  EnNo = 'EN_NO',
  /** English (Nauru) (en-NR) */
  EnNr = 'EN_NR',
  /** English (Niue) (en-NU) */
  EnNu = 'EN_NU',
  /** English (New Zealand) (en-NZ) */
  EnNz = 'EN_NZ',
  /** English (Panama) (en-PA) */
  EnPa = 'EN_PA',
  /** English (Papua New Guinea) (en-PG) */
  EnPg = 'EN_PG',
  /** English (Philippines) (en-PH) */
  EnPh = 'EN_PH',
  /** English (Pakistan) (en-PK) */
  EnPk = 'EN_PK',
  /** English (Pitcairn Islands) (en-PN) */
  EnPn = 'EN_PN',
  /** English (Puerto Rico) (en-PR) */
  EnPr = 'EN_PR',
  /** English (Palau) (en-PW) */
  EnPw = 'EN_PW',
  /** English (Rwanda) (en-RW) */
  EnRw = 'EN_RW',
  /** English (Saudi Arabia) (en-SA) */
  EnSa = 'EN_SA',
  /** English (Solomon Islands) (en-SB) */
  EnSb = 'EN_SB',
  /** English (Seychelles) (en-SC) */
  EnSc = 'EN_SC',
  /** English (Sudan) (en-SD) */
  EnSd = 'EN_SD',
  /** English (Sweden) (en-SE) */
  EnSe = 'EN_SE',
  /** English (Singapore) (en-SG) */
  EnSg = 'EN_SG',
  /** English (St Helena) (en-SH) */
  EnSh = 'EN_SH',
  /** English (Slovenia) (en-SI) */
  EnSi = 'EN_SI',
  /** English (Sierra Leone) (en-SL) */
  EnSl = 'EN_SL',
  /** English (South Sudan) (en-SS) */
  EnSs = 'EN_SS',
  /** English (Sint Maarten) (en-SX) */
  EnSx = 'EN_SX',
  /** English (Swaziland) (en-SZ) */
  EnSz = 'EN_SZ',
  /** English (Tokelau) (en-TK) */
  EnTk = 'EN_TK',
  /** English (Tonga) (en-TO) */
  EnTo = 'EN_TO',
  /** English (Trinidad and Tobago) (en-TT) */
  EnTt = 'EN_TT',
  /** English (Tuvalu) (en-TV) */
  EnTv = 'EN_TV',
  /** English (Tanzania) (en-TZ) */
  EnTz = 'EN_TZ',
  /** English (Uganda) (en-UG) */
  EnUg = 'EN_UG',
  /** English (U.S. Minor Outlying Islands) (en-UM) */
  EnUm = 'EN_UM',
  /** English (United States) (en-US) */
  EnUs = 'EN_US',
  /** English (U.S., Computer) (en-US-POSIX) */
  EnUsPosix = 'EN_US_POSIX',
  /** English (U.S. Virgin Islands) (en-VI) */
  EnVi = 'EN_VI',
  /** English (Vanuatu) (en-VU) */
  EnVu = 'EN_VU',
  /** English (Samoa) (en-WS) */
  EnWs = 'EN_WS',
  /** English (South Africa) (en-ZA) */
  EnZa = 'EN_ZA',
  /** English (Zambia) (en-ZM) */
  EnZm = 'EN_ZM',
  /** English (Zimbabwe) (en-ZW) */
  EnZw = 'EN_ZW',
  /** Esperanto (eo) */
  Eo = 'EO',
  /** Spanish (es) */
  Es = 'ES',
  /** Spanish (Latin America) (es-419) */
  Es419 = 'ES419',
  /** Spanish (Argentina) (es-AR) */
  EsAr = 'ES_AR',
  /** Spanish (Bolivia) (es-BO) */
  EsBo = 'ES_BO',
  /** Spanish (Chile) (es-CL) */
  EsCl = 'ES_CL',
  /** Spanish (Colombia) (es-CO) */
  EsCo = 'ES_CO',
  /** Spanish (Costa Rica) (es-CR) */
  EsCr = 'ES_CR',
  /** Spanish (Dominican Republic) (es-DO) */
  EsDo = 'ES_DO',
  /** Spanish (Ecuador) (es-EC) */
  EsEc = 'ES_EC',
  /** Spanish (Spain) (es-ES) */
  EsEs = 'ES_ES',
  /** Spanish (Equatorial Guinea) (es-GQ) */
  EsGq = 'ES_GQ',
  /** Spanish (Guatemala) (es-GT) */
  EsGt = 'ES_GT',
  /** Spanish (Honduras) (es-HN) */
  EsHn = 'ES_HN',
  /** Spanish (Mexico) (es-MX) */
  EsMx = 'ES_MX',
  /** Spanish (Nicaragua) (es-NI) */
  EsNi = 'ES_NI',
  /** Spanish (Panama) (es-PA) */
  EsPa = 'ES_PA',
  /** Spanish (Peru) (es-PE) */
  EsPe = 'ES_PE',
  /** Spanish (Puerto Rico) (es-PR) */
  EsPr = 'ES_PR',
  /** Spanish (Paraguay) (es-PY) */
  EsPy = 'ES_PY',
  /** Spanish (El Salvador) (es-SV) */
  EsSv = 'ES_SV',
  /** Spanish (United States) (es-US) */
  EsUs = 'ES_US',
  /** Spanish (Uruguay) (es-UY) */
  EsUy = 'ES_UY',
  /** Spanish (Venezuela) (es-VE) */
  EsVe = 'ES_VE',
  /** Estonian (et) */
  Et = 'ET',
  /** Estonian (Estonia) (et-EE) */
  EtEe = 'ET_EE',
  /** Basque (eu) */
  Eu = 'EU',
  /** Basque (Spain) (eu-ES) */
  EuEs = 'EU_ES',
  /** Ewondo (ewo) */
  Ewo = 'EWO',
  /** Ewondo (Cameroon) (ewo-CM) */
  EwoCm = 'EWO_CM',
  /** Persian (fa) */
  Fa = 'FA',
  /** Persian (Afghanistan) (fa-AF) */
  FaAf = 'FA_AF',
  /** Persian (Iran) (fa-IR) */
  FaIr = 'FA_IR',
  /** Fulah (ff) */
  Ff = 'FF',
  /** Fulah (Senegal) (ff-SN) */
  FfSn = 'FF_SN',
  /** Finnish (fi) */
  Fi = 'FI',
  /** Filipino (fil) */
  Fil = 'FIL',
  /** Filipino (Philippines) (fil-PH) */
  FilPh = 'FIL_PH',
  /** Finnish (Finland) (fi-FI) */
  FiFi = 'FI_FI',
  /** Faroese (fo) */
  Fo = 'FO',
  /** Faroese (Faroe Islands) (fo-FO) */
  FoFo = 'FO_FO',
  /** French (fr) */
  Fr = 'FR',
  /** French (Belgium) (fr-BE) */
  FrBe = 'FR_BE',
  /** French (Burkina Faso) (fr-BF) */
  FrBf = 'FR_BF',
  /** French (Burundi) (fr-BI) */
  FrBi = 'FR_BI',
  /** French (Benin) (fr-BJ) */
  FrBj = 'FR_BJ',
  /** French (Saint Barthélemy) (fr-BL) */
  FrBl = 'FR_BL',
  /** French (Canada) (fr-CA) */
  FrCa = 'FR_CA',
  /** French (Congo - Kinshasa) (fr-CD) */
  FrCd = 'FR_CD',
  /** French (Central African Republic) (fr-CF) */
  FrCf = 'FR_CF',
  /** French (Congo - Brazzaville) (fr-CG) */
  FrCg = 'FR_CG',
  /** French (Switzerland) (fr-CH) */
  FrCh = 'FR_CH',
  /** French (Côte d'Ivoire) (fr-CI) */
  FrCi = 'FR_CI',
  /** French (Cameroon) (fr-CM) */
  FrCm = 'FR_CM',
  /** French (Djibouti) (fr-DJ) */
  FrDj = 'FR_DJ',
  /** French (France) (fr-FR) */
  FrFr = 'FR_FR',
  /** French (Gabon) (fr-GA) */
  FrGa = 'FR_GA',
  /** French (French Guiana) (fr-GF) */
  FrGf = 'FR_GF',
  /** French (Guinea) (fr-GN) */
  FrGn = 'FR_GN',
  /** French (Guadeloupe) (fr-GP) */
  FrGp = 'FR_GP',
  /** French (Equatorial Guinea) (fr-GQ) */
  FrGq = 'FR_GQ',
  /** French (Comoros) (fr-KM) */
  FrKm = 'FR_KM',
  /** French (Luxembourg) (fr-LU) */
  FrLu = 'FR_LU',
  /** French (Monaco) (fr-MC) */
  FrMc = 'FR_MC',
  /** French (Saint Martin) (fr-MF) */
  FrMf = 'FR_MF',
  /** French (Madagascar) (fr-MG) */
  FrMg = 'FR_MG',
  /** French (Mali) (fr-ML) */
  FrMl = 'FR_ML',
  /** French (Martinique) (fr-MQ) */
  FrMq = 'FR_MQ',
  /** French (Mauritius) (fr-MU) */
  FrMu = 'FR_MU',
  /** French (Niger) (fr-NE) */
  FrNe = 'FR_NE',
  /** French (Réunion) (fr-RE) */
  FrRe = 'FR_RE',
  /** French (Rwanda) (fr-RW) */
  FrRw = 'FR_RW',
  /** French (Senegal) (fr-SN) */
  FrSn = 'FR_SN',
  /** French (Chad) (fr-TD) */
  FrTd = 'FR_TD',
  /** French (Togo) (fr-TG) */
  FrTg = 'FR_TG',
  /** French (Mayotte) (fr-YT) */
  FrYt = 'FR_YT',
  /** Irish (ga) */
  Ga = 'GA',
  /** Irish (Ireland) (ga-IE) */
  GaIe = 'GA_IE',
  /** Scottish Gaelic (gd) */
  Gd = 'GD',
  /** Scottish Gaelic (United Kingdom) */
  GdGb = 'GD_GB',
  /** Galician (gl) */
  Gl = 'GL',
  /** Galician (Spain) (gl-ES) */
  GlEs = 'GL_ES',
  /** Swiss German (gsw) */
  Gsw = 'GSW',
  /** Swiss German (Switzerland) (gsw-CH) */
  GswCh = 'GSW_CH',
  /** Gujarati (gu) */
  Gu = 'GU',
  /** Gusii (guz) */
  Guz = 'GUZ',
  /** Gusii (Kenya) (guz-KE) */
  GuzKe = 'GUZ_KE',
  /** Gujarati (India) (gu-IN) */
  GuIn = 'GU_IN',
  /** Manx (gv) */
  Gv = 'GV',
  /** Manx (United Kingdom) (gv-GB) */
  GvGb = 'GV_GB',
  /** Hausa (ha) */
  Ha = 'HA',
  /** Hawaiian (haw) */
  Haw = 'HAW',
  /** Hawaiian (United States) (haw-US) */
  HawUs = 'HAW_US',
  /** Hausa (Latin) (ha-Latn) */
  HaLatn = 'HA_LATN',
  /** Hausa (Latin, Ghana) (ha-Latn-GH) */
  HaLatnGh = 'HA_LATN_GH',
  /** Hausa (Latin, Niger) (ha-Latn-NE) */
  HaLatnNe = 'HA_LATN_NE',
  /** Hausa (Latin, Nigeria) (ha-Latn-NG) */
  HaLatnNg = 'HA_LATN_NG',
  /** Hebrew (he) */
  He = 'HE',
  /** Hebrew (Israel) (he-IL) */
  HeIl = 'HE_IL',
  /** Hindi (hi) */
  Hi = 'HI',
  /** Hindi (India) (hi-IN) */
  HiIn = 'HI_IN',
  /** Croatian (hr) */
  Hr = 'HR',
  /** Croatian (Croatia) (hr-HR) */
  HrHr = 'HR_HR',
  /** Hungarian (hu) */
  Hu = 'HU',
  /** Hungarian (Hungary) (hu-HU) */
  HuHu = 'HU_HU',
  /** Armenian (hy) */
  Hy = 'HY',
  /** Armenian (Armenia) (hy-AM) */
  HyAm = 'HY_AM',
  /** Indonesian (id) */
  Id = 'ID',
  /** Indonesian (Indonesia) (id-ID) */
  IdId = 'ID_ID',
  /** Igbo (ig) */
  Ig = 'IG',
  /** Igbo (Nigeria) (ig-NG) */
  IgNg = 'IG_NG',
  /** Sichuan Yi (ii) */
  Ii = 'II',
  /** Sichuan Yi (China) (ii-CN) */
  IiCn = 'II_CN',
  /** Icelandic (is) */
  Is = 'IS',
  /** Icelandic (Iceland) (is-IS) */
  IsIs = 'IS_IS',
  /** Italian (it) */
  It = 'IT',
  /** Italian (Switzerland) (it-CH) */
  ItCh = 'IT_CH',
  /** Italian (Italy) (it-IT) */
  ItIt = 'IT_IT',
  /** Japanese (ja) */
  Ja = 'JA',
  /** Japanese (Japan) (ja-JP) */
  JaJp = 'JA_JP',
  /** Machame (jmc) */
  Jmc = 'JMC',
  /** Machame (Tanzania) (jmc-TZ) */
  JmcTz = 'JMC_TZ',
  /** Georgian (ka) */
  Ka = 'KA',
  /** Kara-Kalpak (kaa) */
  Kaa = 'KAA',
  /** Kabyle (kab) */
  Kab = 'KAB',
  /** Kabyle (Algeria) (kab-DZ) */
  KabDz = 'KAB_DZ',
  /** Kamba (kam) */
  Kam = 'KAM',
  /** Kamba (Kenya) (kam-KE) */
  KamKe = 'KAM_KE',
  /** Georgian (Georgia) (ka-GE) */
  KaGe = 'KA_GE',
  /** Makonde (kde) */
  Kde = 'KDE',
  /** Makonde (Tanzania) (kde-TZ) */
  KdeTz = 'KDE_TZ',
  /** Kabuverdianu (kea) */
  Kea = 'KEA',
  /** Kabuverdianu (Cape Verde) (kea-CV) */
  KeaCv = 'KEA_CV',
  /** Koyra Chiini (khq) */
  Khq = 'KHQ',
  /** Koyra Chiini (Mali) (khq-ML) */
  KhqMl = 'KHQ_ML',
  /** Kikuyu (ki) */
  Ki = 'KI',
  /** Kikuyu (Kenya) (ki-KE) */
  KiKe = 'KI_KE',
  /** Kazakh (kk) */
  Kk = 'KK',
  /** Kazakh (Cyrillic) (kk-Cyrl) */
  KkCyrl = 'KK_CYRL',
  /** Kazakh (Cyrillic, Kazakhstan) (kk-Cyrl-KZ) */
  KkCyrlKz = 'KK_CYRL_KZ',
  /** Kalaallisut (kl) */
  Kl = 'KL',
  /** Kalenjin (kln) */
  Kln = 'KLN',
  /** Kalenjin (Kenya) (kln-KE) */
  KlnKe = 'KLN_KE',
  /** Kalaallisut (Greenland) (kl-GL) */
  KlGl = 'KL_GL',
  /** Khmer (km) */
  Km = 'KM',
  /** Northern Kurdish (kmr) */
  Kmr = 'KMR',
  /** Khmer (Cambodia) (km-KH) */
  KmKh = 'KM_KH',
  /** Kannada (kn) */
  Kn = 'KN',
  /** Kannada (India) (kn-IN) */
  KnIn = 'KN_IN',
  /** Korean (ko) */
  Ko = 'KO',
  /** Konkani (kok) */
  Kok = 'KOK',
  /** Konkani (India) (kok-IN) */
  KokIn = 'KOK_IN',
  /** Korean (South Korea) (ko-KR) */
  KoKr = 'KO_KR',
  /** Shambala (ksb) */
  Ksb = 'KSB',
  /** Shambala (Tanzania) (ksb-TZ) */
  KsbTz = 'KSB_TZ',
  /** Bafia (ksf) */
  Ksf = 'KSF',
  /** Bafia (Cameroon) (ksf-CM) */
  KsfCm = 'KSF_CM',
  /** Cornish (kw) */
  Kw = 'KW',
  /** Cornish (United Kingdom) (kw-GB) */
  KwGb = 'KW_GB',
  /** Kyrgyz (ky) */
  Ky = 'KY',
  /** Langi (lag) */
  Lag = 'LAG',
  /** Langi (Tanzania) (lag-TZ) */
  LagTz = 'LAG_TZ',
  /** Laotian (Laos) (lao) */
  Lao = 'LAO',
  /** Ganda (lg) */
  Lg = 'LG',
  /** Ganda (Uganda) (lg-UG) */
  LgUg = 'LG_UG',
  /** Liberian English */
  Lir = 'LIR',
  /** Lingala (ln) */
  Ln = 'LN',
  /** Lingala (Congo - Kinshasa) (ln-CD) */
  LnCd = 'LN_CD',
  /** Lingala (Congo - Brazzaville) (ln-CG) */
  LnCg = 'LN_CG',
  /** Lithuanian (lt) */
  Lt = 'LT',
  /** Lithuanian (Lithuania) (lt-LT) */
  LtLt = 'LT_LT',
  /** Luba-Katanga (lu) */
  Lu = 'LU',
  /** Luo (luo) */
  Luo = 'LUO',
  /** Luo (Kenya) (luo-KE) */
  LuoKe = 'LUO_KE',
  /** Luyia (luy) */
  Luy = 'LUY',
  /** Luyia (Kenya) (luy-KE) */
  LuyKe = 'LUY_KE',
  /** Luba-Katanga (Congo - Kinshasa) (lu-CD) */
  LuCd = 'LU_CD',
  /** Latvian (lv) */
  Lv = 'LV',
  /** Latvian (Latvia) (lv-LV) */
  LvLv = 'LV_LV',
  /** Masai (mas) */
  Mas = 'MAS',
  /** Masai (Kenya) (mas-KE) */
  MasKe = 'MAS_KE',
  /** Masai (Tanzania) (mas-TZ) */
  MasTz = 'MAS_TZ',
  /** Meru (mer) */
  Mer = 'MER',
  /** Meru (Kenya) (mer-KE) */
  MerKe = 'MER_KE',
  /** Morisyen (mfe) */
  Mfe = 'MFE',
  /** Morisyen (Mauritius) (mfe-MU) */
  MfeMu = 'MFE_MU',
  /** Malagasy (mg) */
  Mg = 'MG',
  /** Makhuwa-Meetto (mgh) */
  Mgh = 'MGH',
  /** Makhuwa-Meetto (Mozambique) (mgh-MZ) */
  MghMz = 'MGH_MZ',
  /** Malagasy (Madagascar) (mg-MG) */
  MgMg = 'MG_MG',
  /** Te Reo Māori (mi) */
  Mi = 'MI',
  /** Macedonian (mk) */
  Mk = 'MK',
  /** Macedonian (Macedonia) (mk-MK) */
  MkMk = 'MK_MK',
  /** Malayalam (ml) */
  Ml = 'ML',
  /** Malayalam (India) (ml-IN) */
  MlIn = 'ML_IN',
  /** Mongolian (mn) */
  Mn = 'MN',
  /** Marathi (mr) */
  Mr = 'MR',
  /** Marathi (India) (mr-IN) */
  MrIn = 'MR_IN',
  /** Malay (ms) */
  Ms = 'MS',
  /** Malay (Brunei) (ms-BN) */
  MsBn = 'MS_BN',
  /** Malay (Malaysia) (ms-MY) */
  MsMy = 'MS_MY',
  /** Maltese (mt) */
  Mt = 'MT',
  /** Maltese (Malta) (mt-MT) */
  MtMt = 'MT_MT',
  /** Mundang (mua) */
  Mua = 'MUA',
  /** Mundang (Cameroon) (mua-CM) */
  MuaCm = 'MUA_CM',
  /** Burmese (my) */
  My = 'MY',
  /** Burmese (Myanmar [Burma]) (my-MM) */
  MyMm = 'MY_MM',
  /** Nama (naq) */
  Naq = 'NAQ',
  /** Nama (Namibia) (naq-NA) */
  NaqNa = 'NAQ_NA',
  /** Norwegian Bokmål (nb) */
  Nb = 'NB',
  /** Norwegian Bokmål (Norway) (nb-NO) */
  NbNo = 'NB_NO',
  /** North Ndebele (nd) */
  Nd = 'ND',
  /** North Ndebele (Zimbabwe) (nd-ZW) */
  NdZw = 'ND_ZW',
  /** Nepali (ne) */
  Ne = 'NE',
  /** Nepali (India) (ne-IN) */
  NeIn = 'NE_IN',
  /** Nepali (Nepal) (ne-NP) */
  NeNp = 'NE_NP',
  /** Dutch (nl) */
  Nl = 'NL',
  /** Dutch (Aruba) (nl-AW) */
  NlAw = 'NL_AW',
  /** Dutch (Belgium) (nl-BE) */
  NlBe = 'NL_BE',
  /** Dutch (Curaçao) (nl-CW) */
  NlCw = 'NL_CW',
  /** Dutch (Netherlands) (nl-NL) */
  NlNl = 'NL_NL',
  /** Dutch (Sint Maarten) (nl-SX) */
  NlSx = 'NL_SX',
  /** Kwasio (nmg) */
  Nmg = 'NMG',
  /** Kwasio (Cameroon) (nmg-CM) */
  NmgCm = 'NMG_CM',
  /** Norwegian Nynorsk (nn) */
  Nn = 'NN',
  /** Norwegian Nynorsk (Norway) (nn-NO) */
  NnNo = 'NN_NO',
  /** Nuer (nus) */
  Nus = 'NUS',
  /** Nuer (Sudan) (nus-SD) */
  NusSd = 'NUS_SD',
  /** Nyankole (nyn) */
  Nyn = 'NYN',
  /** Nyankole (Uganda) (nyn-UG) */
  NynUg = 'NYN_UG',
  /** Oromo (om) */
  Om = 'OM',
  /** Oromo (Ethiopia) (om-ET) */
  OmEt = 'OM_ET',
  /** Oromo (Kenya) (om-KE) */
  OmKe = 'OM_KE',
  /** Oriya (or) */
  Or = 'OR',
  /** Oriya (India) (or-IN) */
  OrIn = 'OR_IN',
  /** Punjabi (pa) */
  Pa = 'PA',
  /** Punjabi (Arabic) (pa-Arab) */
  PaArab = 'PA_ARAB',
  /** Punjabi (Arabic, Pakistan) (pa-Arab-PK) */
  PaArabPk = 'PA_ARAB_PK',
  /** Punjabi (Gurmukhi) (pa-Guru) */
  PaGuru = 'PA_GURU',
  /** Punjabi (Gurmukhi, India) (pa-Guru-IN) */
  PaGuruIn = 'PA_GURU_IN',
  /** Polish (pl) */
  Pl = 'PL',
  /** Polish (Poland) (pl-PL) */
  PlPl = 'PL_PL',
  /** Pashto (ps) */
  Ps = 'PS',
  /** Pashto (Afghanistan) (ps-AF) */
  PsAf = 'PS_AF',
  /** Portuguese (pt) */
  Pt = 'PT',
  /** Portuguese (Angola) (pt-AO) */
  PtAo = 'PT_AO',
  /** Portuguese (Brazil) (pt-BR) */
  PtBr = 'PT_BR',
  /** Portuguese (Guinea-Bissau) (pt-GW) */
  PtGw = 'PT_GW',
  /** Portuguese (Mozambique) (pt-MZ) */
  PtMz = 'PT_MZ',
  /** Portuguese (Portugal) (pt-PT) */
  PtPt = 'PT_PT',
  /** Portuguese (São Tomé and Príncipe) (pt-ST) */
  PtSt = 'PT_ST',
  /** Romansh (rm) */
  Rm = 'RM',
  /** Romansh (Switzerland) (rm-CH) */
  RmCh = 'RM_CH',
  /** Rundi (rn) */
  Rn = 'RN',
  /** Rundi (Burundi) (rn-BI) */
  RnBi = 'RN_BI',
  /** Romanian (ro) */
  Ro = 'RO',
  /** Rombo (rof) */
  Rof = 'ROF',
  /** Rombo (Tanzania) (rof-TZ) */
  RofTz = 'ROF_TZ',
  /** Romanian (Moldova) (ro-MD) */
  RoMd = 'RO_MD',
  /** Romanian (Romania) (ro-RO) */
  RoRo = 'RO_RO',
  /** Russian (ru) */
  Ru = 'RU',
  /** Russian (Moldova) (ru-MD) */
  RuMd = 'RU_MD',
  /** Russian (Russia) (ru-RU) */
  RuRu = 'RU_RU',
  /** Russian (Ukraine) (ru-UA) */
  RuUa = 'RU_UA',
  /** Kinyarwanda (rw) */
  Rw = 'RW',
  /** Rwa (rwk) */
  Rwk = 'RWK',
  /** Rwa (Tanzania) (rwk-TZ) */
  RwkTz = 'RWK_TZ',
  /** Kinyarwanda (Rwanda) (rw-RW) */
  RwRw = 'RW_RW',
  /** Sanskrit (sa) */
  Sa = 'SA',
  /** Samburu (saq) */
  Saq = 'SAQ',
  /** Samburu (Kenya) (saq-KE) */
  SaqKe = 'SAQ_KE',
  /** Sangu (sbp) */
  Sbp = 'SBP',
  /** Sangu (Tanzania) (sbp-TZ) */
  SbpTz = 'SBP_TZ',
  /** Southern Kurdish (sdh) */
  Sdh = 'SDH',
  /** Northern Sami */
  Se = 'SE',
  /** Sena (seh) */
  Seh = 'SEH',
  /** Sena (Mozambique) (seh-MZ) */
  SehMz = 'SEH_MZ',
  /** Koyraboro Senni (ses) */
  Ses = 'SES',
  /** Koyraboro Senni (Mali) (ses-ML) */
  SesMl = 'SES_ML',
  /** Northern Sami (Finland) */
  SeFi = 'SE_FI',
  /** Northern Sami (Norway) */
  SeNo = 'SE_NO',
  /** Northern Sami (Sweden) */
  SeSe = 'SE_SE',
  /** Sango (sg) */
  Sg = 'SG',
  /** Sango (Central African Republic) (sg-CF) */
  SgCf = 'SG_CF',
  /** Tachelhit (shi) */
  Shi = 'SHI',
  /** Tachelhit (Latin) (shi-Latn) */
  ShiLatn = 'SHI_LATN',
  /** Tachelhit (Latin, Morocco) (shi-Latn-MA) */
  ShiLatnMa = 'SHI_LATN_MA',
  /** Tachelhit (Tifinagh) (shi-Tfng) */
  ShiTfng = 'SHI_TFNG',
  /** Tachelhit (Tifinagh, Morocco) (shi-Tfng-MA) */
  ShiTfngMa = 'SHI_TFNG_MA',
  /** Sinhala (si) */
  Si = 'SI',
  /** Sinhala (Sri Lanka) (si-LK) */
  SiLk = 'SI_LK',
  /** Slovak (sk) */
  Sk = 'SK',
  /** Slovak (Slovakia) (sk-SK) */
  SkSk = 'SK_SK',
  /** Slovenian (sl) */
  Sl = 'SL',
  /** Slovenian (Slovenia) (sl-SI) */
  SlSi = 'SL_SI',
  /** Inari Sami */
  Smn = 'SMN',
  /** Inari Sami (Finland) */
  SmnFi = 'SMN_FI',
  /** Shona (sn) */
  Sn = 'SN',
  /** Shona (Zimbabwe) (sn-ZW) */
  SnZw = 'SN_ZW',
  /** Somali (so) */
  So = 'SO',
  /** Somali (Djibouti) (so-DJ) */
  SoDj = 'SO_DJ',
  /** Somali (Ethiopia) (so-ET) */
  SoEt = 'SO_ET',
  /** Somali (Kenya) (so-KE) */
  SoKe = 'SO_KE',
  /** Somali (Somalia) (so-SO) */
  SoSo = 'SO_SO',
  /** Albanian (sq) */
  Sq = 'SQ',
  /** Albanian (Albania) (sq-AL) */
  SqAl = 'SQ_AL',
  /** Serbian (sr) */
  Sr = 'SR',
  /** Serbian (Cyrillic) (sr-Cyrl) */
  SrCyrl = 'SR_CYRL',
  /** Serbian (Cyrillic, Bosnia and Herzegovina)(sr-Cyrl-BA)  */
  SrCyrlBa = 'SR_CYRL_BA',
  /** Serbian (Cyrillic, Montenegro) (sr-Cyrl-ME) */
  SrCyrlMe = 'SR_CYRL_ME',
  /** Serbian (Cyrillic, Serbia) (sr-Cyrl-RS) */
  SrCyrlRs = 'SR_CYRL_RS',
  /** Serbian (Latin) (sr-Latn) */
  SrLatn = 'SR_LATN',
  /** Serbian (Latin, Bosnia and Herzegovina) (sr-Latn-BA)  */
  SrLatnBa = 'SR_LATN_BA',
  /** Serbian (Latin, Montenegro) (sr-Latn-ME) */
  SrLatnMe = 'SR_LATN_ME',
  /** Serbian (Latin, Serbia) (sr-Latn-RS) */
  SrLatnRs = 'SR_LATN_RS',
  /** Swedish (sv) */
  Sv = 'SV',
  /** Vincentian Creole English */
  Svc = 'SVC',
  /** Swedish (Finland) (sv-FI) */
  SvFi = 'SV_FI',
  /** Swedish (Sweden) (sv-SE) */
  SvSe = 'SV_SE',
  /** Swahili (sw) */
  Sw = 'SW',
  /** Congo Swahili (swc) */
  Swc = 'SWC',
  /** Congo Swahili (Congo - Kinshasa) (swc-CD) */
  SwcCd = 'SWC_CD',
  /** Swahili (Kenya) (sw-KE) */
  SwKe = 'SW_KE',
  /** Swahili (Tanzania) (sw-TZ) */
  SwTz = 'SW_TZ',
  /** Tamil (ta) */
  Ta = 'TA',
  /** Tamil (India) (ta-IN) */
  TaIn = 'TA_IN',
  /** Tamil (Sri Lanka) (ta-LK) */
  TaLk = 'TA_LK',
  /** Turks And Caicos Creole English */
  Tch = 'TCH',
  /** Telugu (te) */
  Te = 'TE',
  /** Teso (teo) */
  Teo = 'TEO',
  /** Teso (Kenya) (teo-KE) */
  TeoKe = 'TEO_KE',
  /** Teso (Uganda) (teo-UG) */
  TeoUg = 'TEO_UG',
  /** Telugu (India) (te-IN) */
  TeIn = 'TE_IN',
  /** Tajik (tg) */
  Tg = 'TG',
  /** Thai (th) */
  Th = 'TH',
  /** Thai (Thailand) (th-TH) */
  ThTh = 'TH_TH',
  /** Tigrinya (ti) */
  Ti = 'TI',
  /** Tigrinya (Eritrea) (ti-ER) */
  TiEr = 'TI_ER',
  /** Tigrinya (Ethiopia) (ti-ET) */
  TiEt = 'TI_ET',
  /** Turkmen (tk) */
  Tk = 'TK',
  /** Tongan (to) */
  To = 'TO',
  /** Tongan (Tonga) (to-TO) */
  ToTo = 'TO_TO',
  /** Turkish (tr) */
  Tr = 'TR',
  /** Turkish (Turkey) (tr-TR) */
  TrTr = 'TR_TR',
  /** Tasawaq (twq) */
  Twq = 'TWQ',
  /** Tasawaq (Niger) (twq-NE) */
  TwqNe = 'TWQ_NE',
  /** Central Morocco Tamazight (tzm) */
  Tzm = 'TZM',
  /** Central Morocco Tamazight (Latin) (tzm-Latn) */
  TzmLatn = 'TZM_LATN',
  /** Central Morocco Tamazight (Latin, Morocco) (tzm-Latn-MA)  */
  TzmLatnMa = 'TZM_LATN_MA',
  /** Uyghur */
  Ug = 'UG',
  /** Uyghur (China) */
  UgCn = 'UG_CN',
  /** Ukrainian (uk) */
  Uk = 'UK',
  /** Ukrainian (Ukraine) (uk-UA) */
  UkUa = 'UK_UA',
  /** Urdu (ur) */
  Ur = 'UR',
  /** Urdu (India) (ur-IN) */
  UrIn = 'UR_IN',
  /** Urdu (Pakistan) (ur-PK) */
  UrPk = 'UR_PK',
  /** Uzbek (uz) */
  Uz = 'UZ',
  /** Uzbek (Arabic) (uz-Arab) */
  UzArab = 'UZ_ARAB',
  /** Uzbek (Arabic, Afghanistan) (uz-Arab-AF) */
  UzArabAf = 'UZ_ARAB_AF',
  /** Uzbek (Cyrillic) (uz-Cyrl) */
  UzCyrl = 'UZ_CYRL',
  /** Uzbek (Cyrillic, Uzbekistan) (uz-Cyrl-UZ) */
  UzCyrlUz = 'UZ_CYRL_UZ',
  /** Uzbek (Latin) (uz-Latn) */
  UzLatn = 'UZ_LATN',
  /** Uzbek (Latin, Uzbekistan) (uz-Latn-UZ) */
  UzLatnUz = 'UZ_LATN_UZ',
  /** Vai (vai) */
  Vai = 'VAI',
  /** Vai (Latin) (vai-Latn) */
  VaiLatn = 'VAI_LATN',
  /** Vai (Latin, Liberia) (vai-Latn-LR) */
  VaiLatnLr = 'VAI_LATN_LR',
  /** Vai (Vai) (vai-Vaii) */
  VaiVaii = 'VAI_VAII',
  /** Vai (Vai, Liberia) (vai-Vaii-LR) */
  VaiVaiiLr = 'VAI_VAII_LR',
  /** Valencian (val) */
  Val = 'VAL',
  /** Valencian (Spain) (val-ES) */
  ValEs = 'VAL_ES',
  /** Venda (ve) */
  Ve = 'VE',
  /** Venda (South Africa) (ve-ZA) */
  VeZa = 'VE_ZA',
  /** Vietnamese (vi) */
  Vi = 'VI',
  /** Virgin Islands Creole English */
  Vic = 'VIC',
  /** Vietnamese (Vietnam) (vi-VN) */
  ViVn = 'VI_VN',
  /** Vunjo (vun) */
  Vun = 'VUN',
  /** Vunjo (Tanzania) (vun-TZ) */
  VunTz = 'VUN_TZ',
  /** Wolof (wo) */
  Wo = 'WO',
  /** Xhosa (xh) */
  Xh = 'XH',
  /** Soga (xog) */
  Xog = 'XOG',
  /** Soga (Uganda) (xog-UG) */
  XogUg = 'XOG_UG',
  /** Yangben (yav) */
  Yav = 'YAV',
  /** Yangben (Cameroon) (yav-CM) */
  YavCm = 'YAV_CM',
  /** Yoruba (yo) */
  Yo = 'YO',
  /** Yoruba (Nigeria) (yo-NG) */
  YoNg = 'YO_NG',
  /** Chinese (zh) */
  Zh = 'ZH',
  /** Chinese (Simplified, China) (zh-CN) */
  ZhCn = 'ZH_CN',
  /** Chinese (Simplified) (zh-Hans) */
  ZhHans = 'ZH_HANS',
  /** Chinese (Simplified, China) (zh-Hans-CN) */
  ZhHansCn = 'ZH_HANS_CN',
  /** Chinese (Simplified, Hong Kong SAR China) (zh-Hans-HK) */
  ZhHansHk = 'ZH_HANS_HK',
  /** Chinese (Simplified, Macau SAR China) (zh-Hans-MO)  */
  ZhHansMo = 'ZH_HANS_MO',
  /** Chinese (Simplified, Singapore) (zh-Hans-SG) */
  ZhHansSg = 'ZH_HANS_SG',
  /** Chinese (Traditional) (zh-Hant) */
  ZhHant = 'ZH_HANT',
  /** Chinese (Traditional, Hong Kong SAR China) (zh-Hant-HK)  */
  ZhHantHk = 'ZH_HANT_HK',
  /** Chinese (Traditional, Macau SAR China) (zh-Hant-MO)  */
  ZhHantMo = 'ZH_HANT_MO',
  /** Chinese (Traditional, Taiwan) (zh-Hant-TW) */
  ZhHantTw = 'ZH_HANT_TW',
  /** Zulu (zu) */
  Zu = 'ZU',
  /** Zulu (South Africa) (zu-ZA) */
  ZuZa = 'ZU_ZA'
}

/** A location, such as a web shop or distribution platform, where a publication can be acquired or viewed. */
export type Location = {
  __typename?: 'Location';
  /** Whether this is the canonical location for this specific publication (e.g. the main platform on which the print version is sold, or the official version of record hosted on the publisher's own web server) */
  canonical: Scalars['Boolean']['output'];
  /** Checksum of the full text file as returned by the platform */
  checksum?: Maybe<Scalars['String']['output']>;
  /** Algorithm used to generate the checksum (MD5, SHA-256 or SHA-1) */
  checksumAlgorithm?: Maybe<ChecksumAlgorithm>;
  /** Date and time at which the location record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Direct link to the full text file */
  fullTextUrl?: Maybe<Scalars['String']['output']>;
  /** Public-facing URL via which the publication can be accessed */
  landingPage?: Maybe<Scalars['String']['output']>;
  /** Thoth ID of the location */
  locationId: Scalars['Uuid']['output'];
  /** Platform where the publication is hosted or can be acquired */
  locationPlatform: LocationPlatform;
  /** Get the publication linked to this location */
  publication: Publication;
  /** Thoth ID of the publication linked to this location */
  publicationId: Scalars['Uuid']['output'];
  /** Date and time at which the location record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
};

/** Field to use when sorting locations list */
export enum LocationField {
  Canonical = 'CANONICAL',
  Checksum = 'CHECKSUM',
  ChecksumAlgorithm = 'CHECKSUM_ALGORITHM',
  CreatedAt = 'CREATED_AT',
  FullTextUrl = 'FULL_TEXT_URL',
  LandingPage = 'LANDING_PAGE',
  LocationId = 'LOCATION_ID',
  LocationPlatform = 'LOCATION_PLATFORM',
  PublicationId = 'PUBLICATION_ID',
  UpdatedAt = 'UPDATED_AT'
}

/** Field and order to use when sorting locations list */
export type LocationOrderBy = {
  direction: Direction;
  field: LocationField;
};

/** Platform where a publication is hosted or can be acquired */
export enum LocationPlatform {
  /** DOAB (Directory of Open Access Books): https://doabooks.org */
  Doab = 'DOAB',
  /** EBSCO Host */
  EbscoHost = 'EBSCO_HOST',
  /** EBSCO Knowledge Base */
  EbscoKb = 'EBSCO_KB',
  /** Google Books: https://books.google.com */
  GoogleBooks = 'GOOGLE_BOOKS',
  /** Internet Archive: https://archive.org */
  InternetArchive = 'INTERNET_ARCHIVE',
  /** JISC Knowledge Base */
  JiscKb = 'JISC_KB',
  /** JSTOR: https://jstor.org */
  Jstor = 'JSTOR',
  /** OAPEN (Open Access Publishing in European Networks): https://oapen.org */
  Oapen = 'OAPEN',
  /** OCLC Knowledge Base */
  OclcKb = 'OCLC_KB',
  /** Another platform not listed above */
  Other = 'OTHER',
  /** Project MUSE: https://muse.jhu.edu */
  ProjectMuse = 'PROJECT_MUSE',
  /** ProQuest ExLibris */
  ProquestExlibris = 'PROQUEST_EXLIBRIS',
  /** ProQuest Knowledge Base */
  ProquestKb = 'PROQUEST_KB',
  /** Publisher's own website */
  PublisherWebsite = 'PUBLISHER_WEBSITE',
  /** SciELO (Scientific Electronic Library Online) Books: https://books.scielo.org */
  ScieloBooks = 'SCIELO_BOOKS',
  /** ScienceOpen: https://scienceopen.com */
  ScienceOpen = 'SCIENCE_OPEN',
  /** Publisher CDN hosted by Thoth */
  Thoth = 'THOTH',
  /** Zenodo: https://zenodo.org */
  Zenodo = 'ZENODO'
}

/** A publisher-scoped role that Thoth's identity administration manages */
export enum ManagedRole {
  CdnWrite = 'CDN_WRITE',
  PublisherAdmin = 'PUBLISHER_ADMIN',
  PublisherUser = 'PUBLISHER_USER',
  WorkLifecycle = 'WORK_LIFECYCLE'
}

/** A claim whose external effect the provider acknowledged */
export type MarkAsyncJobEffectConfirmedInput = {
  /** The claimed job */
  asyncJobId: Scalars['Uuid']['input'];
  /** The token the claim returned */
  claimToken: Scalars['Uuid']['input'];
  /** The provider's reference for the effect: free text, stripped of control characters and truncated to 512 characters. Never include credentials */
  providerRef?: InputMaybe<Scalars['String']['input']>;
};

/** Allowed markup formats for text fields that support structured content */
export enum MarkupFormat {
  /** HTML format */
  Html = 'HTML',
  /** JATS XML format */
  JatsXml = 'JATS_XML',
  /** Markdown format */
  Markdown = 'MARKDOWN',
  /** Plain text format */
  PlainText = 'PLAIN_TEXT'
}

export type Me = {
  __typename?: 'Me';
  email?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  /** Whether the principal holds the `ROR_SYNC_SERVICE` role. `SUPERUSER` does not imply it. */
  isRorSyncService: Scalars['Boolean']['output'];
  isSuperuser: Scalars['Boolean']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
  publisherContexts: Array<PublisherContext>;
  userId: Scalars['String']['output'];
};

/** The committed outcome of one metric ingestion batch */
export type MetricBatchResult = {
  __typename?: 'MetricBatchResult';
  /** Thoth ID of the committed batch */
  importBatchId: Scalars['Uuid']['output'];
  /** Whether this outcome was read back from an already committed batch rather than written by this call */
  replayed: Scalars['Boolean']['output'];
  /** The deterministic hash of the batch request that committed it */
  requestHash: Scalars['String']['output'];
  /** One result per submitted observation, in batch row order */
  rows: Array<MetricIngestionRowResult>;
};

/** The citing work's authors as the source lists them */
export type MetricCitationAuthors = {
  __typename?: 'MetricCitationAuthors';
  /** At most five author names, plain text */
  names: Array<Scalars['String']['output']>;
  /** How many authors the citing work has in all, when known */
  total?: Maybe<Scalars['Int']['output']>;
};

/** One citing work. All text is plain text from a third-party source and must be escaped on display */
export type MetricCitationLink = {
  __typename?: 'MetricCitationLink';
  citedWork: MetricCitedWork;
  citingAuthors?: Maybe<MetricCitationAuthors>;
  citingDoi?: Maybe<Scalars['String']['output']>;
  /** The source's own identifier of the citing work */
  citingExternalId: Scalars['String']['output'];
  citingPublicationDate?: Maybe<Scalars['Date']['output']>;
  citingPublicationYear?: Maybe<Scalars['Int']['output']>;
  /** The ordering date: the publication date, else 1 January of the year, else 0001-01-01 */
  citingSortDate: Scalars['Date']['output'];
  citingTitle?: Maybe<Scalars['String']['output']>;
  citingType?: Maybe<Scalars['String']['output']>;
  citingUrl?: Maybe<Scalars['String']['output']>;
  citingVenue?: Maybe<Scalars['String']['output']>;
  firstSeenAt: Scalars['Timestamp']['output'];
  linkId: Scalars['Uuid']['output'];
  source: MetricCitationSource;
};

/** Lifecycle of one claimed refresh run. */
export enum MetricCitationRefreshStatus {
  Completed = 'COMPLETED',
  CompletedWithErrors = 'COMPLETED_WITH_ERRORS',
  Failed = 'FAILED',
  Running = 'RUNNING'
}

/** The source a citation link comes from */
export type MetricCitationSource = {
  __typename?: 'MetricCitationSource';
  code: Scalars['String']['output'];
};

/** Citing works of one year */
export type MetricCitationYearCount = {
  __typename?: 'MetricCitationYearCount';
  count: Scalars['Int']['output'];
  /** The citing work's publication year; null for citing works with no known year */
  year?: Maybe<Scalars['Int']['output']>;
};

/** Citation links and their summary, read in one snapshot */
export type MetricCitations = {
  __typename?: 'MetricCitations';
  /** Active links, newest citing work first */
  links: Array<MetricCitationLink>;
  pageInfo: MetricCitationsPageInfo;
  summary: MetricCitationsSummary;
};

/** A bounded request for the citation links of selected publishers */
export type MetricCitationsInput = {
  /** The `endCursor` of the previous page. Valid only with the same publishers and filters */
  after?: InputMaybe<Scalars['String']['input']>;
  /** Only citing works dated on or after this day. A citing work known only by its year is dated 1 January of that year */
  citingFrom?: InputMaybe<Scalars['Date']['input']>;
  /** Only citing works dated on or before this day. A citing work known only by its year is dated 1 January of that year */
  citingTo?: InputMaybe<Scalars['Date']['input']>;
  /** Page size, 1 to 100. Defaults to 50 */
  first?: InputMaybe<Scalars['Int']['input']>;
  /** The publishers to read, one to 25. Every one must exist and be entitled to the Metrics dashboard, else the whole request is refused */
  publisherIds: Array<Scalars['Uuid']['input']>;
  /** Limit the read to these source codes, at most 10. Counts are never summed across sources, so when more than one source holds data exactly one code is required */
  sourceCodes?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Limit the read to these works, at most 100. Each must belong to a selected publisher; an unknown work and another publisher's work are refused alike */
  workIds?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};

/** Where the next page starts */
export type MetricCitationsPageInfo = {
  __typename?: 'MetricCitationsPageInfo';
  /** Pass as `after` for the next page; null when there is none */
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

/** Counts over every selected work and filter, not only the returned page. Counts are never summed across sources */
export type MetricCitationsSummary = {
  __typename?: 'MetricCitationsSummary';
  /** Active links per citing publication year, oldest first */
  byCitingYear: Array<MetricCitationYearCount>;
  /** Works in scope with at least one active citation link */
  citedWorkCount: Scalars['Int']['output'];
  /** The oldest completed refresh across matched works in scope, so the page never claims freshness it lacks; null when any matched work has no completed refresh or none is matched */
  lastRefreshedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Active citation links in scope */
  linkCount: Scalars['Int']['output'];
  /** Works the source matched by DOI on its last resolved attempt */
  matchedWorkCount: Scalars['Int']['output'];
  /** Works the source does not know by DOI, excluding unconfirmed ones. Zero citations and not found are different things */
  notFoundWorkCount: Scalars['Int']['output'];
  /** Works in scope with a DOI that no attempt has reached yet */
  notYetRefreshedWorkCount: Scalars['Int']['output'];
  /** The source's own reported citation count, summed over matched works. It can differ from the number of links Thoth lists */
  reportedCountTotal: Scalars['Int']['output'];
  /** Works whose last attempt failed, or that the source no longer finds after matching them, or whose enumeration was not confirmed: their links may be out of date */
  unconfirmedWorkCount: Scalars['Int']['output'];
};

/** The Thoth work a citation link points at */
export type MetricCitedWork = {
  __typename?: 'MetricCitedWork';
  /** The work's DOI, as Thoth stores it */
  doi?: Maybe<Scalars['String']['output']>;
  /** The work's canonical full title, when it has one */
  fullTitle?: Maybe<Scalars['String']['output']>;
  workId: Scalars['Uuid']['output'];
  workType: WorkType;
};

/** A cited work and how many active citation links point at it */
export type MetricCitedWorkCount = {
  __typename?: 'MetricCitedWorkCount';
  /** Active links to this work within the request's date range and source. The same links `metricCitations` lists for this work and range */
  citationCount: Scalars['Int']['output'];
  work: MetricCitedWork;
};

/** One page of cited works, read in one snapshot */
export type MetricCitedWorks = {
  __typename?: 'MetricCitedWorks';
  pageInfo: MetricCitationsPageInfo;
  /** Works with at least one active link in scope, most cited first, then by work ID */
  works: Array<MetricCitedWorkCount>;
};

/** A bounded request for the cited works of selected publishers */
export type MetricCitedWorksInput = {
  /** The `endCursor` of the previous page. Valid only with the same publishers and filters */
  after?: InputMaybe<Scalars['String']['input']>;
  /** Only count citing works dated on or after this day. A citing work known only by its year is dated 1 January of that year */
  citingFrom?: InputMaybe<Scalars['Date']['input']>;
  /** Only count citing works dated on or before this day. A citing work known only by its year is dated 1 January of that year */
  citingTo?: InputMaybe<Scalars['Date']['input']>;
  /** Page size, 1 to 100. Defaults to 50 */
  first?: InputMaybe<Scalars['Int']['input']>;
  /** The publishers to read, one to 25. Every one must exist and be entitled to the Metrics dashboard, else the whole request is refused */
  publisherIds: Array<Scalars['Uuid']['input']>;
  /** Limit the read to these source codes, at most 10. Counts are never summed across sources, so when more than one source holds data exactly one code is required */
  sourceCodes?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Limit the read to these works, at most 100. Each must belong to a selected publisher; an unknown work and another publisher's work are refused alike */
  workIds?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};

/** CloudFront legacy S3 routing values of a metric source account */
export type MetricCloudFrontLegacyS3Configuration = {
  __typename?: 'MetricCloudFrontLegacyS3Configuration';
  bucket: Scalars['String']['output'];
  hostname: Scalars['String']['output'];
  prefix: Scalars['String']['output'];
};

/** CloudFront legacy S3 routing values. Each must contain at least one non-whitespace character and is stored exactly as supplied; the hostname must equal the account's immutable externalKey */
export type MetricCloudFrontLegacyS3ConfigurationInput = {
  bucket: Scalars['String']['input'];
  hostname: Scalars['String']['input'];
  prefix: Scalars['String']['input'];
};

/** The known total of one country for one platform and measure over the requested range */
export type MetricCountryTotal = {
  __typename?: 'MetricCountryTotal';
  /** The uppercase ISO 3166-1 alpha-2 country code the value was reported for */
  countryCode: Scalars['String']['output'];
  measureId: Scalars['Uuid']['output'];
  platformId: Scalars['Uuid']['output'];
  /** The exact sum of the projected values reported for the country */
  value: Scalars['BigInt']['output'];
};

/** Coverage across every served platform and measure */
export type MetricCoverage = {
  __typename?: 'MetricCoverage';
  items: Array<MetricCoverageItem>;
  /** COMPLETE only when every item is COMPLETE; UNKNOWN when any item is UNKNOWN or nothing is served; otherwise PARTIAL */
  status: MetricCoverageStatus;
};

/** Coverage of one platform and measure over the served range. With startDate omitted on a server that serves monthly Metrics, each platform and measure is judged from its own first evidence, not from the served startDate */
export type MetricCoverageItem = {
  __typename?: 'MetricCoverageItem';
  /** True only when every day of the range has a current coverage assertion that includes the country dimension. With startDate omitted on a server that serves monthly Metrics, each platform and measure is judged from its own first evidence, not from the served startDate */
  countryCoverage: Scalars['Boolean']['output'];
  /** The last day of the unbroken run from the served startDate in which every day is completely covered and untouched by outstanding rollup work, or null when the first day is not. With startDate omitted on a server that serves monthly Metrics, each platform and measure is judged from its own first evidence, not from the served startDate */
  dataThrough?: Maybe<Scalars['Date']['output']>;
  /** True only when every day of the range has a current coverage assertion that includes the institution dimension. With startDate omitted on a server that serves monthly Metrics, each platform and measure is judged from its own first evidence, not from the served startDate */
  institutionCoverage: Scalars['Boolean']['output'];
  measureId: Scalars['Uuid']['output'];
  platformId: Scalars['Uuid']['output'];
  /** COMPLETE only when every day is effectively COMPLETE for every returned section; UNKNOWN when any day is UNKNOWN; otherwise PARTIAL. With startDate omitted on a server that serves monthly Metrics, each platform and measure is judged from its own first evidence, not from the served startDate */
  status: MetricCoverageStatus;
};

/** The independent verification of one source account's derived coverage runs: the runs the raw coverage and terminal import evidence imply, the runs the table holds, how many are missing, extra or mismatched between them, and how many structural violations the stored runs carry. */
export type MetricCoverageRunAccountVerification = {
  __typename?: 'MetricCoverageRunAccountVerification';
  /** How many runs the table holds for this account */
  actualRows: Scalars['Int']['output'];
  /** True exactly when missingRows, extraRows, mismatchedRows and structuralViolations are all zero */
  exact: Scalars['Boolean']['output'];
  /** How many maximally coalesced runs the raw evidence implies for this account, derived independently of the writer */
  expectedRows: Scalars['Int']['output'];
  /** Stored runs with no expected run of the same stream and run start */
  extraRows: Scalars['Int']['output'];
  /** Runs matched by stream and run start whose run end, coverage status, import status, country coverage or institution coverage differs */
  mismatchedRows: Scalars['Int']['output'];
  /** Expected runs with no stored run of the same stream and run start */
  missingRows: Scalars['Int']['output'];
  /** The verified source account */
  sourceAccountId: Scalars['Uuid']['output'];
  /** The additive count of structural violations over the stored runs: an invalid interval, a stream identity that no longer resolves to its canonical account, platform, publisher or measure, an overlap between adjacent runs of one stream, and two adjacent runs of one stream that should have been coalesced. Current account enablement, platform or expected publisher is never a structural violation */
  structuralViolations: Scalars['Int']['output'];
};

/** The receipt of one coverage-run rebuild request: whether the account's runs were replaced, and the exact independent verification the transaction committed with. */
export type MetricCoverageRunRebuildResult = {
  __typename?: 'MetricCoverageRunRebuildResult';
  /** False when the account's runs were already exact and nothing was written; true when they were replaced from raw evidence and independently verified exact in the same committed transaction */
  rebuilt: Scalars['Boolean']['output'];
  /** The rebuilt source account */
  sourceAccountId: Scalars['Uuid']['output'];
  /** The exact independent verification the transaction committed with */
  verification: MetricCoverageRunAccountVerification;
};

/** One page of the strictly ascending full-domain coverage-run verification, taken in one read-only repeatable-read snapshot together with the complete source-account domain's count and fingerprint. */
export type MetricCoverageRunVerificationPage = {
  __typename?: 'MetricCoverageRunVerificationPage';
  /** The verified accounts of this page, in exact ascending source account ID order */
  accounts: Array<MetricCoverageRunAccountVerification>;
  /** How many source accounts the complete domain holds in this page's snapshot; identical on every page of one coherent traversal */
  domainAccountCount: Scalars['Int']['output'];
  /** Lowercase hexadecimal SHA-256 of the complete source-account domain in this page's snapshot: the line thoth-metric-coverage-run-domain/1, then every source account ID as canonical lowercase hyphenated text in ascending order, each line ending in one LF; identical on every page of one coherent traversal */
  domainFingerprint: Scalars['String']['output'];
  /** The last returned source account ID when at least one further account follows it, to be passed as afterSourceAccountId for the next page; null when this page exhausts the domain or is empty */
  nextAfterSourceAccountId?: Maybe<Scalars['Uuid']['output']>;
};

/** Whether coverage of a Metrics period is complete, partial or unknown */
export enum MetricCoverageStatus {
  /** The period is fully covered */
  Complete = 'COMPLETE',
  /** The period is only partially covered, so an absent value is not a zero */
  Partial = 'PARTIAL',
  /** Whether the period is covered is not known, so an absent value is not a zero */
  Unknown = 'UNKNOWN'
}

/** Coverage-aware Metrics totals, timeline, countries and institutions for one bounded request, read from one consistent database snapshot */
export type MetricDashboard = {
  __typename?: 'MetricDashboard';
  /** The timestamp of the database transaction the response was read in */
  asOf: Scalars['Timestamp']['output'];
  /** Known per-country totals over the range, ordered by platform ID, measure ID and country code. Empty when includeCountries is false. A country without a row is not a zero; coverage says how far absence can be relied on */
  countries: Array<MetricCountryTotal>;
  /** How completely the served values of every returned section are covered */
  coverage: MetricCoverage;
  /** The earliest per-item dataThrough date, or null unless every served item has one */
  dataThrough?: Maybe<Scalars['Date']['output']>;
  /** The day after the last day served, exclusive: the requested endDate */
  endDate: Scalars['Date']['output'];
  /** Known per-institution totals over the range, ordered by platform ID, measure ID and institution ID, at most 100000. Empty when includeInstitutions is false. An institution without a row is not a zero; coverage says how far absence can be relied on */
  institutions: Array<MetricInstitutionTotal>;
  /** True exactly when at least one warning applies */
  isPartial: Scalars['Boolean']['output'];
  /** When the applied work-day frontier the response was read against was established */
  rollupWatermark: Scalars['Timestamp']['output'];
  /** The first day served. When startDate was omitted, the day of the earliest Metrics evidence for this scope, or the first day of the month containing the day before endDate when there is none */
  startDate: Scalars['Date']['output'];
  /** Every bucket of every served platform and measure */
  timeline: Array<MetricTimeBucket>;
  /** The timeline grain actually served: DAY, MONTH, QUARTER or YEAR, never AUTO */
  timelineGrain: MetricTimelineGrain;
  /** One total per served platform and measure, never combining different platforms or measures */
  totals: Array<MetricTotal>;
  /** At most one warning per code, in the order UNKNOWN_COVERAGE, PARTIAL_COVERAGE, UNRESOLVED_IDENTIFIERS, ROLLUP_LAG */
  warnings: Array<MetricWarning>;
};

/** A bounded, coverage-aware Metrics dashboard request */
export type MetricDashboardInput = {
  /** Calendar day after the range, exclusive. It must be later than startDate. A DAY timeline may cover at most 366 days; MONTH, QUARTER and YEAR timelines have no maximum range. When startDate is omitted or the range is longer than 366 days, startDate must be on or after 2000-01-01, endDate must be later than 2000-01-01 and endDate may be at most 366 days after the current UTC date */
  endDate: Scalars['Date']['input'];
  /** Whether to return per-country totals. When false no country rows are returned, and country coverage and country breakdown ambiguity affect the response only where the totals and timeline themselves depend on them */
  includeCountries?: InputMaybe<Scalars['Boolean']['input']>;
  /** Whether to return per-institution totals. When false no institution rows are returned, and institution coverage and institution breakdown ambiguity affect the response only where the totals and timeline themselves depend on them */
  includeInstitutions?: InputMaybe<Scalars['Boolean']['input']>;
  /** Thoth IDs of the measures to serve, from at most 20 unique IDs. Omitted or empty means every measure represented for the selected works and range. Every served measure must be additive across time and works */
  measures?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  /** Thoth IDs of the platforms to serve, from at most 20 unique IDs. Omitted or empty means every platform represented for the selected works and range */
  platforms?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  /** Which publishers and works to describe */
  selector: MetricSelectorInput;
  /** First calendar day of the range, inclusive. Omitted or null means all time: the range then starts on the day of the earliest Metrics evidence for the selected works, platforms and measures before endDate, which must not be before 2000-01-01, or on the first day of the month containing the day before endDate when there is none. An omitted startDate cannot be combined with a DAY timeline */
  startDate?: InputMaybe<Scalars['Date']['input']>;
  /** The size of each timeline bucket */
  timelineGrain?: InputMaybe<MetricTimelineGrain>;
};

/** The rollup frontier: it changes when the rollup frontier moves. It does not cover every input of a dashboard read */
export type MetricDataVersion = {
  __typename?: 'MetricDataVersion';
  /** When the applied work-day frontier was established */
  rollupWatermark: Scalars['Timestamp']['output'];
  /** An opaque string that is equal for two reads when the rollup frontier is the same. Compare it for equality only */
  version: Scalars['String']['output'];
};

/** Aggregate-only result of one bounded unresolved-DOI reconciliation sweep */
export type MetricIdentifierQuarantineReconciliationBatch = {
  __typename?: 'MetricIdentifierQuarantineReconciliationBatch';
  /** How many quarantine rows committed one reconciliation attempt */
  attempted: Scalars['Int']['output'];
  /** How many attempted rows remain retryable in a blocked state */
  blocked: Scalars['Int']['output'];
  /** How many attempted rows remain pending because the DOI is unresolved */
  pending: Scalars['Int']['output'];
  /** How many attempted rows reached a terminal resolved state */
  resolved: Scalars['Int']['output'];
};

/** One managed metric import */
export type MetricImport = {
  __typename?: 'MetricImport';
  /** When the import reached a terminal state, if it has */
  completedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Thoth ID of the import */
  importId: Scalars['Uuid']['output'];
  /** Exclusive end of the import period, if any */
  periodEnd?: Maybe<Scalars['Date']['output']>;
  /** First day of the import period, if any */
  periodStart?: Maybe<Scalars['Date']['output']>;
  /** Thoth ID of the publisher the import reports for, if any */
  publisherId?: Maybe<Scalars['Uuid']['output']>;
  /** Thoth ID of the import's metric source account */
  sourceAccountId: Scalars['Uuid']['output'];
  /** The import's lifecycle state */
  status: MetricImportStatus;
};

/** The lifecycle state of one metric import */
export enum MetricImportStatus {
  /** Processing finished with no row-level error */
  Completed = 'COMPLETED',
  /** Processing finished, but at least one row was rejected or conflicted */
  CompletedWithErrors = 'COMPLETED_WITH_ERRORS',
  /** Processing could not complete */
  Failed = 'FAILED',
  /** The import is being processed */
  Processing = 'PROCESSING',
  /** The import is queued for processing */
  Queued = 'QUEUED',
  /** Raw evidence has been received but no processing is scheduled yet */
  Uploaded = 'UPLOADED'
}

/** The closed vocabulary of Metrics ingestion error and reason codes */
export enum MetricIngestionErrorCode {
  /**
   * The import's source is not a `DRIVER` source. `PUBLISHER_UPLOAD`,
   * `OPERAS` and `ADMIN_IMPORT` ingestion is deferred beyond MOM-1 and fails
   * closed here.
   */
  AcquisitionTypeDeferred = 'ACQUISITION_TYPE_DEFERRED',
  /**
   * More than one work carries the DOI. Unreachable under the current
   * `lower(work.doi)` uniqueness; retained as a defensive classification.
   */
  AmbiguousDoi = 'AMBIGUOUS_DOI',
  /** More than one publication of the resolved work matches. */
  AmbiguousPublication = 'AMBIGUOUS_PUBLICATION',
  /** More than one institution carries the ROR. */
  AmbiguousRor = 'AMBIGUOUS_ROR',
  /** More than 500 observations or more than 100 coverage assertions. */
  BatchLimitExceeded = 'BATCH_LIMIT_EXCEEDED',
  /**
   * Three first-time transaction attempts each observed metadata-authority
   * drift between provisional discovery and the locked re-resolution
   * barrier (Amendment 4 C6). No batch row exists, so the same request may
   * be retried.
   */
  ConcurrentAuthorityChange = 'CONCURRENT_AUTHORITY_CHANGE',
  /**
   * Reserved for the deferred publisher-final path. Not emitted by the
   * MOM-1 DRIVER slice.
   */
  ConflictingFinalRecord = 'CONFLICTING_FINAL_RECORD',
  /** Both the observation list and the coverage list were empty. */
  EmptyBatch = 'EMPTY_BATCH',
  /**
   * The same `(import_id, batch_key)` already committed under a different
   * request hash.
   */
  IdempotencyKeyReused = 'IDEMPOTENCY_KEY_REUSED',
  /** No `metric_import` row exists for the supplied `import_id`. */
  ImportNotFound = 'IMPORT_NOT_FOUND',
  /** A first-time batch requires `metric_import.status = PROCESSING`. */
  ImportNotProcessing = 'IMPORT_NOT_PROCESSING',
  /**
   * Reserved. This code has **no reachable emission condition** in the
   * `MET-WP2-01B` DRIVER coordinator (Amendment 5 D1): the import's
   * `source_account_id` is the authoritative batch source account, a
   * differing per-observation `source_account_code` is
   * [`SourceAccountMismatch`](Self::SourceAccountMismatch), and an
   * import/account publisher disagreement is
   * [`PublisherScopeMismatch`](Self::PublisherScopeMismatch). A later
   * transport that introduces an independent batch-level source-scope
   * assertion may assign semantics to it only through separately approved
   * specification work.
   */
  ImportSourceScopeMismatch = 'IMPORT_SOURCE_SCOPE_MISMATCH',
  /**
   * A database or connection failure. The underlying detail is never
   * surfaced.
   */
  InternalDatabaseError = 'INTERNAL_DATABASE_ERROR',
  /**
   * Persisted state contradicted a persistence invariant: a replayed batch
   * whose provenance cardinality or order does not match the submitted
   * observations, an import whose referenced source account, source,
   * platform or publisher cannot be read, or a canonical record with no
   * current revision.
   */
  InternalStateInconsistency = 'INTERNAL_STATE_INCONSISTENCY',
  /** `batch_key` was blank or exceeded 256 UTF-8 bytes. */
  InvalidBatchKey = 'INVALID_BATCH_KEY',
  /**
   * `country_code` is not an exactly uppercase, officially assigned
   * ISO 3166-1 alpha-2 code.
   */
  InvalidCountry = 'INVALID_COUNTRY',
  /** A coverage assertion claims a dimension the mapping does not support. */
  InvalidCoverageDimension = 'INVALID_COVERAGE_DIMENSION',
  /** A coverage assertion's `period_end` is not after its `period_start`. */
  InvalidCoveragePeriod = 'INVALID_COVERAGE_PERIOD',
  /** `work_doi` is not a syntactically valid DOI. */
  InvalidDoi = 'INVALID_DOI',
  /** `publication_isbn` is not a syntactically valid ISBN-13. */
  InvalidIsbn = 'INVALID_ISBN',
  /** The half-open period does not satisfy the grain's period rule. */
  InvalidReportingGrainPeriod = 'INVALID_REPORTING_GRAIN_PERIOD',
  /** `institution_ror` is not a syntactically valid ROR identifier. */
  InvalidRor = 'INVALID_ROR',
  /**
   * A negative value for a measure without `allow_negative`, or a managed
   * revision whose `new - old` delta cannot be represented as `i64`.
   */
  InvalidValue = 'INVALID_VALUE',
  /** The measure is disabled. */
  MeasureDisabled = 'MEASURE_DISABLED',
  /** No `metric_measure` row carries the supplied `measure_code`. */
  MeasureNotFound = 'MEASURE_NOT_FOUND',
  /** The measure fixes a `methodology_version` and the observation's differs. */
  MethodologyMismatch = 'METHODOLOGY_MISMATCH',
  /** `methodology_version` was blank. */
  MethodologyRequired = 'METHODOLOGY_REQUIRED',
  /** The expected publisher's current package lacks `METRICS_COLLECT`. */
  MetricsCollectNotEntitled = 'METRICS_COLLECT_NOT_ENTITLED',
  /**
   * The mapping's `direct_collection` is false, so the DRIVER route may not
   * ingest it.
   */
  NotDirectCollection = 'NOT_DIRECT_COLLECTION',
  /**
   * Per-observation `REJECTED`: a distinct accepted record in the same
   * dimensional cell already covers an overlapping half-open period.
   */
  OverlappingPeriod = 'OVERLAPPING_PERIOD',
  /** The account's authoritative platform is disabled. */
  PlatformDisabled = 'PLATFORM_DISABLED',
  /** The mapping is disabled. */
  PlatformMeasureDisabled = 'PLATFORM_MEASURE_DISABLED',
  /**
   * No `metric_platform_measure` mapping exists for the account's platform
   * and the measure.
   */
  PlatformMeasureNotFound = 'PLATFORM_MEASURE_NOT_FOUND',
  /** `platform_code` is not exactly the import account's platform code. */
  PlatformMismatch = 'PLATFORM_MISMATCH',
  /**
   * The account has no expected publisher, the import has no publisher, the
   * two differ, or (per observation) the resolved work's current publisher
   * is not the expected publisher.
   */
  PublisherScopeMismatch = 'PUBLISHER_SCOPE_MISMATCH',
  /**
   * Per-observation `REJECTED` (`MET-WP11-B-CORR-H3`, #989): the existing
   * canonical record of the same v1 identity was persisted with a different
   * reporting grain. The canonical grain is immutable for its identity, so
   * the evidence is neither a duplicate, a conflict nor a revision.
   */
  ReportingGrainMismatch = 'REPORTING_GRAIN_MISMATCH',
  /** The import's source account is disabled. */
  SourceAccountDisabled = 'SOURCE_ACCOUNT_DISABLED',
  /**
   * Per-observation: `source_account_code` is not exactly the import source
   * account's stable `code`.
   */
  SourceAccountMismatch = 'SOURCE_ACCOUNT_MISMATCH',
  /**
   * The `CONFLICT` reason: same identity, different content, from a DRIVER
   * account that is not the canonical winner.
   */
  SourceConflict = 'SOURCE_CONFLICT',
  /** The import's source is disabled. */
  SourceDisabled = 'SOURCE_DISABLED',
  /** No work carries the DOI. */
  UnknownDoi = 'UNKNOWN_DOI',
  /** No publication of the resolved work matches the ISBN or type. */
  UnknownPublication = 'UNKNOWN_PUBLICATION',
  /** No institution carries the ROR. */
  UnknownRor = 'UNKNOWN_ROR',
  /** A country was supplied for a mapping without `supports_country`. */
  UnsupportedCountryDimension = 'UNSUPPORTED_COUNTRY_DIMENSION',
  /** A ROR was supplied for a mapping without `supports_institution`. */
  UnsupportedInstitutionDimension = 'UNSUPPORTED_INSTITUTION_DIMENSION',
  /**
   * An ISBN or publication type was supplied for a mapping without
   * `supports_publication`.
   */
  UnsupportedPublicationDimension = 'UNSUPPORTED_PUBLICATION_DIMENSION',
  /** The reporting grain is not in the mapping's `supported_grains`. */
  UnsupportedReportingGrain = 'UNSUPPORTED_REPORTING_GRAIN',
  /** `schema_version` was not exactly `thoth-normalized-metrics/1`. */
  UnsupportedSchemaVersion = 'UNSUPPORTED_SCHEMA_VERSION'
}

/** The durable classification of one submitted observation */
export type MetricIngestionRowResult = {
  __typename?: 'MetricIngestionRowResult';
  /** The observation's zero-based position in the batch */
  batchRowIndex: Scalars['Int']['output'];
  /** How the observation related to canonical state */
  classification: MetricRecordProvenanceClassification;
  /** The observation's canonical content hash, if formed */
  contentHash?: Maybe<Scalars['String']['output']>;
  /** The observation's canonical identity hash, if formed */
  identityHash?: Maybe<Scalars['String']['output']>;
  /** The stable reason for a CONFLICT or REJECTED observation; null otherwise */
  reasonCode?: Maybe<MetricIngestionErrorCode>;
  /** Thoth ID of the canonical record the observation relates to, if any */
  recordId?: Maybe<Scalars['Uuid']['output']>;
};

/** The known total of one institution for one platform and measure over the requested range */
export type MetricInstitutionTotal = {
  __typename?: 'MetricInstitutionTotal';
  institutionId: Scalars['Uuid']['output'];
  /** The institution's current Thoth name */
  institutionName: Scalars['String']['output'];
  measureId: Scalars['Uuid']['output'];
  platformId: Scalars['Uuid']['output'];
  /** The institution's current ROR identifier, if Thoth records one */
  ror?: Maybe<Scalars['Ror']['output']>;
  /** The exact sum of the projected values reported for the institution */
  value: Scalars['BigInt']['output'];
};

/** A quantity that can be measured. Administered through the protected superuser-only metric measure operations */
export type MetricMeasure = {
  __typename?: 'MetricMeasure';
  /** Whether the measure's values may be summed across time */
  additiveAcrossTime: Scalars['Boolean']['output'];
  /** Whether the measure's values may be summed across works */
  additiveAcrossWorks: Scalars['Boolean']['output'];
  /** Whether the measure may carry negative values */
  allowNegative: Scalars['Boolean']['output'];
  /** The semantic family of the measure */
  category: MetricMeasureCategory;
  /** Stable code identifying the measure. Matched exactly: it is never trimmed, case-folded or otherwise normalised */
  code: Scalars['String']['output'];
  /** Date and time at which the measure record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Definition of exactly what the measure counts */
  definition: Scalars['String']['output'];
  /** Human-readable name of the measure */
  displayName: Scalars['String']['output'];
  /** Whether the measure is currently enabled */
  enabled: Scalars['Boolean']['output'];
  /** Thoth ID of the metric measure */
  measureId: Scalars['Uuid']['output'];
  /** The measure's declared current baseline methodology, if any. This does not replace per-import or per-observation methodology provenance */
  methodologyVersion?: Maybe<Scalars['String']['output']>;
  /** Whether the measure may be shown publicly */
  publicVisibility: Scalars['Boolean']['output'];
  /** The unit in which the measure's values are expressed */
  unit: MetricMeasureUnit;
  /** Date and time at which the measure record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
};

/** The semantic family of a measure */
export enum MetricMeasureCategory {
  /** Sales activity, which may permit signed integer units */
  Sales = 'SALES',
  /** Observed usage activity */
  Usage = 'USAGE'
}

/** The unit in which a measure's values are expressed */
export enum MetricMeasureUnit {
  /** A dimensionless integer count */
  Count = 'COUNT'
}

/** What one recomputation of a publisher's native-month projection did */
export type MetricNativeMonthRecomputeResult = {
  __typename?: 'MetricNativeMonthRecomputeResult';
  /** How many native-month projection rows the recomputation wrote */
  rows: Scalars['Int']['output'];
  /** How many works under the publisher's imprints were recomputed */
  works: Scalars['Int']['output'];
};

/** The source manifest digests one claimed checkpoint has accepted: at most 64 periods, oldest first */
export type MetricPeriodManifestCursor = {
  __typename?: 'MetricPeriodManifestCursor';
  /** The retained periods, strictly ascending by periodStart */
  entries: Array<MetricPeriodManifestCursorEntry>;
  /** The cursor representation. Always "thoth-period-manifest-cursor/1" */
  schemaVersion: Scalars['String']['output'];
};

/** The manifest digest accepted for one period */
export type MetricPeriodManifestCursorEntry = {
  __typename?: 'MetricPeriodManifestCursorEntry';
  /** SHA-256 of the deterministic source manifest a successful import recorded for the period: 64 lowercase hexadecimal characters */
  manifestDigest: Scalars['String']['output'];
  /** First day of the period */
  periodStart: Scalars['Date']['output'];
};

/** A service on which measured activity occurred. Administered through the protected superuser-only metric platform operations */
export type MetricPlatform = {
  __typename?: 'MetricPlatform';
  /** Stable code identifying the platform. Matched exactly: it is never trimmed, case-folded or otherwise normalised */
  code: Scalars['String']['output'];
  /** Date and time at which the platform record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Human-readable name of the platform */
  displayName: Scalars['String']['output'];
  /** Whether the platform is currently enabled */
  enabled: Scalars['Boolean']['output'];
  /** Who operates and controls the platform */
  ownershipClass: MetricPlatformOwnershipClass;
  /** Thoth ID of the metric platform */
  platformId: Scalars['Uuid']['output'];
  /** Optional public-facing description of the platform */
  publicDescription?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the platform record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
};

/** Which measure a platform supports, at which reporting grains and with which dimensions. Administered through the protected superuser-only metric platform measure operations */
export type MetricPlatformMeasure = {
  __typename?: 'MetricPlatformMeasure';
  /** Whether Thoth collects the measure directly from the platform. This is configuration only: changing it starts, stops and schedules nothing */
  directCollection: Scalars['Boolean']['output'];
  /** Whether the mapping is currently enabled */
  enabled: Scalars['Boolean']['output'];
  /** Thoth ID of the mapped measure */
  measureId: Scalars['Uuid']['output'];
  /** Thoth ID of the mapped platform */
  platformId: Scalars['Uuid']['output'];
  /** Thoth ID of the platform/measure mapping */
  platformMeasureId: Scalars['Uuid']['output'];
  /** The distinct reporting grains at which the platform reports the measure, in their persisted order */
  supportedGrains: Array<MetricReportingGrain>;
  /** Whether the platform reports the measure broken down by country */
  supportsCountry: Scalars['Boolean']['output'];
  /** Whether the platform reports the measure broken down by institution */
  supportsInstitution: Scalars['Boolean']['output'];
  /** Whether the platform reports the measure broken down by publication */
  supportsPublication: Scalars['Boolean']['output'];
};

/** Who operates and controls a metric platform */
export enum MetricPlatformOwnershipClass {
  /** A third party operates the platform */
  External = 'EXTERNAL',
  /** A publisher controls the platform and reports its activity */
  PublisherControlled = 'PUBLISHER_CONTROLLED',
  /** Thoth itself operates the platform and its measurement */
  ThothManaged = 'THOTH_MANAGED'
}

/** How one normalized source row related to canonical metric state */
export enum MetricRecordProvenanceClassification {
  /** The row disagreed with canonical state without authority to revise it */
  Conflict = 'CONFLICT',
  /** The row repeated content already held for the canonical record */
  Duplicate = 'DUPLICATE',
  /** The row was refused, so it produced no canonical record */
  Rejected = 'REJECTED',
  /** The row supplied an authorized correction to the canonical record */
  Revision = 'REVISION',
  /** The row won first arrival and established the canonical record value */
  Winner = 'WINNER'
}

/** The reporting grain at which a platform reports a measure */
export enum MetricReportingGrain {
  /** One calendar day */
  Day = 'DAY',
  /** One calendar month */
  Month = 'MONTH',
  /** One calendar quarter (January to March, April to June, July to September, October to December) */
  Quarter = 'QUARTER',
  /** The source's own reporting period */
  ReportingPeriod = 'REPORTING_PERIOD'
}

/** One rollup delta granted by a claim, together with the batch claim it was granted under. */
export type MetricRollupDeltaClaim = {
  __typename?: 'MetricRollupDeltaClaim';
  /** Present this token to apply the batch. Every row of one claim carries the same token, and it is returned only here */
  claimToken: Scalars['Uuid']['output'];
  /** Thoth ID of the claimed rollup delta */
  deltaId: Scalars['Uuid']['output'];
  /** When this claim's lease expires. After that the batch is reclaimable and this token can no longer apply it */
  leaseExpiresAt: Scalars['Timestamp']['output'];
  /** The delta's immutable work-day progress position, as a decimal string. Positions are contiguous from 1 and are never reused */
  sequence: Scalars['String']['output'];
};

/** Bounded verification counts for one derived rollup projection family, monthly or yearly: the rows the work-day projection implies, the rows the table holds, and how many logical identities are missing, extra or mismatched between them. */
export type MetricRollupMonthProjectionVerification = {
  __typename?: 'MetricRollupMonthProjectionVerification';
  /** How many rows the projection table actually holds, as a decimal string */
  actualRows: Scalars['String']['output'];
  /** How many rows the independently derived expected state contains, as a decimal string */
  expectedRows: Scalars['String']['output'];
  /** Table rows whose logical identity is absent from the expected state, as a decimal string */
  extraRows: Scalars['String']['output'];
  /** Logical identities present on both sides whose value, dependency flag, ambiguity flag or watermark differs, as a decimal string */
  mismatchedRows: Scalars['String']['output'];
  /** Expected logical identities absent from the table, as a decimal string */
  missingRows: Scalars['String']['output'];
};

/** The answer to one advance request: whether this request committed a build step or a verify page, and the run as it now stands. */
export type MetricRollupMonthRebuildAdvance = {
  __typename?: 'MetricRollupMonthRebuildAdvance';
  /** True when this request committed one step or page; false when the run was terminal or its step count was not the expected one, in which case nothing was written */
  advanced: Scalars['Boolean']['output'];
  /** The run as it now stands */
  run: MetricRollupMonthRebuildRun;
};

/** The progress of a REBUILD run's build phase: counts and the first and last durable rollup frontiers a committed build step saw. */
export type MetricRollupMonthRebuildBuildProgress = {
  __typename?: 'MetricRollupMonthRebuildBuildProgress';
  /** The durable rollup frontier the first committed build step saw, as a decimal string; null before the first step */
  firstAppliedThroughSequence?: Maybe<Scalars['String']['output']>;
  /** Extra rows the build steps' verifications found before replacing their ranges, summed over the six families, as a decimal string */
  foundExtraRows: Scalars['String']['output'];
  /** Mismatched rows the build steps' verifications found before replacing their ranges, summed over the six families, as a decimal string */
  foundMismatchedRows: Scalars['String']['output'];
  /** Missing rows the build steps' verifications found before replacing their ranges, summed over the six families, as a decimal string */
  foundMissingRows: Scalars['String']['output'];
  /** The durable rollup frontier the last committed build step saw, as a decimal string; null before the first step */
  lastAppliedThroughSequence?: Maybe<Scalars['String']['output']>;
  /** Month keys that committed build steps covered, as a decimal string */
  monthKeys: Scalars['String']['output'];
  /** Committed build steps that replaced their range because it was not exact, as a decimal string */
  replacedSteps: Scalars['String']['output'];
  /** Committed build steps, as a decimal string */
  steps: Scalars['String']['output'];
  /** Units (work, calendar year) with work-day rows that committed build steps covered, as a decimal string */
  units: Scalars['String']['output'];
  /** Work-day rows that committed build steps covered, as a decimal string */
  workDayRows: Scalars['String']['output'];
};

/** Per-family verification counts of a resumable monthly rebuild run, one entry per derived rollup projection family, each summed over the run's verify pages. */
export type MetricRollupMonthRebuildFamilies = {
  __typename?: 'MetricRollupMonthRebuildFamilies';
  /** The monthly ambiguity family (metric_rollup_work_month_ambiguity) */
  ambiguity: MetricRollupMonthProjectionVerification;
  /** The monthly country family (metric_rollup_work_country_month) */
  country: MetricRollupMonthProjectionVerification;
  /** The yearly country family (metric_rollup_work_country_year) */
  countryYear: MetricRollupMonthProjectionVerification;
  /** The monthly institution family (metric_rollup_work_institution_month) */
  institution: MetricRollupMonthProjectionVerification;
  /** The yearly institution family (metric_rollup_work_institution_year) */
  institutionYear: MetricRollupMonthProjectionVerification;
  /** The monthly total family (metric_rollup_work_month) */
  total: MetricRollupMonthProjectionVerification;
};

/** What a resumable monthly rebuild run does */
export enum MetricRollupMonthRebuildMode {
  /** Build, replacing only the ranges an independent verification finds inexact, then verify every range */
  Rebuild = 'REBUILD',
  /** Verify every range only. Never writes a projection row */
  Verify = 'VERIFY'
}

/** The receipt of one derived-projection rebuild request: the six-family verification the transaction committed with, and whether the four monthly and two yearly projection tables were replaced to reach it. */
export type MetricRollupMonthRebuildResult = {
  __typename?: 'MetricRollupMonthRebuildResult';
  /** False when all six derived projection families were already exact at the pinned frontier and no projection replacement occurred; true when the four monthly and two yearly derived projection tables were replaced and the six-family verification was exact before commit */
  rebuilt: Scalars['Boolean']['output'];
  /** The exact six-family verification, independently derived from the work-day projection, that the transaction committed with */
  verification: MetricRollupMonthVerification;
};

/** One resumable monthly rebuild or verification run: its own id, mode, status, counts, frontiers and timestamps. No cursor, work, platform, measure or principal identity is exposed. */
export type MetricRollupMonthRebuildRun = {
  __typename?: 'MetricRollupMonthRebuildRun';
  /** The build phase's progress; null for a VERIFY run */
  build?: Maybe<MetricRollupMonthRebuildBuildProgress>;
  /** When a REBUILD run's build phase reached its end and verification began; null otherwise */
  buildCompletedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** When the run reached RECONCILED, VERIFIED or MISMATCHED, or was abandoned; null while it is open */
  completedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Whether the run builds and then verifies, or only verifies */
  mode: MetricRollupMonthRebuildMode;
  /** An estimate of the current phase's position from 0 to 1000, derived from the leading bits of the cursor's work id: 0 when the phase has not committed a step or page yet, and 1000 at RECONCILED, VERIFIED and MISMATCHED. Never a count */
  positionPermille: Scalars['Int']['output'];
  /** The run's own id */
  runId: Scalars['Uuid']['output'];
  /** The durable rollup frontier when the run was started, as a decimal string */
  startAppliedThroughSequence: Scalars['String']['output'];
  /** When the run was started */
  startedAt: Scalars['Timestamp']['output'];
  /** The run's current status */
  status: MetricRollupMonthRebuildStatus;
  /** Committed build steps plus committed verify pages, as a decimal string. Pass it as expectedStepCount to advance the run */
  stepCount: Scalars['String']['output'];
  /** When the run row last changed */
  updatedAt: Scalars['Timestamp']['output'];
  /** The verify phase's progress */
  verify: MetricRollupMonthRebuildVerifyProgress;
};

/** Where a resumable monthly rebuild run is in its state machine */
export enum MetricRollupMonthRebuildStatus {
  /** Terminal: the caller abandoned the run */
  Abandoned = 'ABANDONED',
  /** Open: a REBUILD run is taking build steps */
  Building = 'BUILDING',
  /** Terminal: some verify page found a missing, extra or mismatched row */
  Mismatched = 'MISMATCHED',
  /** Terminal: every verify page was exact, all at one and the same recorded frontier */
  Reconciled = 'RECONCILED',
  /** Terminal: every verify page was exact, but the frontier moved between pages. Health evidence only, never activation evidence */
  Verified = 'VERIFIED',
  /** Open: the run is taking verify pages */
  Verifying = 'VERIFYING'
}

/** The progress of a run's verify phase: counts, the first and last durable rollup frontiers a committed verify page saw, and the per-family counts summed over pages. */
export type MetricRollupMonthRebuildVerifyProgress = {
  __typename?: 'MetricRollupMonthRebuildVerifyProgress';
  /** The per-family counts of every committed verify page. The expected and actual row totals are sums over pages: when pages saw different frontiers, those sums are not a snapshot total */
  counts: MetricRollupMonthRebuildFamilies;
  /** The durable rollup frontier the first committed verify page saw, as a decimal string; null before the first page */
  firstAppliedThroughSequence?: Maybe<Scalars['String']['output']>;
  /** The durable rollup frontier the last committed verify page saw, as a decimal string; null before the first page */
  lastAppliedThroughSequence?: Maybe<Scalars['String']['output']>;
  /** Month keys that committed verify pages covered, as a decimal string */
  monthKeys: Scalars['String']['output'];
  /** Committed verify pages, as a decimal string */
  pages: Scalars['String']['output'];
  /** True when both verify frontiers are set and equal: every committed page saw the same durable rollup frontier */
  singleFrontier: Scalars['Boolean']['output'];
  /** Units (work, calendar year) with work-day rows that committed verify pages covered, as a decimal string */
  units: Scalars['String']['output'];
  /** Work-day rows that committed verify pages covered, as a decimal string */
  workDayRows: Scalars['String']['output'];
};

/** One coherent verification of the six derived rollup projection families (monthly total, monthly country, monthly institution, monthly ambiguity, yearly country, yearly institution) against the state independently derived from the work-day projection at one durable rollup frontier. */
export type MetricRollupMonthVerification = {
  __typename?: 'MetricRollupMonthVerification';
  /** Verification of the sparse monthly ambiguity state (monthly family) */
  ambiguity: MetricRollupMonthProjectionVerification;
  /** The durable frontier W the verification was taken at, as a decimal string */
  appliedThroughSequence: Scalars['String']['output'];
  /** Verification of the resolved monthly per-country projection (monthly family) */
  country: MetricRollupMonthProjectionVerification;
  /** Verification of the derived yearly per-country projection (yearly family): calendar-year regrouping of the resolved monthly country rows, compared against the yearly state independently derived from the work-day projection */
  countryYear: MetricRollupMonthProjectionVerification;
  /** Verification of the resolved monthly per-institution projection (monthly family) */
  institution: MetricRollupMonthProjectionVerification;
  /** Verification of the derived yearly per-institution projection (yearly family): calendar-year regrouping of the resolved monthly institution rows, compared against the yearly state independently derived from the work-day projection */
  institutionYear: MetricRollupMonthProjectionVerification;
  /** True only when all six projection families have zero missing, extra and mismatched rows and no derived monthly or yearly row is watermarked above the frontier */
  matches: Scalars['Boolean']['output'];
  /** The greatest work-day row watermark, as a decimal string, or null when the work-day projection is empty. It is never above the frontier in a returned verification */
  maxWorkDayWatermark?: Maybe<Scalars['String']['output']>;
  /** The next work-day position to be allocated, as a decimal string. nextSequence - 1 above appliedThroughSequence is ordinary pending rollup lag, not projection corruption */
  nextSequence: Scalars['String']['output'];
  /** How many distinct (work, platform, measure, month) keys the work-day projection represents, as a decimal string */
  representedMonthKeyCount: Scalars['String']['output'];
  /** Verification of the resolved monthly total projection (monthly family) */
  total: MetricRollupMonthProjectionVerification;
  /** When the current frontier was established */
  watermarkAt: Scalars['Timestamp']['output'];
  /** How many work-day projection rows exist, as a decimal string */
  workDayRowCount: Scalars['String']['output'];
};

/** The durable safe boundary of applied rollup progress. */
export type MetricRollupWatermark = {
  __typename?: 'MetricRollupWatermark';
  /** Every work-day rollup position up to and including this one has been applied, as a decimal string. It never moves backwards and never crosses an unapplied position */
  appliedThroughSequence: Scalars['String']['output'];
  /** When the current boundary was established. This is a fact about the boundary, not a claim that every canonical row has been projected */
  watermarkAt: Scalars['Timestamp']['output'];
};

/** Which works a Metrics dashboard describes, resolved through current Thoth metadata before any Metrics value is read. Values within one list are alternatives (OR); different lists must all match (AND). An omitted or empty optional list does not restrict the works. Duplicate values and unknown IDs are rejected, never discarded; a known ID that matches none of the other selected works is valid and may leave no works */
export type MetricSelectorInput = {
  /** Thoth IDs of at most 50 institutions. A work matches when one of its contributions is affiliated with a selected institution */
  affiliationInstitutionIds?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  /** Thoth IDs of at most 50 institutions. A work matches when it records funding from a selected institution */
  fundingInstitutionIds?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  /** Thoth IDs of at most 50 imprints the works must belong to */
  imprintIds?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  /** Whether the selected workIds also select the book chapters whose current is-child-of parent is one of them. Omitted or false selects exactly the listed works. Without workIds it has no effect, because every work is then selected already. The chapters must still belong to the selected publishers and satisfy every other list */
  includeChapters?: InputMaybe<Scalars['Boolean']['input']>;
  /** At most 50 languages. A work matches when any of its language records carries a selected language */
  languages?: InputMaybe<Array<LanguageCode>>;
  /** Thoth IDs of one to 100 publishers whose works to describe. Every selected publisher must exist and be entitled to the Metrics dashboard; otherwise the whole request is refused, never served for a subset */
  publisherIds?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  /** Thoth IDs of at most 50 series. A work matches when it is issued in a selected series, or when it is a book chapter whose parent work is */
  seriesIds?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  /** Thoth IDs of at most 500 works */
  workIds?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  /** At most 50 work types the works must have */
  workTypes?: InputMaybe<Array<WorkType>>;
};

/** An acquisition route through which metric data arrives. Administered through the protected superuser-only metric source operations */
export type MetricSource = {
  __typename?: 'MetricSource';
  /** How metric data arrives from the source. Immutable after creation */
  acquisitionType: MetricSourceAcquisitionType;
  /** Stable code identifying the source. Matched exactly: it is never trimmed, case-folded or otherwise normalised */
  code: Scalars['String']['output'];
  /** Default number of days after a period before it is treated as final, if set */
  defaultFinalizationDelayDays?: Maybe<Scalars['Int']['output']>;
  /** Default number of days to look back when collecting, if set */
  defaultLookbackDays?: Maybe<Scalars['Int']['output']>;
  /** The key of the Thoth-side driver for a DRIVER source, stored exactly as supplied; null for every other acquisition type. Immutable after creation */
  driverKey?: Maybe<Scalars['String']['output']>;
  /** Whether the source is currently enabled */
  enabled: Scalars['Boolean']['output'];
  /** Thoth ID of the metric source */
  sourceId: Scalars['Uuid']['output'];
};

/** One concrete account or partition of a metric source, routed to the platform on which its activity was observed. Administered through the protected superuser-only metric source account operations */
export type MetricSourceAccount = {
  __typename?: 'MetricSourceAccount';
  /** Globally unique stable code identifying the account. Matched exactly: it is never trimmed, case-folded or otherwise normalised */
  code: Scalars['String']['output'];
  /** The account's closed typed configuration, decoded from its stored canonical value. A stored value outside the supported representations is never exposed */
  configuration: MetricSourceAccountConfiguration;
  /** Whether the account is currently enabled */
  enabled: Scalars['Boolean']['output'];
  /** Thoth ID of the publisher the account is expected to report for, if pinned. Immutable */
  expectedPublisherId?: Maybe<Scalars['Uuid']['output']>;
  /** The source-side account or partition identifier, unique within the source. Immutable */
  externalKey: Scalars['String']['output'];
  /** Thoth ID of the platform on which the account's activity was observed. Immutable */
  platformId: Scalars['Uuid']['output'];
  /** Thoth ID of the metric source account */
  sourceAccountId: Scalars['Uuid']['output'];
  /** Thoth ID of the account's metric source. Immutable */
  sourceId: Scalars['Uuid']['output'];
  /** The account's succession label, if any. Accounts of one publisher and platform that share a label collect one source of traffic and stand in for each other inside their windows */
  succession?: Maybe<Scalars['String']['output']>;
  /** First day on which the account's coverage no longer counts, if its window is bounded there */
  windowEnd?: Maybe<Scalars['Date']['output']>;
  /** First day on which the account's coverage counts, if its window is bounded there. A window limits only which days the account's coverage counts for; it restricts no collection and never hides a value. Before this day the account is not required for coverage when another account of its publisher has started */
  windowStart?: Maybe<Scalars['Date']['output']>;
};

/** The closed typed configuration of a metric source account, decoded from its stored canonical value */
export type MetricSourceAccountConfiguration = {
  __typename?: 'MetricSourceAccountConfiguration';
  cloudfrontLegacyS3?: Maybe<MetricCloudFrontLegacyS3Configuration>;
  kind: MetricSourceAccountConfigurationKind;
};

/** Closed tagged metric source account configuration. EMPTY must carry no cloudfrontLegacyS3 payload; CLOUDFRONT_LEGACY_S3_V1 requires one. No other representation exists */
export type MetricSourceAccountConfigurationInput = {
  cloudfrontLegacyS3?: InputMaybe<MetricCloudFrontLegacyS3ConfigurationInput>;
  kind: MetricSourceAccountConfigurationKind;
};

/** Which closed configuration representation a metric source account carries */
export enum MetricSourceAccountConfigurationKind {
  /** The cloudfront-source-account/1 routing configuration with LEGACY_S3 logging */
  CloudfrontLegacyS3V1 = 'CLOUDFRONT_LEGACY_S3_V1',
  /** No source-specific configuration; the stored value is the empty object */
  Empty = 'EMPTY'
}

/** How metric data arrives from a source */
export enum MetricSourceAcquisitionType {
  /** An administrator imports the data */
  AdminImport = 'ADMIN_IMPORT',
  /** A Thoth-side driver collects the data from the source */
  Driver = 'DRIVER',
  /** The data arrives through OPERAS synchronization */
  Operas = 'OPERAS',
  /** A publisher uploads the data */
  PublisherUpload = 'PUBLISHER_UPLOAD'
}

/** The collection progress of one metric source account partition */
export type MetricSourceCheckpoint = {
  __typename?: 'MetricSourceCheckpoint';
  /** Latest completion time of an import recorded on the partition, if any */
  lastCompletedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** When a new import was last begun for the partition, if ever */
  lastDiscoveredAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Latest exclusive period end recorded as successfully and completely collected, if any. It never moves backwards */
  lastSuccessfulPeriodEnd?: Maybe<Scalars['Date']['output']>;
  /** When the current lease expires, if the partition is leased */
  leaseExpiresAt?: Maybe<Scalars['Timestamp']['output']>;
  /** The checkpoint partition */
  partitionKey: Scalars['String']['output'];
  /** Thoth ID of the checkpoint's metric source account */
  sourceAccountId: Scalars['Uuid']['output'];
  /** Thoth ID of the checkpoint */
  sourceCheckpointId: Scalars['Uuid']['output'];
  /** When the checkpoint was last changed */
  updatedAt: Scalars['Timestamp']['output'];
};

/** One source account unit claimed for managed DRIVER collection, with the lease that authorizes its lifecycle */
export type MetricSourceUnitClaim = {
  __typename?: 'MetricSourceUnitClaim';
  /** The claimed checkpoint, as it stands after the claim */
  checkpoint: MetricSourceCheckpoint;
  /** When the lease expires. After that the unit is reclaimable and this token authorizes nothing */
  leaseExpiresAt: Scalars['Timestamp']['output'];
  /** Present this token to every later lifecycle operation on the unit. It is returned only here */
  leaseToken: Scalars['Uuid']['output'];
  /** The checkpoint partition. Always "default"; fixed by Thoth */
  partitionKey: Scalars['String']['output'];
  /** The source manifests the checkpoint has accepted, by period, as decoded when the claim was granted. Null when none has been accepted. A period that is absent is unknown, never unchanged */
  periodManifestCursor?: Maybe<MetricPeriodManifestCursor>;
  /** Stable code of the claimed account's metric platform, copied from the enabled platform row the claim locked to decide eligibility */
  platformCode: Scalars['String']['output'];
  /** The claimed unit's metric source */
  source: MetricSource;
  /** The claimed metric source account */
  sourceAccount: MetricSourceAccount;
};

/** One timeline bucket of one platform and measure */
export type MetricTimeBucket = {
  __typename?: 'MetricTimeBucket';
  /** Day after the bucket, exclusive */
  endDate: Scalars['Date']['output'];
  measureId: Scalars['Uuid']['output'];
  platformId: Scalars['Uuid']['output'];
  /** First day of the bucket, inclusive */
  startDate: Scalars['Date']['output'];
  /** The exact sum of projected values in the bucket. "0" only when the whole bucket is completely covered with no outstanding rollup work or unresolved identifier evidence; null when no value is projected and zero cannot be justified */
  value?: Maybe<Scalars['BigInt']['output']>;
};

/** The size of each timeline bucket in a Metrics dashboard */
export enum MetricTimelineGrain {
  /** Let Thoth choose the bucket size once the served platforms, measures and startDate are known: DAY when the served range is at most 366 days and its timeline fits, otherwise MONTH when its timeline fits, otherwise YEAR */
  Auto = 'AUTO',
  /** One bucket per calendar day of the requested range */
  Day = 'DAY',
  /** One bucket per calendar month, clipped to the requested range. Each bucket is the exact sum of the daily values it contains */
  Month = 'MONTH',
  /** One bucket per calendar quarter (January to March, April to June, July to September, October to December), clipped to the served range. Each bucket is the exact sum of the daily values it contains. AUTO never chooses it */
  Quarter = 'QUARTER',
  /** One bucket per calendar year, clipped to the served range. Each bucket is the exact sum of the daily values it contains */
  Year = 'YEAR'
}

/** The total of one platform and measure over the requested range */
export type MetricTotal = {
  __typename?: 'MetricTotal';
  measureId: Scalars['Uuid']['output'];
  platformId: Scalars['Uuid']['output'];
  /** The exact sum of projected values. "0" only when the whole range is completely covered with no outstanding rollup work or unresolved identifier evidence; null when no value is projected and zero cannot be justified */
  value?: Maybe<Scalars['BigInt']['output']>;
};

/** One reason a Metrics dashboard response is partial */
export type MetricWarning = {
  __typename?: 'MetricWarning';
  code: MetricWarningCode;
  /** Fixed explanatory text */
  message: Scalars['String']['output'];
};

/** Why a Metrics dashboard response is partial */
export enum MetricWarningCode {
  /** Some served platform, measure and day has partial coverage */
  PartialCoverage = 'PARTIAL_COVERAGE',
  /** Canonical changes affecting the served values are not yet projected */
  RollupLag = 'ROLLUP_LAG',
  /** Some served platform, measure and day has unknown coverage */
  UnknownCoverage = 'UNKNOWN_COVERAGE',
  /** Some source evidence in the served scope still has unresolved work identifiers */
  UnresolvedIdentifiers = 'UNRESOLVED_IDENTIFIERS'
}

/** Public metrics for one work and its child works, read from one consistent database snapshot */
export type MetricWidget = {
  __typename?: 'MetricWidget';
  /** The timestamp of the database transaction the response was read in */
  asOf: Scalars['Timestamp']['output'];
  /** The selected child works of the embedded work's publisher, together. Null for a chapter, or when no selected child work is served */
  chapters?: Maybe<MetricWidgetSection>;
  /** Day after the range, exclusive */
  endDate: Scalars['Date']['output'];
  /** How many selected child works are not served because another publisher owns them */
  excludedChildCount: Scalars['Int']['output'];
  /** Every measure served in either section, ordered by measure ID */
  measures: Array<MetricWidgetMeasure>;
  /** Every platform served in either section, ordered by platform ID */
  platforms: Array<MetricWidgetPlatform>;
  /** When the applied work-day frontier the response was read against was established */
  rollupWatermark: Scalars['Timestamp']['output'];
  /** First day served, inclusive: startDate when given, otherwise the first day of the earliest month with a served value in either section, or of the month before endDate when there is none */
  startDate: Scalars['Date']['output'];
  /** The embedded work only */
  work: MetricWidgetSection;
};

/** The citing work's authors as listed, at most five names */
export type MetricWidgetCitationAuthors = {
  __typename?: 'MetricWidgetCitationAuthors';
  /** At most five author names, plain text */
  names: Array<Scalars['String']['output']>;
  /** How many authors the citing work has in all, when known */
  total?: Maybe<Scalars['Int']['output']>;
};

/** One citing work. All text is plain text from a third party and must be rendered as text */
export type MetricWidgetCitationLink = {
  __typename?: 'MetricWidgetCitationLink';
  citedWork: MetricWidgetCitedWork;
  citingAuthors?: Maybe<MetricWidgetCitationAuthors>;
  citingDoi?: Maybe<Scalars['String']['output']>;
  citingPublicationDate?: Maybe<Scalars['Date']['output']>;
  citingPublicationYear?: Maybe<Scalars['Int']['output']>;
  citingTitle?: Maybe<Scalars['String']['output']>;
  citingType?: Maybe<Scalars['String']['output']>;
  /** An https URL without credentials, or null */
  citingUrl?: Maybe<Scalars['String']['output']>;
  citingVenue?: Maybe<Scalars['String']['output']>;
  /** A stable key for list rendering */
  linkId: Scalars['Uuid']['output'];
};

/** Citing works of one publication year */
export type MetricWidgetCitationYear = {
  __typename?: 'MetricWidgetCitationYear';
  count: Scalars['Int']['output'];
  /** The citing work's publication year; null when it has none */
  year?: Maybe<Scalars['Int']['output']>;
};

/** Citation links to a work and the child works asked for, newest citing work first. The aggregates (linkCount, lastRefreshedAt, byCitingYear) are filled on the first page only: on a later page linkCount is 0 and does not mean the work has no citations, so keep the first page's values */
export type MetricWidgetCitations = {
  __typename?: 'MetricWidgetCitations';
  /** Active links per citing publication year, oldest first (first page only) */
  byCitingYear: Array<MetricWidgetCitationYear>;
  /** The oldest completed refresh across the matched works in scope; null when unknown, and on later pages */
  lastRefreshedAt?: Maybe<Scalars['Timestamp']['output']>;
  /** Active links in scope across all pages (first page only) */
  linkCount: Scalars['Int']['output'];
  /** Active links, newest citing work first */
  links: Array<MetricWidgetCitationLink>;
  pageInfo: MetricWidgetCitationsPageInfo;
};

/** A public widget citations request: one work by DOI, optionally some of its child works, and one page of citing works */
export type MetricWidgetCitationsInput = {
  /** The `endCursor` of the previous page. Valid only with the same doi and chapterDois */
  after?: InputMaybe<Scalars['String']['input']>;
  /** DOIs of at most 500 child works of the embedded work to include with it, each at most once. Omitted or empty means the work ONLY, unlike metricWidget, where it means every child work. Must be omitted or empty for a chapter */
  chapterDois?: InputMaybe<Array<Scalars['Doi']['input']>>;
  /** DOI of the embedded work, a book or a chapter. A bare 10.x/y DOI or a doi.org URL is accepted, case-insensitively */
  doi: Scalars['Doi']['input'];
  /** Page size, 1 to 50. Defaults to 20 */
  first?: InputMaybe<Scalars['Int']['input']>;
};

/** Where the next page starts */
export type MetricWidgetCitationsPageInfo = {
  __typename?: 'MetricWidgetCitationsPageInfo';
  /** Pass as `after` for the next page; null when there is none */
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

/** The work a citation link points at */
export type MetricWidgetCitedWork = {
  __typename?: 'MetricWidgetCitedWork';
  doi?: Maybe<Scalars['String']['output']>;
  fullTitle?: Maybe<Scalars['String']['output']>;
};

/** The size of each timeline bucket in a widget response */
export enum MetricWidgetGrain {
  /** One bucket per calendar month of the served range */
  Month = 'MONTH',
  /** One bucket per calendar quarter, clipped to the served range. Each bucket is the exact sum of the daily values it contains. Like YEAR, it may omit startDate */
  Quarter = 'QUARTER',
  /** One bucket per calendar year, clipped to the served range. Each bucket is the exact sum of the daily values it contains */
  Year = 'YEAR'
}

/** A public widget request: one work by DOI, optionally some of its child works, a range of whole calendar months, and a monthly, quarterly or yearly timeline */
export type MetricWidgetInput = {
  /** DOIs of at most 500 child works of the embedded work to serve, each at most once. Omitted or empty means every child work. Must be omitted or empty for a chapter */
  chapterDois?: InputMaybe<Array<Scalars['Doi']['input']>>;
  /** DOI of the embedded work, a book or a chapter. A bare 10.x/y DOI or a doi.org URL is accepted, case-insensitively */
  doi: Scalars['Doi']['input'];
  /** First day of the month after the range, exclusive, later than startDate and at most 366 days after today (UTC). A MONTH timeline may cover at most 12 months; a QUARTER or YEAR timeline has no maximum. When startDate is omitted, endDate must be after 2000-01-01 */
  endDate: Scalars['Date']['input'];
  /** First day of the range, inclusive: the first day of a month, on or after 2000-01-01. Required for a MONTH timeline; for a QUARTER or YEAR timeline it may be omitted to serve all history */
  startDate?: InputMaybe<Scalars['Date']['input']>;
  /** The size of each timeline bucket. Omitted or null means MONTH */
  timelineGrain?: InputMaybe<MetricWidgetGrain>;
};

/** A measure served by a widget response */
export type MetricWidgetMeasure = {
  __typename?: 'MetricWidgetMeasure';
  /** The measure's stable code */
  code: Scalars['String']['output'];
  /** What the measure counts */
  definition: Scalars['String']['output'];
  /** The measure's display name */
  displayName: Scalars['String']['output'];
  measureId: Scalars['Uuid']['output'];
  /** The unit the measure's values are expressed in */
  unit: MetricMeasureUnit;
};

/** Coverage of one platform and measure in one widget section */
export type MetricWidgetPairCoverage = {
  __typename?: 'MetricWidgetPairCoverage';
  /** True only when every day of the served range has coverage that includes the country dimension. With startDate omitted on a server that serves monthly Metrics, each platform and measure is judged from its own first evidence, not from the served startDate */
  countryCoverage: Scalars['Boolean']['output'];
  /** The last day of the unbroken run from the served startDate in which every day is completely covered and its values settled, or null when the first day is not. With startDate omitted on a server that serves monthly Metrics, each platform and measure is judged from its own first evidence, not from the served startDate */
  dataThrough?: Maybe<Scalars['Date']['output']>;
  measureId: Scalars['Uuid']['output'];
  platformId: Scalars['Uuid']['output'];
  /** COMPLETE only when every day of the served range is completely covered, including by country; UNKNOWN when any day has no coverage; otherwise PARTIAL. With startDate omitted on a server that serves monthly Metrics, each platform and measure is judged from its own first evidence, not from the served startDate */
  status: MetricCoverageStatus;
};

/** A platform served by a widget response */
export type MetricWidgetPlatform = {
  __typename?: 'MetricWidgetPlatform';
  /** The platform's stable code */
  code: Scalars['String']['output'];
  /** The platform's display name */
  displayName: Scalars['String']['output'];
  platformId: Scalars['Uuid']['output'];
  /** The platform's public description, if it has one */
  publicDescription?: Maybe<Scalars['String']['output']>;
};

/** Values and coverage of one widget section, for each platform and measure it serves */
export type MetricWidgetSection = {
  __typename?: 'MetricWidgetSection';
  /** Known per-country totals over the served range for the served platforms and measures, ordered by platform ID, measure ID and country code. A country without a row is not a zero */
  countries: Array<MetricCountryTotal>;
  /** Coverage of each served platform and measure, ordered by platform ID and measure ID */
  coverage: Array<MetricWidgetPairCoverage>;
  /** The earliest per-pair dataThrough date, or null unless every served pair has one */
  dataThrough?: Maybe<Scalars['Date']['output']>;
  /** True when coverage is not complete for some served platform, measure and day, when some values may still change or be incomplete, or when nothing is served. With startDate omitted on a server that serves monthly Metrics, each platform and measure is judged from its own first evidence, not from the served startDate */
  isPartial: Scalars['Boolean']['output'];
  /** One bucket per calendar month, quarter or year, clipped to the served range for a quarter or year, for each served platform and measure, ordered by platform ID, measure ID and bucket start */
  timeline: Array<MetricTimeBucket>;
  /** One total per served platform and measure, ordered by platform ID and measure ID */
  totals: Array<MetricTotal>;
};

export type MutationRoot = {
  __typename?: 'MutationRoot';
  /** Abandon an open resumable monthly rebuild run. Requires the METRICS_INGEST_SERVICE role. The run becomes ABANDONED and keeps its position, counters and frontiers; a terminal run is returned unchanged. The projection tables stay exactly as the committed steps left them, each committed range exact. */
  abandonMetricRollupMonthRebuild: MetricRollupMonthRebuildRun;
  /** Advance a resumable monthly rebuild run by one bounded step or page that commits on its own. Requires the METRICS_INGEST_SERVICE role. While BUILDING, a step verifies its range of units and, only if the range is not exact, replaces exactly that range with the rollup completion's own recomputation and verifies it again before commit; while VERIFYING, a page verifies its range in one snapshot and writes only the run. A step or page commits only while the run still has exactly expectedStepCount; a terminal or stale request returns advanced: false with the run unchanged, so a retry after a lost response is safe. METRIC_REBUILD_RETRYABLE means nothing was committed and the same request may be retried after a back-off; METRIC_REBUILD_BLOCKED means nothing was committed and the refusal will repeat until a separately authorized repair. */
  advanceMetricRollupMonthRebuild: MetricRollupMonthRebuildAdvance;
  /** Begin, or return the running, citation refresh of a claimed citation source account. Requires the METRICS_INGEST_SERVICE role. A refresh still running under an earlier, expired claim is set FAILED first. Repeating the call under the same claim returns the same refresh. */
  beginCitationRefresh: CitationRefresh;
  /** Create, or return the existing, managed DRIVER metric import for one upstream report of a claimed source account. Requires the METRICS_INGEST_SERVICE role. The source account, publisher and platform come from canonical Thoth configuration, never from the caller. Repeating the same request returns the same import in its current state; a request for the same upstream report with different values changes nothing and is refused. */
  beginMetricImport: MetricImport;
  /** Cancel an async job before its effect started, in the states its kind allows; a running or waiting job whose effect started is stopped and moves to RECONCILIATION_REQUIRED instead. Superuser only. The decision, a refusal included, is recorded and returned as data */
  cancelAsyncJob: AsyncJobCommandResult;
  /** Claim async jobs that require reconciliation, as their reconciler. Requires the DISSEMINATION_WORKER role, and every requested kind this server knows must be one that role reconciles, or nothing is claimed. It shares the one claim a request may run with claimAsyncJobs */
  claimAsyncJobReconciliations?: Maybe<AsyncJobClaimResult>;
  /** Claim ready async jobs of the requested kinds and payload versions. Requires the DISSEMINATION_WORKER role, and every requested kind this server knows must be one that role executes, or nothing is claimed. A request claims at most once: a later claim field with the same field name and arguments returns the same result, and any other is refused with ASYNC_JOB_DUPLICATE_CLAIM, so send a claim as the only field of its request */
  claimAsyncJobs?: Maybe<AsyncJobClaimResult>;
  /** Claim the contiguous run of work-day rollup deltas that begins at the durable applied-through frontier, for up to 900 seconds. Requires the METRICS_INGEST_SERVICE role. The limit must be between 1 and 50 inclusive. Every returned row carries the same batch claim token. An empty result means the frontier is exhausted or is currently held by another live claim; the protocol never skips a held or missing position. */
  claimMetricRollupDeltas: Array<MetricRollupDeltaClaim>;
  /** Claim up to 50 units of one managed DRIVER metric source, each leased under a fresh token. Requires the METRICS_INGEST_SERVICE role. A unit is one enabled, correctly configured source account whose publisher holds the METRICS_COLLECT capability; its default checkpoint is created on first claim. A unit already leased by a live claim is skipped. An empty result means nothing is claimable now. */
  claimMetricSourceUnits: Array<MetricSourceUnitClaim>;
  /** Complete a claimed job with its evidence. The returned status is SUCCEEDED, or RECONCILIATION_REQUIRED when evidence given after the effect started cannot be recorded. Requires the DISSEMINATION_WORKER role and the current claim token */
  completeAsyncJob: AsyncJob;
  /** Complete a running citation refresh. Requires the METRICS_INGEST_SERVICE role. All withdrawal happens here: for each work that was matched, fully enumerated and passes the server guard, active links not seen in this refresh are withdrawn. Releases the claim. A repeated call is refused as a stale claim. */
  completeCitationRefresh: CitationRefresh;
  /** Complete a file upload, validate it, and promote it to its final DOI-based location. */
  completeFileUpload: File;
  /** Complete a claimed metric import once every expected batch is committed. Requires the METRICS_INGEST_SERVICE role. The terminal status is derived from the committed batch outcomes: COMPLETED when no observation was rejected or conflicting, otherwise COMPLETED_WITH_ERRORS. Repeating the call returns the terminal import unchanged. */
  completeMetricImport: MetricImport;
  /** Apply one claimed rollup delta batch to the work-day projection and advance the durable watermark, in one transaction. Requires the METRICS_INGEST_SERVICE role. The batch is applied whole or not at all: any failure leaves the projection, every delta and the watermark unchanged. Repeating an already-applied token returns the current watermark without writing, so a completion that timed out after committing is safe to retry. A stale, foreign or reclaimed token changes nothing. */
  completeMetricRollupDeltas: MetricRollupWatermark;
  /** Create a new abstract with the specified values */
  createAbstract: Abstract;
  /** Create a new additional resource with the specified values */
  createAdditionalResource: WorkResource;
  /** Create a new affiliation with the specified values */
  createAffiliation: Affiliation;
  /** Create a new award with the specified values */
  createAward: Award;
  /** Create a new biography with the specified values */
  createBiography: Biography;
  /** Create a new book review with the specified values */
  createBookReview: BookReview;
  /** Create a new contact with the specified values */
  createContact: Contact;
  /** Create a new contribution with the specified values */
  createContribution: Contribution;
  /** Create a new contributor with the specified values */
  createContributor: Contributor;
  /** Create a new endorsement with the specified values */
  createEndorsement: Endorsement;
  /** Create a new funding with the specified values */
  createFunding: Funding;
  /** Create a new imprint with the specified values */
  createImprint: Imprint;
  /** Create a new institution with the specified values */
  createInstitution: Institution;
  /** Create a new issue with the specified values */
  createIssue: Issue;
  /** Create a new language with the specified values */
  createLanguage: Language;
  /** Create a new location with the specified values */
  createLocation: Location;
  /** Create a new metric measure with the specified values. Superuser only. The code is stored exactly as supplied and becomes the measure's stable identifier. Records one before/after audit entry atomically with the creation */
  createMetricMeasure: MetricMeasure;
  /** Create a new metric platform with the specified values. Superuser only. The code is stored exactly as supplied and becomes the platform's stable identifier. Records one before/after audit entry atomically with the creation. Creates no source, mapping or collection behaviour */
  createMetricPlatform: MetricPlatform;
  /** Create a new metric platform/measure mapping, referencing its platform and measure by their exact stable codes. Superuser only. Records one before/after audit entry atomically with the creation. Creating a mapping starts, schedules and enqueues no downstream activity of any kind */
  createMetricPlatformMeasure: MetricPlatformMeasure;
  /** Create a new metric source with the specified values. Superuser only. The code and driverKey are stored exactly as supplied; a DRIVER source requires a non-blank driverKey and every other acquisition type requires none. Records one before/after audit entry atomically with the creation. Creates no account, driver, checkpoint or collection behaviour */
  createMetricSource: MetricSource;
  /** Create a new metric source account, referencing its source and platform by their exact stable codes and supplying its closed typed configuration. Superuser only. Records one before/after audit entry atomically with the creation. Creating an account starts, schedules and collects nothing */
  createMetricSourceAccount: MetricSourceAccount;
  /** Create a new price with the specified values */
  createPrice: Price;
  /** Create a new publication with the specified values */
  createPublication: Publication;
  /** Create a new publisher with the specified values */
  createPublisher: Publisher;
  /** Create a new reference with the specified values */
  createReference: Reference;
  /** Create a new series with the specified values */
  createSeries: Series;
  /** Create a new subject with the specified values */
  createSubject: Subject;
  /** Create a new title with the specified values */
  createTitle: Title;
  /** Create a new work with the specified values */
  createWork: Work;
  /** Create a new featured video with the specified values */
  createWorkFeaturedVideo: WorkFeaturedVideo;
  /** Create a new work relation with the specified values */
  createWorkRelation: WorkRelation;
  /** Delete a single abstract using its ID */
  deleteAbstract: Abstract;
  /** Remove the hosted accessibility report of a publication: deletes the file from the publisher's CDN and clears the publication's accessibilityReportUrl when it still points at the hosted file. Returns the deleted file. */
  deleteAccessibilityReportFile: File;
  /** Delete a single additional resource using its ID */
  deleteAdditionalResource: WorkResource;
  /** Delete a single affiliation using its ID */
  deleteAffiliation: Affiliation;
  /** Delete a single award using its ID */
  deleteAward: Award;
  /** Delete a single biography using its ID */
  deleteBiography: Biography;
  /** Delete a single book review using its ID */
  deleteBookReview: BookReview;
  /** Delete a single contact using its ID */
  deleteContact: Contact;
  /** Delete a single contribution using its ID */
  deleteContribution: Contribution;
  /** Delete a single contributor using its ID */
  deleteContributor: Contributor;
  /** Delete a single endorsement using its ID */
  deleteEndorsement: Endorsement;
  /** Delete a single funding using its ID */
  deleteFunding: Funding;
  /** Delete a single imprint using its ID */
  deleteImprint: Imprint;
  /** Delete a single institution using its ID */
  deleteInstitution: Institution;
  /** Delete a single issue using its ID */
  deleteIssue: Issue;
  /** Delete a single language using its ID */
  deleteLanguage: Language;
  /** Delete a single location using its ID */
  deleteLocation: Location;
  /** Delete a single price using its ID */
  deletePrice: Price;
  /** Delete a single publication using its ID */
  deletePublication: Publication;
  /** Delete a single publisher using its ID */
  deletePublisher: Publisher;
  /** Delete a single reference using its ID */
  deleteReference: Reference;
  /** Delete a single series using its ID */
  deleteSeries: Series;
  /** Delete a single subject using its ID */
  deleteSubject: Subject;
  /** Delete a single title using its ID */
  deleteTitle: Title;
  /** Delete a single work using its ID */
  deleteWork: Work;
  /** Delete a single featured video using its ID */
  deleteWorkFeaturedVideo: WorkFeaturedVideo;
  /** Delete a single work relation using its ID */
  deleteWorkRelation: WorkRelation;
  /** Report a claimed job's failure. Before its effect started the job is retried or fails; after that it requires reconciliation, unless the absence of the effect is proven. Requires the DISSEMINATION_WORKER role and the current claim token */
  failAsyncJob: AsyncJob;
  /** Ingest one expected thoth-normalized-metrics/1 batch of a claimed metric import through the canonical ingestion coordinator. Requires the METRICS_INGEST_SERVICE role. Repeating a committed batch returns its committed outcome without writing again; reusing a batch key with a different payload is refused. */
  ingestMetricBatch: MetricBatchResult;
  /** Start uploading an accessibility report (HTML or PDF) for a given publication. Completing the upload hosts the report on the publisher's CDN and sets the publication's accessibilityReportUrl to its address. Returns an upload session ID, a presigned S3 PUT URL, and required PUT headers. */
  initAccessibilityReportFileUpload: FileUploadResponse;
  /** Start uploading a file for an additional resource. Supported resource types include AUDIO, VIDEO, IMAGE, DOCUMENT, DATASET, and SPREADSHEET. */
  initAdditionalResourceFileUpload: FileUploadResponse;
  /** Start uploading a front cover image for a given work. Front covers must be JPEG ('image/jpeg', '.jpg' or '.jpeg' filenames); the hosted cover is stored under a canonical '.jpg' key. Returns an upload session ID, a presigned S3 PUT URL, and required PUT headers. */
  initFrontcoverFileUpload: FileUploadResponse;
  /** Start uploading a publication file (e.g. PDF, EPUB, XML) for a given publication. Returns an upload session ID, a presigned S3 PUT URL, and required PUT headers. */
  initPublicationFileUpload: FileUploadResponse;
  /** Start uploading a hosted featured video for a work. The uploaded file is promoted to a DOI-scoped resource path. */
  initWorkFeaturedVideoFileUpload: FileUploadResponse;
  /** Record that the provider acknowledged a claimed job's external effect. Requires the DISSEMINATION_WORKER role and the current claim token */
  markAsyncJobEffectConfirmed: AsyncJob;
  /** Record that a claimed job's external effect is starting. The kind's effect window must remain on both the lease and the attempt's runtime deadline. Requires the DISSEMINATION_WORKER role and the current claim token */
  markAsyncJobEffectStarted: AsyncJob;
  /** Read one resumable monthly rebuild run, read-only. Requires the METRICS_INGEST_SERVICE role. With a runId it returns that run, or null. Without one it returns the open run when one exists, otherwise the run with the greatest startedAt (set when the run was started), or null. */
  metricRollupMonthRebuildRun?: Maybe<MetricRollupMonthRebuildRun>;
  /** Change the ordering of an additional resource within a work */
  moveAdditionalResource: WorkResource;
  /** Change the ordering of an affiliation within a contribution */
  moveAffiliation: Affiliation;
  /** Change the ordering of an award within a work */
  moveAward: Award;
  /** Change the ordering of a book review within a work */
  moveBookReview: BookReview;
  /** Change the ordering of a contribution within a work */
  moveContribution: Contribution;
  /** Change the ordering of an endorsement within a work */
  moveEndorsement: Endorsement;
  /** Change the ordering of an issue within a series */
  moveIssue: Issue;
  /** Change the ordering of a reference within a work */
  moveReference: Reference;
  /** Change the ordering of a subject within a work */
  moveSubject: Subject;
  /** Change the ordering of a work relation within a work */
  moveWorkRelation: WorkRelation;
  /** Verify and, only if not already exact, rebuild one source account's derived coverage runs from raw coverage and terminal import evidence, in one all-or-nothing read-committed transaction beneath the source account row lock that every import terminalization of that account also takes. Requires the METRICS_INGEST_SERVICE role. An unknown source account is rejected before anything is read. An account whose runs independently verify exact is left untouched and returns rebuilt: false. Otherwise its runs are replaced and independently verified again; anything short of an exact match and any failure roll the whole rebuild back. Raw coverage, import, checkpoint and account rows are never modified. This is exceptional initial-population or repair maintenance, not a scheduled operation. */
  rebuildMetricCoverageRuns: MetricCoverageRunRebuildResult;
  /** Verify and, when required, rebuild all six derived rollup projection families from the work-day projection at the caller-pinned durable frontier, in one all-or-nothing transaction beneath the rollup state-row lock. Requires the METRICS_INGEST_SERVICE role. A frontier that no longer matches, a work-day row above the frontier, or more than 100000 represented month keys is rejected before any projection row is touched. State whose six families already verify exact is left untouched and returns rebuilt: false without projection writes. Otherwise exactly the four monthly and the two yearly tables are truncated, the monthly projections are replayed in chunks of at most 50 month keys, the yearly country and institution tables are then derived set-wise from the rebuilt monthly state, and all six families are independently verified again before commit; anything short of an exact match, any failure, and more than 120 seconds of server-side elapsed time roll the whole rebuild back. The frontier, the work-day projection, rollup deltas and canonical records are never modified. This is exceptional initial-population or repair maintenance, not a scheduled operation. */
  rebuildMetricRollupMonths: MetricRollupMonthRebuildResult;
  /** Recompute the native-month projection of every work now under a publisher's imprints from its canonical records, in chunks of at most 50 works, each its own transaction. Superuser only. It changes no canonical record, is idempotent, and runs beside ingestion and reads; a chunk that fails leaves the earlier chunks committed and exact, and is retried by calling it again */
  recomputeMetricNativeMonths: MetricNativeMonthRecomputeResult;
  /** Reconcile up to 50 due unresolved-DOI quarantine rows from current Thoth metadata. Requires exactly METRICS_INGEST_SERVICE. The caller supplies only a bounded limit; all row selection, retry state, authority, canonical identity and outcomes are server-owned. */
  reconcileMetricIdentifierQuarantine: MetricIdentifierQuarantineReconciliationBatch;
  /** Erase an async job's recorded diagnostics: the error details, provider references and evidence of its finished attempts, and a finished job's provider reference and checkpoint. An open attempt is left unchanged. Superuser only. The decision is recorded and returned as data */
  redactAsyncJobDiagnostics: AsyncJobCommandResult;
  /** Yield a claimed job before its effect started, without using its retry budget. Requires the DISSEMINATION_WORKER role and the current claim token */
  releaseAsyncJob: AsyncJob;
  /** Renew the lease of an execution or reconciliation claim. Requires the DISSEMINATION_WORKER role and the current claim token, and the lease must not have expired. The lease never passes the attempt's runtime deadline */
  renewAsyncJobLease: AsyncJobLeaseRenewal;
  /** Replace a publisher's complete desired service configuration under optimistic concurrency control. Superuser only. Newly activating an AUTOMATIC_PUSH destination is rejected and rolls back in full, because automatic distribution is not available yet. No change creates a job, and this mutation performs no dissemination. */
  replacePublisherServiceConfiguration: PublisherServiceConfiguration;
  /** Resolve a claimed reconciliation with its evidence. An executor reconciler cannot accept a regression. Requires the DISSEMINATION_WORKER role and the current reconciliation claim token */
  resolveAsyncJobReconciliation: AsyncJob;
  /** Resolve an async job that requires reconciliation with one of its kind's staff outcomes and the evidence that outcome needs. Refused while an executor holds a live reconciliation claim. Superuser only. The decision, a refusal included, is recorded and returned as data */
  resolveAsyncJobReconciliationAsStaff: AsyncJobCommandResult;
  /** Create a new job retrying a FAILED or CANCELLED async job that provably wrote no effect, once per job and only where its kind allows. Superuser only. The decision, a refusal included, is recorded and returned as data, with the new job when applied */
  retryAsyncJob: AsyncJobCommandResult;
  /** Set or clear the URL of a publisher's CMS. Superuser only. Pass null to clear; leaving the argument out is the same as null. The URL must be an https URL with a host, no user information, no whitespace or control characters, and at most 2048 characters; it is stored exactly as given. Setting it does not depend on, or change, the subscription package. */
  setPublisherCmsUrl: Publisher;
  /** Set or clear the public URL of a publisher's metrics dashboard. Superuser only. Pass null to clear; leaving the argument out is the same as null. The URL must be an https URL with a host, no user information, no whitespace or control characters, and at most 2048 characters; it is stored exactly as given. Setting it does not grant the METRICS_DASHBOARD capability, which comes from the subscription package alone. */
  setPublisherMetricsDashboardUrl: Publisher;
  /** Start one resumable monthly rebuild run: REBUILD builds the six derived rollup projection families range by range and then verifies them page by page, VERIFY only verifies them and never writes a projection row. Requires the METRICS_INGEST_SERVICE role. The run records the durable rollup frontier at its start and its durable position. At most one run is open: starting while one is open fails METRIC_REBUILD_RUN_OPEN. The caller drives every step with advanceMetricRollupMonthRebuild; Thoth never advances a run on its own. */
  startMetricRollupMonthRebuild: MetricRollupMonthRebuildRun;
  /** Commit one batch of a running citation refresh: at most 50 works, 2000 links and 1 MiB. Requires the METRICS_INGEST_SERVICE role. A batch only adds or updates links and never withdraws one. Repeating a committed batch returns its outcome; reusing a batch key with a different payload is refused. */
  submitCitationBatch: CitationBatchResult;
  /** Update an existing abstract with the specified values */
  updateAbstract: Abstract;
  /** Update an existing additional resource with the specified values */
  updateAdditionalResource: WorkResource;
  /** Update an existing affiliation with the specified values */
  updateAffiliation: Affiliation;
  /** Update an existing award with the specified values */
  updateAward: Award;
  /** Update an existing biography with the specified values */
  updateBiography: Biography;
  /** Update an existing book review with the specified values */
  updateBookReview: BookReview;
  /** Update an existing contact with the specified values */
  updateContact: Contact;
  /** Update an existing contribution with the specified values */
  updateContribution: Contribution;
  /** Update an existing contributor with the specified values */
  updateContributor: Contributor;
  /** Update an existing endorsement with the specified values */
  updateEndorsement: Endorsement;
  /** Update an existing funding with the specified values */
  updateFunding: Funding;
  /** Update an existing imprint with the specified values */
  updateImprint: Imprint;
  /** Update an existing institution with the specified values */
  updateInstitution: Institution;
  /** Update an existing issue with the specified values */
  updateIssue: Issue;
  /** Update an existing language with the specified values */
  updateLanguage: Language;
  /** Update an existing location with the specified values */
  updateLocation: Location;
  /** Replace a metric measure's mutable values, selected by its exact stable code. Superuser only. This is a complete replacement of displayName, publicVisibility, definition, methodologyVersion and enabled, not a partial patch; the code and the canonical semantic values category, unit, allowNegative, additiveAcrossTime and additiveAcrossWorks cannot be changed. A request that matches the stored values changes nothing, moves no timestamp and records no audit entry */
  updateMetricMeasure: MetricMeasure;
  /** Replace a metric platform's mutable values, selected by its exact stable code. Superuser only. This is a complete replacement of displayName, enabled and publicDescription, not a partial patch; the code and ownershipClass cannot be changed. A request that matches the stored values changes nothing, moves no timestamp and records no audit entry. Any real change records one before/after audit entry atomically */
  updateMetricPlatform: MetricPlatform;
  /** Replace a metric platform/measure mapping's mutable values, selected by the exact stable codes of its platform and measure. Superuser only. This is a complete replacement, not a partial patch; the mapped platform and measure cannot be changed. A request that matches the stored values changes nothing and records no audit entry. Changing directCollection enqueues, backfills and activates nothing */
  updateMetricPlatformMeasure: MetricPlatformMeasure;
  /** Replace a metric source's mutable values, selected by its exact stable code. Superuser only. This is a complete replacement of enabled, defaultLookbackDays and defaultFinalizationDelayDays, not a partial patch; the code, acquisitionType and driverKey cannot be changed. A request that matches the stored values changes nothing and records no audit entry. Any real change records one before/after audit entry atomically */
  updateMetricSource: MetricSource;
  /** Replace a metric source account's mutable values, selected by its exact stable code. Superuser only. This is a complete replacement of configuration and enabled, not a partial patch; the code, source, platform, externalKey and expectedPublisherId cannot be changed. A request that matches the stored values changes nothing and records no audit entry. An account whose stored configuration is outside the supported representations is neither updated nor audited */
  updateMetricSourceAccount: MetricSourceAccount;
  /** Replace a metric source account's coverage window and succession, selected by its exact stable code. Superuser only. This is a complete replacement of windowStart, windowEnd and succession, where null clears one; the window runs from windowStart inclusive to windowEnd exclusive, and the account's coverage counts only inside it. A window alone never lowers what a day requires, except that an account whose window has not started yet, with no other account of its slot started, is not required while another account of its publisher has started (MET-WP4-NOT-STARTED-01), and accounts stand in for each other only inside a succession: a label that groups accounts of one publisher and platform only, asserting that they collect one source of traffic, so that on each day the members whose window contains it must together assert it. A request that matches the stored values changes nothing and records no audit entry, and any real change records one before/after audit entry atomically. An account whose stored configuration is outside the supported representations is neither updated nor audited */
  updateMetricSourceAccountWindow: MetricSourceAccount;
  /** Record a terminal metric import on its claimed source account checkpoint and release the claim. Requires the METRICS_INGEST_SERVICE role. Successful period progress advances only for a COMPLETED import with at least one coverage assertion, all of which cover exactly the import period completely; it never moves backwards. Repeating the call after the claim was released returns the recorded checkpoint without writing. */
  updateMetricSourceCheckpoint: MetricSourceCheckpoint;
  /** Update an existing price with the specified values */
  updatePrice: Price;
  /** Update an existing publication with the specified values */
  updatePublication: Publication;
  /** Update an existing publisher with the specified values */
  updatePublisher: Publisher;
  /** Update an existing reference with the specified values */
  updateReference: Reference;
  /** Update an existing series with the specified values */
  updateSeries: Series;
  /** Update an existing subject with the specified values */
  updateSubject: Subject;
  /** Update an existing title with the specified values */
  updateTitle: Title;
  /** Update an existing work with the specified values */
  updateWork: Work;
  /** Update an existing featured video with the specified values */
  updateWorkFeaturedVideo: WorkFeaturedVideo;
  /** Update an existing work relation with the specified values */
  updateWorkRelation: WorkRelation;
  /** Verify one strictly ascending page of source accounts' derived coverage runs against the runs independently derived from raw coverage and terminal import evidence, in one read-only repeatable-read snapshot. Requires the METRICS_INGEST_SERVICE role. Writes nothing and takes no row lock. afterSourceAccountId is an exclusive ordering boundary that need not name an existing account; omitting it starts at the beginning of the domain. The limit must be between 1 and 10 inclusive and is never clamped. Every page reports the complete source-account domain's count and fingerprint from its own snapshot, so one coherent full traversal sees the same two values on every page. Returns bounded counts only; a mismatch never triggers a rebuild by itself. */
  verifyMetricCoverageRuns: MetricCoverageRunVerificationPage;
  /** Verify the six derived rollup projection families (monthly total, monthly country, monthly institution, monthly ambiguity, yearly country, yearly institution) against the state independently derived from metric_rollup_work_day, in one read-only REPEATABLE READ snapshot. Requires the METRICS_INGEST_SERVICE role. Writes nothing and takes no row lock. Returns bounded counts per family and the frontier facts of the coherent snapshot; pending rollup lag above the frontier is reported as such and is not projection corruption. A mismatch never triggers a rebuild automatically. */
  verifyMetricRollupMonths: MetricRollupMonthVerification;
  /** Checkpoint a claimed job and yield it until resumeAt, keeping its targets held. If the job's waiting deadline has passed, it moves to RECONCILIATION_REQUIRED or FAILED instead, as the returned status shows. Requires the DISSEMINATION_WORKER role and the current claim token */
  waitAsyncJob: AsyncJob;
};


export type MutationRootAbandonMetricRollupMonthRebuildArgs = {
  input: AbandonMetricRollupMonthRebuildInput;
};


export type MutationRootAdvanceMetricRollupMonthRebuildArgs = {
  input: AdvanceMetricRollupMonthRebuildInput;
};


export type MutationRootBeginCitationRefreshArgs = {
  input: BeginCitationRefreshInput;
};


export type MutationRootBeginMetricImportArgs = {
  input: BeginMetricImportInput;
};


export type MutationRootCancelAsyncJobArgs = {
  input: AsyncJobCommandInput;
};


export type MutationRootClaimAsyncJobReconciliationsArgs = {
  input: ClaimAsyncJobsInput;
};


export type MutationRootClaimAsyncJobsArgs = {
  input: ClaimAsyncJobsInput;
};


export type MutationRootClaimMetricRollupDeltasArgs = {
  limit: Scalars['Int']['input'];
};


export type MutationRootClaimMetricSourceUnitsArgs = {
  input: ClaimMetricSourceUnitsInput;
};


export type MutationRootCompleteAsyncJobArgs = {
  input: CompleteAsyncJobInput;
};


export type MutationRootCompleteCitationRefreshArgs = {
  input: CompleteCitationRefreshInput;
};


export type MutationRootCompleteFileUploadArgs = {
  data: CompleteFileUpload;
};


export type MutationRootCompleteMetricImportArgs = {
  input: CompleteMetricImportInput;
};


export type MutationRootCompleteMetricRollupDeltasArgs = {
  input: CompleteMetricRollupDeltasInput;
};


export type MutationRootCreateAbstractArgs = {
  data: NewAbstract;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootCreateAdditionalResourceArgs = {
  data: NewAdditionalResource;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootCreateAffiliationArgs = {
  data: NewAffiliation;
};


export type MutationRootCreateAwardArgs = {
  data: NewAward;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootCreateBiographyArgs = {
  data: NewBiography;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootCreateBookReviewArgs = {
  data: NewBookReview;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootCreateContactArgs = {
  data: NewContact;
};


export type MutationRootCreateContributionArgs = {
  data: NewContribution;
};


export type MutationRootCreateContributorArgs = {
  data: NewContributor;
};


export type MutationRootCreateEndorsementArgs = {
  data: NewEndorsement;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootCreateFundingArgs = {
  data: NewFunding;
};


export type MutationRootCreateImprintArgs = {
  data: NewImprint;
};


export type MutationRootCreateInstitutionArgs = {
  data: NewInstitution;
};


export type MutationRootCreateIssueArgs = {
  data: NewIssue;
};


export type MutationRootCreateLanguageArgs = {
  data: NewLanguage;
};


export type MutationRootCreateLocationArgs = {
  data: NewLocation;
};


export type MutationRootCreateMetricMeasureArgs = {
  data: NewMetricMeasure;
};


export type MutationRootCreateMetricPlatformArgs = {
  data: NewMetricPlatform;
};


export type MutationRootCreateMetricPlatformMeasureArgs = {
  data: NewMetricPlatformMeasure;
};


export type MutationRootCreateMetricSourceArgs = {
  data: NewMetricSource;
};


export type MutationRootCreateMetricSourceAccountArgs = {
  data: NewMetricSourceAccount;
};


export type MutationRootCreatePriceArgs = {
  data: NewPrice;
};


export type MutationRootCreatePublicationArgs = {
  data: NewPublication;
};


export type MutationRootCreatePublisherArgs = {
  data: NewPublisher;
};


export type MutationRootCreateReferenceArgs = {
  data: NewReference;
};


export type MutationRootCreateSeriesArgs = {
  data: NewSeries;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootCreateSubjectArgs = {
  data: NewSubject;
};


export type MutationRootCreateTitleArgs = {
  data: NewTitle;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootCreateWorkArgs = {
  data: NewWork;
};


export type MutationRootCreateWorkFeaturedVideoArgs = {
  data: NewWorkFeaturedVideo;
};


export type MutationRootCreateWorkRelationArgs = {
  data: NewWorkRelation;
};


export type MutationRootDeleteAbstractArgs = {
  abstractId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteAccessibilityReportFileArgs = {
  publicationId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteAdditionalResourceArgs = {
  additionalResourceId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteAffiliationArgs = {
  affiliationId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteAwardArgs = {
  awardId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteBiographyArgs = {
  biographyId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteBookReviewArgs = {
  bookReviewId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteContactArgs = {
  contactId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteContributionArgs = {
  contributionId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteContributorArgs = {
  contributorId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteEndorsementArgs = {
  endorsementId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteFundingArgs = {
  fundingId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteImprintArgs = {
  imprintId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteInstitutionArgs = {
  institutionId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteIssueArgs = {
  issueId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteLanguageArgs = {
  languageId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteLocationArgs = {
  locationId: Scalars['Uuid']['input'];
};


export type MutationRootDeletePriceArgs = {
  priceId: Scalars['Uuid']['input'];
};


export type MutationRootDeletePublicationArgs = {
  publicationId: Scalars['Uuid']['input'];
};


export type MutationRootDeletePublisherArgs = {
  publisherId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteReferenceArgs = {
  referenceId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteSeriesArgs = {
  seriesId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteSubjectArgs = {
  subjectId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteTitleArgs = {
  titleId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteWorkArgs = {
  workId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteWorkFeaturedVideoArgs = {
  workFeaturedVideoId: Scalars['Uuid']['input'];
};


export type MutationRootDeleteWorkRelationArgs = {
  workRelationId: Scalars['Uuid']['input'];
};


export type MutationRootFailAsyncJobArgs = {
  input: FailAsyncJobInput;
};


export type MutationRootIngestMetricBatchArgs = {
  input: IngestMetricBatchInput;
};


export type MutationRootInitAccessibilityReportFileUploadArgs = {
  data: NewAccessibilityReportFileUpload;
};


export type MutationRootInitAdditionalResourceFileUploadArgs = {
  data: NewAdditionalResourceFileUpload;
};


export type MutationRootInitFrontcoverFileUploadArgs = {
  data: NewFrontcoverFileUpload;
};


export type MutationRootInitPublicationFileUploadArgs = {
  data: NewPublicationFileUpload;
};


export type MutationRootInitWorkFeaturedVideoFileUploadArgs = {
  data: NewWorkFeaturedVideoFileUpload;
};


export type MutationRootMarkAsyncJobEffectConfirmedArgs = {
  input: MarkAsyncJobEffectConfirmedInput;
};


export type MutationRootMarkAsyncJobEffectStartedArgs = {
  input: AsyncJobClaimInput;
};


export type MutationRootMetricRollupMonthRebuildRunArgs = {
  runId?: InputMaybe<Scalars['Uuid']['input']>;
};


export type MutationRootMoveAdditionalResourceArgs = {
  additionalResourceId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
};


export type MutationRootMoveAffiliationArgs = {
  affiliationId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
};


export type MutationRootMoveAwardArgs = {
  awardId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
};


export type MutationRootMoveBookReviewArgs = {
  bookReviewId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
};


export type MutationRootMoveContributionArgs = {
  contributionId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
};


export type MutationRootMoveEndorsementArgs = {
  endorsementId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
};


export type MutationRootMoveIssueArgs = {
  issueId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
};


export type MutationRootMoveReferenceArgs = {
  newOrdinal: Scalars['Int']['input'];
  referenceId: Scalars['Uuid']['input'];
};


export type MutationRootMoveSubjectArgs = {
  newOrdinal: Scalars['Int']['input'];
  subjectId: Scalars['Uuid']['input'];
};


export type MutationRootMoveWorkRelationArgs = {
  newOrdinal: Scalars['Int']['input'];
  workRelationId: Scalars['Uuid']['input'];
};


export type MutationRootRebuildMetricCoverageRunsArgs = {
  sourceAccountId: Scalars['Uuid']['input'];
};


export type MutationRootRebuildMetricRollupMonthsArgs = {
  input: RebuildMetricRollupMonthsInput;
};


export type MutationRootRecomputeMetricNativeMonthsArgs = {
  publisherId: Scalars['Uuid']['input'];
};


export type MutationRootReconcileMetricIdentifierQuarantineArgs = {
  limit: Scalars['Int']['input'];
};


export type MutationRootRedactAsyncJobDiagnosticsArgs = {
  input: AsyncJobCommandInput;
};


export type MutationRootReleaseAsyncJobArgs = {
  input: AsyncJobClaimInput;
};


export type MutationRootRenewAsyncJobLeaseArgs = {
  input: RenewAsyncJobLeaseInput;
};


export type MutationRootReplacePublisherServiceConfigurationArgs = {
  data: ReplacePublisherServiceConfigurationInput;
};


export type MutationRootResolveAsyncJobReconciliationArgs = {
  input: ResolveAsyncJobReconciliationInput;
};


export type MutationRootResolveAsyncJobReconciliationAsStaffArgs = {
  input: ResolveAsyncJobReconciliationAsStaffInput;
};


export type MutationRootRetryAsyncJobArgs = {
  input: AsyncJobCommandInput;
};


export type MutationRootSetPublisherCmsUrlArgs = {
  cmsUrl?: InputMaybe<Scalars['String']['input']>;
  publisherId: Scalars['Uuid']['input'];
};


export type MutationRootSetPublisherMetricsDashboardUrlArgs = {
  metricsDashboardUrl?: InputMaybe<Scalars['String']['input']>;
  publisherId: Scalars['Uuid']['input'];
};


export type MutationRootStartMetricRollupMonthRebuildArgs = {
  input: StartMetricRollupMonthRebuildInput;
};


export type MutationRootSubmitCitationBatchArgs = {
  input: SubmitCitationBatchInput;
};


export type MutationRootUpdateAbstractArgs = {
  data: PatchAbstract;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootUpdateAdditionalResourceArgs = {
  data: PatchAdditionalResource;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootUpdateAffiliationArgs = {
  data: PatchAffiliation;
};


export type MutationRootUpdateAwardArgs = {
  data: PatchAward;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootUpdateBiographyArgs = {
  data: PatchBiography;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootUpdateBookReviewArgs = {
  data: PatchBookReview;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootUpdateContactArgs = {
  data: PatchContact;
};


export type MutationRootUpdateContributionArgs = {
  data: PatchContribution;
};


export type MutationRootUpdateContributorArgs = {
  data: PatchContributor;
};


export type MutationRootUpdateEndorsementArgs = {
  data: PatchEndorsement;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootUpdateFundingArgs = {
  data: PatchFunding;
};


export type MutationRootUpdateImprintArgs = {
  data: PatchImprint;
};


export type MutationRootUpdateInstitutionArgs = {
  data: PatchInstitution;
};


export type MutationRootUpdateIssueArgs = {
  data: PatchIssue;
};


export type MutationRootUpdateLanguageArgs = {
  data: PatchLanguage;
};


export type MutationRootUpdateLocationArgs = {
  data: PatchLocation;
};


export type MutationRootUpdateMetricMeasureArgs = {
  data: PatchMetricMeasure;
};


export type MutationRootUpdateMetricPlatformArgs = {
  data: PatchMetricPlatform;
};


export type MutationRootUpdateMetricPlatformMeasureArgs = {
  data: PatchMetricPlatformMeasure;
};


export type MutationRootUpdateMetricSourceArgs = {
  data: PatchMetricSource;
};


export type MutationRootUpdateMetricSourceAccountArgs = {
  data: PatchMetricSourceAccount;
};


export type MutationRootUpdateMetricSourceAccountWindowArgs = {
  code: Scalars['String']['input'];
  succession?: InputMaybe<Scalars['String']['input']>;
  windowEnd?: InputMaybe<Scalars['Date']['input']>;
  windowStart?: InputMaybe<Scalars['Date']['input']>;
};


export type MutationRootUpdateMetricSourceCheckpointArgs = {
  input: UpdateMetricSourceCheckpointInput;
};


export type MutationRootUpdatePriceArgs = {
  data: PatchPrice;
};


export type MutationRootUpdatePublicationArgs = {
  data: PatchPublication;
};


export type MutationRootUpdatePublisherArgs = {
  data: PatchPublisher;
};


export type MutationRootUpdateReferenceArgs = {
  data: PatchReference;
};


export type MutationRootUpdateSeriesArgs = {
  data: PatchSeries;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootUpdateSubjectArgs = {
  data: PatchSubject;
};


export type MutationRootUpdateTitleArgs = {
  data: PatchTitle;
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type MutationRootUpdateWorkArgs = {
  data: PatchWork;
};


export type MutationRootUpdateWorkFeaturedVideoArgs = {
  data: PatchWorkFeaturedVideo;
};


export type MutationRootUpdateWorkRelationArgs = {
  data: PatchWorkRelation;
};


export type MutationRootVerifyMetricCoverageRunsArgs = {
  afterSourceAccountId?: InputMaybe<Scalars['Uuid']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type MutationRootWaitAsyncJobArgs = {
  input: WaitAsyncJobInput;
};

/** Set of values required to define a new work's abstract */
export type NewAbstract = {
  abstractType: AbstractType;
  canonical: Scalars['Boolean']['input'];
  content: Scalars['String']['input'];
  localeCode: LocaleCode;
  workId: Scalars['Uuid']['input'];
};

/** Input for starting an accessibility report upload for a publication. The report must be HTML ('text/html', extension 'html' or 'htm') or PDF ('application/pdf', extension 'pdf'); it is served with the declared MIME type. */
export type NewAccessibilityReportFileUpload = {
  /** File extension of the report: 'html', 'htm' or 'pdf' (case-insensitive). An 'htm' report is hosted under '.html'. */
  declaredExtension: Scalars['String']['input'];
  /** MIME type declared by the client; 'text/html' or 'application/pdf'. */
  declaredMimeType: Scalars['String']['input'];
  /** SHA-256 checksum of the file, hex-encoded. */
  declaredSha256: Scalars['String']['input'];
  /** Thoth ID of the publication this accessibility report describes. */
  publicationId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new additional resource linked to a work */
export type NewAdditionalResource = {
  attribution?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['Date']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  doi?: InputMaybe<Scalars['Doi']['input']>;
  handle?: InputMaybe<Scalars['String']['input']>;
  resourceOrdinal: Scalars['Int']['input'];
  resourceType: ResourceType;
  title: Scalars['String']['input'];
  url?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Input for starting an upload for an additional resource asset. */
export type NewAdditionalResourceFileUpload = {
  /** Thoth ID of the additional resource linked to this file. */
  additionalResourceId: Scalars['Uuid']['input'];
  /** File extension to use in the final canonical key, e.g. 'jpg', 'png', 'mp4', 'xlsx'. */
  declaredExtension: Scalars['String']['input'];
  /** MIME type declared by the client (used for validation and in the presigned URL). */
  declaredMimeType: Scalars['String']['input'];
  /** SHA-256 checksum of the file, hex-encoded. */
  declaredSha256: Scalars['String']['input'];
};

/** Set of values required to define a new association between a person and an institution for a specific contribution */
export type NewAffiliation = {
  affiliationOrdinal: Scalars['Int']['input'];
  contributionId: Scalars['Uuid']['input'];
  institutionId: Scalars['Uuid']['input'];
  position?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to define a new award linked to a work */
export type NewAward = {
  awardOrdinal: Scalars['Int']['input'];
  category?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<CountryCode>;
  jury?: InputMaybe<Scalars['String']['input']>;
  prizeStatement?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<AwardRole>;
  title: Scalars['String']['input'];
  url?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
  year?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to define a new work's biography */
export type NewBiography = {
  canonical: Scalars['Boolean']['input'];
  content: Scalars['String']['input'];
  contributionId: Scalars['Uuid']['input'];
  localeCode: LocaleCode;
};

/** Set of values required to define a new book review linked to a work */
export type NewBookReview = {
  authorName?: InputMaybe<Scalars['String']['input']>;
  doi?: InputMaybe<Scalars['Doi']['input']>;
  journalIssn?: InputMaybe<Scalars['String']['input']>;
  journalName?: InputMaybe<Scalars['String']['input']>;
  journalNumber?: InputMaybe<Scalars['String']['input']>;
  journalVolume?: InputMaybe<Scalars['String']['input']>;
  pageRange?: InputMaybe<Scalars['String']['input']>;
  reviewDate?: InputMaybe<Scalars['Date']['input']>;
  reviewOrdinal: Scalars['Int']['input'];
  reviewerInstitutionId?: InputMaybe<Scalars['Uuid']['input']>;
  reviewerOrcid?: InputMaybe<Scalars['Orcid']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new way of getting in touch with a publisher */
export type NewContact = {
  contactType: ContactType;
  email: Scalars['String']['input'];
  publisherId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new individual involvement in the production of a work */
export type NewContribution = {
  contributionOrdinal: Scalars['Int']['input'];
  contributionType: ContributionType;
  contributorId: Scalars['Uuid']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  fullName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  mainContribution: Scalars['Boolean']['input'];
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new individual involved in the production of works */
export type NewContributor = {
  firstName?: InputMaybe<Scalars['String']['input']>;
  fullName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  orcid?: InputMaybe<Scalars['Orcid']['input']>;
  website?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to define a new endorsement linked to a work */
export type NewEndorsement = {
  authorInstitutionId?: InputMaybe<Scalars['Uuid']['input']>;
  authorName: Scalars['String']['input'];
  authorOrcid?: InputMaybe<Scalars['Orcid']['input']>;
  authorRole?: InputMaybe<Scalars['String']['input']>;
  endorsementOrdinal: Scalars['Int']['input'];
  text?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Input for starting a front cover upload for a work. Front covers must be JPEG images: the declared MIME type must be 'image/jpeg' and the declared extension must be 'jpg' or 'jpeg'. The hosted cover is always stored under a canonical '.jpg' key. */
export type NewFrontcoverFileUpload = {
  /** File extension of the original file; must be 'jpg' or 'jpeg' (case-insensitive). The hosted object always uses the canonical '.jpg' extension. */
  declaredExtension: Scalars['String']['input'];
  /** MIME type declared by the client; must be 'image/jpeg'. */
  declaredMimeType: Scalars['String']['input'];
  /** SHA-256 checksum of the file, hex-encoded. */
  declaredSha256: Scalars['String']['input'];
  /** Thoth ID of the work this front cover belongs to. */
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new grant awarded for the publication of a work by an institution */
export type NewFunding = {
  grantNumber?: InputMaybe<Scalars['String']['input']>;
  institutionId: Scalars['Uuid']['input'];
  program?: InputMaybe<Scalars['String']['input']>;
  projectName?: InputMaybe<Scalars['String']['input']>;
  projectShortname?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new brand under which a publisher issues works */
export type NewImprint = {
  cdnDomain?: InputMaybe<Scalars['String']['input']>;
  cloudfrontDistId?: InputMaybe<Scalars['String']['input']>;
  crossmarkDoi?: InputMaybe<Scalars['Doi']['input']>;
  defaultCurrency?: InputMaybe<CurrencyCode>;
  defaultLocale?: InputMaybe<LocaleCode>;
  defaultPlace?: InputMaybe<Scalars['String']['input']>;
  imprintName: Scalars['String']['input'];
  imprintUrl?: InputMaybe<Scalars['String']['input']>;
  publisherId: Scalars['Uuid']['input'];
  s3Bucket?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to define a new organisation with which contributors may be affiliated or by which works may be funded */
export type NewInstitution = {
  countryCode?: InputMaybe<CountryCode>;
  institutionDoi?: InputMaybe<Scalars['Doi']['input']>;
  institutionName: Scalars['String']['input'];
  ror?: InputMaybe<Scalars['Ror']['input']>;
};

/** Set of values required to define a new work published as a number in a periodical */
export type NewIssue = {
  issueNumber?: InputMaybe<Scalars['Int']['input']>;
  issueOrdinal: Scalars['Int']['input'];
  seriesId: Scalars['Uuid']['input'];
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new description of a work's language */
export type NewLanguage = {
  languageCode: LanguageCode;
  languageRelation: LanguageRelation;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new location (such as a web shop or distribution platform) where a publication can be acquired or viewed */
export type NewLocation = {
  canonical: Scalars['Boolean']['input'];
  checksum?: InputMaybe<Scalars['String']['input']>;
  checksumAlgorithm?: InputMaybe<ChecksumAlgorithm>;
  fullTextUrl?: InputMaybe<Scalars['String']['input']>;
  landingPage?: InputMaybe<Scalars['String']['input']>;
  locationPlatform: LocationPlatform;
  publicationId: Scalars['Uuid']['input'];
};

/** Values for a metric measure to be created. Superuser only */
export type NewMetricMeasure = {
  additiveAcrossTime: Scalars['Boolean']['input'];
  additiveAcrossWorks: Scalars['Boolean']['input'];
  allowNegative: Scalars['Boolean']['input'];
  category: MetricMeasureCategory;
  code: Scalars['String']['input'];
  definition: Scalars['String']['input'];
  displayName: Scalars['String']['input'];
  enabled: Scalars['Boolean']['input'];
  methodologyVersion?: InputMaybe<Scalars['String']['input']>;
  publicVisibility: Scalars['Boolean']['input'];
  unit: MetricMeasureUnit;
};

/** Values for a metric platform to be created. Superuser only */
export type NewMetricPlatform = {
  code: Scalars['String']['input'];
  displayName: Scalars['String']['input'];
  enabled: Scalars['Boolean']['input'];
  ownershipClass: MetricPlatformOwnershipClass;
  publicDescription?: InputMaybe<Scalars['String']['input']>;
};

/** Values for a metric platform/measure mapping to be created, referencing the platform and measure by their stable codes. Superuser only */
export type NewMetricPlatformMeasure = {
  directCollection: Scalars['Boolean']['input'];
  enabled: Scalars['Boolean']['input'];
  measureCode: Scalars['String']['input'];
  platformCode: Scalars['String']['input'];
  supportedGrains: Array<MetricReportingGrain>;
  supportsCountry: Scalars['Boolean']['input'];
  supportsInstitution: Scalars['Boolean']['input'];
  supportsPublication: Scalars['Boolean']['input'];
};

/** Values for a metric source to be created. Superuser only. A DRIVER source requires a non-blank driverKey and every other acquisition type requires driverKey to be absent or null */
export type NewMetricSource = {
  acquisitionType: MetricSourceAcquisitionType;
  code: Scalars['String']['input'];
  defaultFinalizationDelayDays?: InputMaybe<Scalars['Int']['input']>;
  defaultLookbackDays?: InputMaybe<Scalars['Int']['input']>;
  driverKey?: InputMaybe<Scalars['String']['input']>;
  enabled: Scalars['Boolean']['input'];
};

/** Values for a metric source account to be created. Superuser only. The source and platform are named by their exact stable codes. A CLOUDFRONT_LEGACY_S3_V1 account requires expectedPublisherId to name an existing publisher; expectedPublisherId is immutable afterwards */
export type NewMetricSourceAccount = {
  code: Scalars['String']['input'];
  configuration: MetricSourceAccountConfigurationInput;
  enabled: Scalars['Boolean']['input'];
  expectedPublisherId?: InputMaybe<Scalars['Uuid']['input']>;
  externalKey: Scalars['String']['input'];
  platformCode: Scalars['String']['input'];
  sourceCode: Scalars['String']['input'];
  /** Succession label shared by accounts of one publisher and platform that collect one source of traffic: 1 to 64 lowercase letters, digits and single hyphens */
  succession?: InputMaybe<Scalars['String']['input']>;
  /** First day on which the account's coverage no longer counts, if bounded; it must be after windowStart */
  windowEnd?: InputMaybe<Scalars['Date']['input']>;
  /** First day on which the account's coverage counts, if bounded (MET-WP4-MONTH-01) */
  windowStart?: InputMaybe<Scalars['Date']['input']>;
};

/** Set of values required to define a new amount of money that a publication costs */
export type NewPrice = {
  currencyCode: CurrencyCode;
  publicationId: Scalars['Uuid']['input'];
  unitPrice: Scalars['Float']['input'];
};

/** Set of values required to define a new manifestation of a written text */
export type NewPublication = {
  accessibilityAdditionalStandard?: InputMaybe<AccessibilityStandard>;
  accessibilityException?: InputMaybe<AccessibilityException>;
  accessibilityReportUrl?: InputMaybe<Scalars['String']['input']>;
  accessibilityStandard?: InputMaybe<AccessibilityStandard>;
  depthIn?: InputMaybe<Scalars['Float']['input']>;
  depthMm?: InputMaybe<Scalars['Float']['input']>;
  heightIn?: InputMaybe<Scalars['Float']['input']>;
  heightMm?: InputMaybe<Scalars['Float']['input']>;
  isbn?: InputMaybe<Scalars['Isbn']['input']>;
  publicationType: PublicationType;
  weightG?: InputMaybe<Scalars['Float']['input']>;
  weightOz?: InputMaybe<Scalars['Float']['input']>;
  widthIn?: InputMaybe<Scalars['Float']['input']>;
  widthMm?: InputMaybe<Scalars['Float']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Input for starting a publication file upload (PDF, EPUB, XML, etc.). */
export type NewPublicationFileUpload = {
  /** File extension to use in the final canonical key, e.g. 'pdf', 'epub', 'xml'. */
  declaredExtension: Scalars['String']['input'];
  /** MIME type declared by the client (used for validation and in the presigned URL). */
  declaredMimeType: Scalars['String']['input'];
  /** SHA-256 checksum of the file, hex-encoded. */
  declaredSha256: Scalars['String']['input'];
  /** Thoth ID of the publication linked to this file. */
  publicationId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new organisation that produces and distributes works */
export type NewPublisher = {
  accessibilityReportUrl?: InputMaybe<Scalars['String']['input']>;
  accessibilityStatement?: InputMaybe<Scalars['String']['input']>;
  publisherName: Scalars['String']['input'];
  publisherShortname?: InputMaybe<Scalars['String']['input']>;
  publisherUrl?: InputMaybe<Scalars['String']['input']>;
  zitadelId?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to define a new citation to a written text */
export type NewReference = {
  articleTitle?: InputMaybe<Scalars['String']['input']>;
  author?: InputMaybe<Scalars['String']['input']>;
  componentNumber?: InputMaybe<Scalars['String']['input']>;
  doi?: InputMaybe<Scalars['Doi']['input']>;
  edition?: InputMaybe<Scalars['Int']['input']>;
  firstPage?: InputMaybe<Scalars['String']['input']>;
  isbn?: InputMaybe<Scalars['Isbn']['input']>;
  issn?: InputMaybe<Scalars['String']['input']>;
  issue?: InputMaybe<Scalars['String']['input']>;
  journalTitle?: InputMaybe<Scalars['String']['input']>;
  publicationDate?: InputMaybe<Scalars['Date']['input']>;
  referenceOrdinal: Scalars['Int']['input'];
  retrievalDate?: InputMaybe<Scalars['Date']['input']>;
  seriesTitle?: InputMaybe<Scalars['String']['input']>;
  standardDesignator?: InputMaybe<Scalars['String']['input']>;
  standardsBodyAcronym?: InputMaybe<Scalars['String']['input']>;
  standardsBodyName?: InputMaybe<Scalars['String']['input']>;
  unstructuredCitation?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  volume?: InputMaybe<Scalars['String']['input']>;
  volumeTitle?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new periodical of publications */
export type NewSeries = {
  imprintId: Scalars['Uuid']['input'];
  issnDigital?: InputMaybe<Scalars['String']['input']>;
  issnPrint?: InputMaybe<Scalars['String']['input']>;
  seriesCfpUrl?: InputMaybe<Scalars['String']['input']>;
  seriesDescription?: InputMaybe<Scalars['String']['input']>;
  seriesName: Scalars['String']['input'];
  seriesType: SeriesType;
  seriesUrl?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to define a new significant discipline or term related to a work */
export type NewSubject = {
  subjectCode: Scalars['String']['input'];
  subjectOrdinal: Scalars['Int']['input'];
  subjectType: SubjectType;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new work's title */
export type NewTitle = {
  canonical: Scalars['Boolean']['input'];
  fullTitle: Scalars['String']['input'];
  localeCode: LocaleCode;
  subtitle?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new written text that can be published */
export type NewWork = {
  audioCount?: InputMaybe<Scalars['Int']['input']>;
  bibliographyNote?: InputMaybe<Scalars['String']['input']>;
  copyrightHolder?: InputMaybe<Scalars['String']['input']>;
  coverCaption?: InputMaybe<Scalars['String']['input']>;
  coverUrl?: InputMaybe<Scalars['String']['input']>;
  doi?: InputMaybe<Scalars['Doi']['input']>;
  edition?: InputMaybe<Scalars['Int']['input']>;
  firstPage?: InputMaybe<Scalars['String']['input']>;
  generalNote?: InputMaybe<Scalars['String']['input']>;
  imageCount?: InputMaybe<Scalars['Int']['input']>;
  imprintId: Scalars['Uuid']['input'];
  landingPage?: InputMaybe<Scalars['String']['input']>;
  lastPage?: InputMaybe<Scalars['String']['input']>;
  lccn?: InputMaybe<Scalars['String']['input']>;
  license?: InputMaybe<Scalars['String']['input']>;
  oclc?: InputMaybe<Scalars['String']['input']>;
  pageBreakdown?: InputMaybe<Scalars['String']['input']>;
  pageCount?: InputMaybe<Scalars['Int']['input']>;
  pageInterval?: InputMaybe<Scalars['String']['input']>;
  place?: InputMaybe<Scalars['String']['input']>;
  publicationDate?: InputMaybe<Scalars['Date']['input']>;
  reference?: InputMaybe<Scalars['String']['input']>;
  resourcesDescription?: InputMaybe<Scalars['String']['input']>;
  tableCount?: InputMaybe<Scalars['Int']['input']>;
  toc?: InputMaybe<Scalars['String']['input']>;
  videoCount?: InputMaybe<Scalars['Int']['input']>;
  withdrawnDate?: InputMaybe<Scalars['Date']['input']>;
  workStatus: WorkStatus;
  workType: WorkType;
};

/** Set of values required to define a new featured video linked to a work */
export type NewWorkFeaturedVideo = {
  height: Scalars['Int']['input'];
  title: Scalars['String']['input'];
  url?: InputMaybe<Scalars['String']['input']>;
  width: Scalars['Int']['input'];
  workId: Scalars['Uuid']['input'];
};

/** Input for starting an upload for a work featured video. */
export type NewWorkFeaturedVideoFileUpload = {
  /** File extension to use in the final canonical key, e.g. 'mp4', 'webm', 'mov'. */
  declaredExtension: Scalars['String']['input'];
  /** MIME type declared by the client (used for validation and in the presigned URL). */
  declaredMimeType: Scalars['String']['input'];
  /** SHA-256 checksum of the file, hex-encoded. */
  declaredSha256: Scalars['String']['input'];
  /** Thoth ID of the work featured video linked to this file. */
  workFeaturedVideoId: Scalars['Uuid']['input'];
};

/** Set of values required to define a new relationship between two works */
export type NewWorkRelation = {
  relatedWorkId: Scalars['Uuid']['input'];
  relationOrdinal: Scalars['Int']['input'];
  relationType: RelationType;
  relatorWorkId: Scalars['Uuid']['input'];
};

/** One explicit thoth-normalized-metrics/1 coverage assertion */
export type NormalizedMetricCoverageAssertionInput = {
  /** Whether the coverage includes the country dimension */
  countryCoverage: Scalars['Boolean']['input'];
  /** Whether the coverage includes the institution dimension */
  institutionCoverage: Scalars['Boolean']['input'];
  /** Exact stable code of the measure */
  measureCode: Scalars['String']['input'];
  /** Optional note */
  notes?: InputMaybe<Scalars['String']['input']>;
  /** Exclusive end of the covered period */
  periodEnd: Scalars['Date']['input'];
  /** Start of the half-open covered period */
  periodStart: Scalars['Date']['input'];
  /** Exact stable code of the platform */
  platformCode: Scalars['String']['input'];
  /** Whether the period is completely covered */
  status: MetricCoverageStatus;
};

/** One thoth-normalized-metrics/1 observation */
export type NormalizedMetricObservationInput = {
  /** Uppercase ISO 3166-1 alpha-2 country code, if country-level */
  countryCode?: InputMaybe<Scalars['String']['input']>;
  /** ROR of the institution, if institution-level */
  institutionRor?: InputMaybe<Scalars['String']['input']>;
  /** Exact stable code of the measure */
  measureCode: Scalars['String']['input'];
  /** Methodology version of the value */
  methodologyVersion: Scalars['String']['input'];
  /** Exclusive end of the observation period */
  periodEnd: Scalars['Date']['input'];
  /** Start of the half-open observation period */
  periodStart: Scalars['Date']['input'];
  /** Exact stable code of the platform */
  platformCode: Scalars['String']['input'];
  /** ISBN-13 of the publication, if the observation is publication-level */
  publicationIsbn?: InputMaybe<Scalars['String']['input']>;
  /** Type of the publication, if the observation is publication-level */
  publicationType?: InputMaybe<PublicationType>;
  /** Reporting grain of the observation */
  reportingGrain: MetricReportingGrain;
  /** Exact stable code of the reporting source account */
  sourceAccountCode: Scalars['String']['input'];
  /** Source-side record identifier, if any */
  sourceRecordId?: InputMaybe<Scalars['String']['input']>;
  /** Non-negative source row number, if any */
  sourceRowNumber?: InputMaybe<Scalars['Int']['input']>;
  /** The value as a canonical base-10 signed 64-bit integer string */
  value: Scalars['String']['input'];
  /** DOI of the work */
  workDoi: Scalars['String']['input'];
};

/** Set of values required to update an existing work's abstract */
export type PatchAbstract = {
  abstractId: Scalars['Uuid']['input'];
  abstractType: AbstractType;
  canonical: Scalars['Boolean']['input'];
  content: Scalars['String']['input'];
  localeCode: LocaleCode;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing additional resource */
export type PatchAdditionalResource = {
  additionalResourceId: Scalars['Uuid']['input'];
  attribution?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['Date']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  doi?: InputMaybe<Scalars['Doi']['input']>;
  handle?: InputMaybe<Scalars['String']['input']>;
  resourceOrdinal: Scalars['Int']['input'];
  resourceType: ResourceType;
  title: Scalars['String']['input'];
  url?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing association between a person and an institution for a specific contribution */
export type PatchAffiliation = {
  affiliationId: Scalars['Uuid']['input'];
  affiliationOrdinal: Scalars['Int']['input'];
  contributionId: Scalars['Uuid']['input'];
  institutionId: Scalars['Uuid']['input'];
  position?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to update an existing award */
export type PatchAward = {
  awardId: Scalars['Uuid']['input'];
  awardOrdinal: Scalars['Int']['input'];
  category?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<CountryCode>;
  jury?: InputMaybe<Scalars['String']['input']>;
  prizeStatement?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<AwardRole>;
  title: Scalars['String']['input'];
  url?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
  year?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to update an existing work's biography */
export type PatchBiography = {
  biographyId: Scalars['Uuid']['input'];
  canonical: Scalars['Boolean']['input'];
  content: Scalars['String']['input'];
  contributionId: Scalars['Uuid']['input'];
  localeCode: LocaleCode;
};

/** Set of values required to update an existing book review */
export type PatchBookReview = {
  authorName?: InputMaybe<Scalars['String']['input']>;
  bookReviewId: Scalars['Uuid']['input'];
  doi?: InputMaybe<Scalars['Doi']['input']>;
  journalIssn?: InputMaybe<Scalars['String']['input']>;
  journalName?: InputMaybe<Scalars['String']['input']>;
  journalNumber?: InputMaybe<Scalars['String']['input']>;
  journalVolume?: InputMaybe<Scalars['String']['input']>;
  pageRange?: InputMaybe<Scalars['String']['input']>;
  reviewDate?: InputMaybe<Scalars['Date']['input']>;
  reviewOrdinal: Scalars['Int']['input'];
  reviewerInstitutionId?: InputMaybe<Scalars['Uuid']['input']>;
  reviewerOrcid?: InputMaybe<Scalars['Orcid']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing way of getting in touch with a publisher */
export type PatchContact = {
  contactId: Scalars['Uuid']['input'];
  contactType: ContactType;
  email: Scalars['String']['input'];
  publisherId: Scalars['Uuid']['input'];
};

/** Set of values required to update an individual involvement in the production of a work */
export type PatchContribution = {
  contributionId: Scalars['Uuid']['input'];
  contributionOrdinal: Scalars['Int']['input'];
  contributionType: ContributionType;
  contributorId: Scalars['Uuid']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  fullName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  mainContribution: Scalars['Boolean']['input'];
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing individual involved in the production of works */
export type PatchContributor = {
  contributorId: Scalars['Uuid']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  fullName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  orcid?: InputMaybe<Scalars['Orcid']['input']>;
  website?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to update an existing endorsement */
export type PatchEndorsement = {
  authorInstitutionId?: InputMaybe<Scalars['Uuid']['input']>;
  authorName: Scalars['String']['input'];
  authorOrcid?: InputMaybe<Scalars['Orcid']['input']>;
  authorRole?: InputMaybe<Scalars['String']['input']>;
  endorsementId: Scalars['Uuid']['input'];
  endorsementOrdinal: Scalars['Int']['input'];
  text?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing grant awarded for the publication of a work by an institution */
export type PatchFunding = {
  fundingId: Scalars['Uuid']['input'];
  grantNumber?: InputMaybe<Scalars['String']['input']>;
  institutionId: Scalars['Uuid']['input'];
  program?: InputMaybe<Scalars['String']['input']>;
  projectName?: InputMaybe<Scalars['String']['input']>;
  projectShortname?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing brand under which a publisher issues works */
export type PatchImprint = {
  cdnDomain?: InputMaybe<Scalars['String']['input']>;
  cloudfrontDistId?: InputMaybe<Scalars['String']['input']>;
  crossmarkDoi?: InputMaybe<Scalars['Doi']['input']>;
  defaultCurrency?: InputMaybe<CurrencyCode>;
  defaultLocale?: InputMaybe<LocaleCode>;
  defaultPlace?: InputMaybe<Scalars['String']['input']>;
  imprintId: Scalars['Uuid']['input'];
  imprintName: Scalars['String']['input'];
  imprintUrl?: InputMaybe<Scalars['String']['input']>;
  publisherId: Scalars['Uuid']['input'];
  s3Bucket?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to update an existing organisation with which contributors may be affiliated or by which works may be funded */
export type PatchInstitution = {
  countryCode?: InputMaybe<CountryCode>;
  institutionDoi?: InputMaybe<Scalars['Doi']['input']>;
  institutionId: Scalars['Uuid']['input'];
  institutionName: Scalars['String']['input'];
  ror?: InputMaybe<Scalars['Ror']['input']>;
  /** Status of the ROR record named by `ror`. Omit unless the caller holds `ROR_SYNC_SERVICE` or `SUPERUSER`. A caller without either that sends a value differing from the stored one is denied the whole update; some clients, such as `graphql_client`, send an unset optional field as an explicit null, which is such a value when a successor is stored. */
  rorStatus?: InputMaybe<RorStatus>;
  /** ROR ID of the single successor that ROR lists for an inactive or withdrawn record. Omit unless the caller holds `ROR_SYNC_SERVICE` or `SUPERUSER`. A caller without either that sends a value differing from the stored one is denied the whole update; some clients, such as `graphql_client`, send an unset optional field as an explicit null, which is such a value when a successor is stored. */
  rorSuccessor?: InputMaybe<Scalars['Ror']['input']>;
};

/** Set of values required to update an existing work published as a number in a periodical */
export type PatchIssue = {
  issueId: Scalars['Uuid']['input'];
  issueNumber?: InputMaybe<Scalars['Int']['input']>;
  issueOrdinal: Scalars['Int']['input'];
  seriesId: Scalars['Uuid']['input'];
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing description of a work's language */
export type PatchLanguage = {
  languageCode: LanguageCode;
  languageId: Scalars['Uuid']['input'];
  languageRelation: LanguageRelation;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing location (such as a web shop or distribution platform) where a publication can be acquired or viewed */
export type PatchLocation = {
  canonical: Scalars['Boolean']['input'];
  checksum?: InputMaybe<Scalars['String']['input']>;
  checksumAlgorithm?: InputMaybe<ChecksumAlgorithm>;
  fullTextUrl?: InputMaybe<Scalars['String']['input']>;
  landingPage?: InputMaybe<Scalars['String']['input']>;
  locationId: Scalars['Uuid']['input'];
  locationPlatform: LocationPlatform;
  publicationId: Scalars['Uuid']['input'];
};

/** Complete replacement of a metric measure's mutable values, selected by its stable code. Superuser only. This is a replacement, not a partial patch: an omitted or null methodologyVersion stores SQL NULL. The code, category, unit, allowNegative, additiveAcrossTime and additiveAcrossWorks values cannot be changed */
export type PatchMetricMeasure = {
  code: Scalars['String']['input'];
  definition: Scalars['String']['input'];
  displayName: Scalars['String']['input'];
  enabled: Scalars['Boolean']['input'];
  methodologyVersion?: InputMaybe<Scalars['String']['input']>;
  publicVisibility: Scalars['Boolean']['input'];
};

/** Complete replacement of a metric platform's mutable values, selected by its stable code. Superuser only. This is a replacement, not a partial patch: an omitted or null publicDescription stores SQL NULL. The code and ownershipClass cannot be changed */
export type PatchMetricPlatform = {
  code: Scalars['String']['input'];
  displayName: Scalars['String']['input'];
  enabled: Scalars['Boolean']['input'];
  publicDescription?: InputMaybe<Scalars['String']['input']>;
};

/** Complete replacement of a metric platform/measure mapping's mutable values, selected by the stable platform and measure codes. Superuser only. This is a replacement, not a partial patch. The mapped platform and measure cannot be changed */
export type PatchMetricPlatformMeasure = {
  directCollection: Scalars['Boolean']['input'];
  enabled: Scalars['Boolean']['input'];
  measureCode: Scalars['String']['input'];
  platformCode: Scalars['String']['input'];
  supportedGrains: Array<MetricReportingGrain>;
  supportsCountry: Scalars['Boolean']['input'];
  supportsInstitution: Scalars['Boolean']['input'];
  supportsPublication: Scalars['Boolean']['input'];
};

/** Complete replacement of a metric source's mutable values, selected by its stable code. Superuser only. This is a replacement, not a partial patch: an omitted or null day default stores SQL NULL. The code, acquisitionType and driverKey cannot be changed */
export type PatchMetricSource = {
  code: Scalars['String']['input'];
  defaultFinalizationDelayDays?: InputMaybe<Scalars['Int']['input']>;
  defaultLookbackDays?: InputMaybe<Scalars['Int']['input']>;
  enabled: Scalars['Boolean']['input'];
};

/** Complete replacement of a metric source account's mutable values, selected by its stable code. Superuser only. Exactly configuration and enabled are replaced; the code, source, platform, externalKey and expectedPublisherId cannot be changed */
export type PatchMetricSourceAccount = {
  code: Scalars['String']['input'];
  configuration: MetricSourceAccountConfigurationInput;
  enabled: Scalars['Boolean']['input'];
};

/** Set of values required to update an existing amount of money that a publication costs */
export type PatchPrice = {
  currencyCode: CurrencyCode;
  priceId: Scalars['Uuid']['input'];
  publicationId: Scalars['Uuid']['input'];
  unitPrice: Scalars['Float']['input'];
};

/** Set of values required to update an existing manifestation of a written text */
export type PatchPublication = {
  accessibilityAdditionalStandard?: InputMaybe<AccessibilityStandard>;
  accessibilityException?: InputMaybe<AccessibilityException>;
  accessibilityReportUrl?: InputMaybe<Scalars['String']['input']>;
  accessibilityStandard?: InputMaybe<AccessibilityStandard>;
  depthIn?: InputMaybe<Scalars['Float']['input']>;
  depthMm?: InputMaybe<Scalars['Float']['input']>;
  heightIn?: InputMaybe<Scalars['Float']['input']>;
  heightMm?: InputMaybe<Scalars['Float']['input']>;
  isbn?: InputMaybe<Scalars['Isbn']['input']>;
  publicationId: Scalars['Uuid']['input'];
  publicationType: PublicationType;
  weightG?: InputMaybe<Scalars['Float']['input']>;
  weightOz?: InputMaybe<Scalars['Float']['input']>;
  widthIn?: InputMaybe<Scalars['Float']['input']>;
  widthMm?: InputMaybe<Scalars['Float']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing organisation that produces and distributes works */
export type PatchPublisher = {
  accessibilityReportUrl?: InputMaybe<Scalars['String']['input']>;
  accessibilityStatement?: InputMaybe<Scalars['String']['input']>;
  publisherId: Scalars['Uuid']['input'];
  publisherName: Scalars['String']['input'];
  publisherShortname?: InputMaybe<Scalars['String']['input']>;
  publisherUrl?: InputMaybe<Scalars['String']['input']>;
  zitadelId?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to update an existing citation to a written text */
export type PatchReference = {
  articleTitle?: InputMaybe<Scalars['String']['input']>;
  author?: InputMaybe<Scalars['String']['input']>;
  componentNumber?: InputMaybe<Scalars['String']['input']>;
  doi?: InputMaybe<Scalars['Doi']['input']>;
  edition?: InputMaybe<Scalars['Int']['input']>;
  firstPage?: InputMaybe<Scalars['String']['input']>;
  isbn?: InputMaybe<Scalars['Isbn']['input']>;
  issn?: InputMaybe<Scalars['String']['input']>;
  issue?: InputMaybe<Scalars['String']['input']>;
  journalTitle?: InputMaybe<Scalars['String']['input']>;
  publicationDate?: InputMaybe<Scalars['Date']['input']>;
  referenceId: Scalars['Uuid']['input'];
  referenceOrdinal: Scalars['Int']['input'];
  retrievalDate?: InputMaybe<Scalars['Date']['input']>;
  seriesTitle?: InputMaybe<Scalars['String']['input']>;
  standardDesignator?: InputMaybe<Scalars['String']['input']>;
  standardsBodyAcronym?: InputMaybe<Scalars['String']['input']>;
  standardsBodyName?: InputMaybe<Scalars['String']['input']>;
  unstructuredCitation?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  volume?: InputMaybe<Scalars['String']['input']>;
  volumeTitle?: InputMaybe<Scalars['String']['input']>;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing periodical of publications */
export type PatchSeries = {
  imprintId: Scalars['Uuid']['input'];
  issnDigital?: InputMaybe<Scalars['String']['input']>;
  issnPrint?: InputMaybe<Scalars['String']['input']>;
  seriesCfpUrl?: InputMaybe<Scalars['String']['input']>;
  seriesDescription?: InputMaybe<Scalars['String']['input']>;
  seriesId: Scalars['Uuid']['input'];
  seriesName: Scalars['String']['input'];
  seriesType: SeriesType;
  seriesUrl?: InputMaybe<Scalars['String']['input']>;
};

/** Set of values required to update an existing significant discipline or term related to a work */
export type PatchSubject = {
  subjectCode: Scalars['String']['input'];
  subjectId: Scalars['Uuid']['input'];
  subjectOrdinal: Scalars['Int']['input'];
  subjectType: SubjectType;
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing work's title */
export type PatchTitle = {
  canonical: Scalars['Boolean']['input'];
  fullTitle: Scalars['String']['input'];
  localeCode: LocaleCode;
  subtitle?: InputMaybe<Scalars['String']['input']>;
  title: Scalars['String']['input'];
  titleId: Scalars['Uuid']['input'];
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing written text that can be published */
export type PatchWork = {
  audioCount?: InputMaybe<Scalars['Int']['input']>;
  bibliographyNote?: InputMaybe<Scalars['String']['input']>;
  copyrightHolder?: InputMaybe<Scalars['String']['input']>;
  coverCaption?: InputMaybe<Scalars['String']['input']>;
  coverUrl?: InputMaybe<Scalars['String']['input']>;
  doi?: InputMaybe<Scalars['Doi']['input']>;
  edition?: InputMaybe<Scalars['Int']['input']>;
  firstPage?: InputMaybe<Scalars['String']['input']>;
  generalNote?: InputMaybe<Scalars['String']['input']>;
  imageCount?: InputMaybe<Scalars['Int']['input']>;
  imprintId: Scalars['Uuid']['input'];
  landingPage?: InputMaybe<Scalars['String']['input']>;
  lastPage?: InputMaybe<Scalars['String']['input']>;
  lccn?: InputMaybe<Scalars['String']['input']>;
  license?: InputMaybe<Scalars['String']['input']>;
  oclc?: InputMaybe<Scalars['String']['input']>;
  pageBreakdown?: InputMaybe<Scalars['String']['input']>;
  pageCount?: InputMaybe<Scalars['Int']['input']>;
  pageInterval?: InputMaybe<Scalars['String']['input']>;
  place?: InputMaybe<Scalars['String']['input']>;
  publicationDate?: InputMaybe<Scalars['Date']['input']>;
  reference?: InputMaybe<Scalars['String']['input']>;
  resourcesDescription?: InputMaybe<Scalars['String']['input']>;
  tableCount?: InputMaybe<Scalars['Int']['input']>;
  toc?: InputMaybe<Scalars['String']['input']>;
  videoCount?: InputMaybe<Scalars['Int']['input']>;
  withdrawnDate?: InputMaybe<Scalars['Date']['input']>;
  workId: Scalars['Uuid']['input'];
  workStatus: WorkStatus;
  workType: WorkType;
};

/** Set of values required to update an existing featured video */
export type PatchWorkFeaturedVideo = {
  height: Scalars['Int']['input'];
  title: Scalars['String']['input'];
  url?: InputMaybe<Scalars['String']['input']>;
  width: Scalars['Int']['input'];
  workFeaturedVideoId: Scalars['Uuid']['input'];
  workId: Scalars['Uuid']['input'];
};

/** Set of values required to update an existing relationship between two works */
export type PatchWorkRelation = {
  relatedWorkId: Scalars['Uuid']['input'];
  relationOrdinal: Scalars['Int']['input'];
  relationType: RelationType;
  relatorWorkId: Scalars['Uuid']['input'];
  workRelationId: Scalars['Uuid']['input'];
};

/** The amount of money, in any currency, that a publication costs. */
export type Price = {
  __typename?: 'Price';
  /** Date and time at which the price record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Three-letter ISO 4217 code representing the currency used in this price */
  currencyCode: CurrencyCode;
  /** Thoth ID of the price */
  priceId: Scalars['Uuid']['output'];
  /** Get the publication linked to this price */
  publication: Publication;
  /** Thoth ID of the publication linked to this price */
  publicationId: Scalars['Uuid']['output'];
  /** Value of the publication in the specified currency */
  unitPrice: Scalars['Float']['output'];
  /** Date and time at which the price record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
};

/** Field to use when sorting prices list */
export enum PriceField {
  CreatedAt = 'CREATED_AT',
  CurrencyCode = 'CURRENCY_CODE',
  PriceId = 'PRICE_ID',
  PublicationId = 'PUBLICATION_ID',
  UnitPrice = 'UNIT_PRICE',
  UpdatedAt = 'UPDATED_AT'
}

/** Field and order to use when sorting prices list */
export type PriceOrderBy = {
  direction: Direction;
  field: PriceField;
};

/** A manifestation of a written text */
export type Publication = {
  __typename?: 'Publication';
  /** EPUB- or PDF-specific standard accessibility level met by this publication, if applicable */
  accessibilityAdditionalStandard?: Maybe<AccessibilityStandard>;
  /** Reason for this publication not being required to comply with accessibility standards (if any) */
  accessibilityException?: Maybe<AccessibilityException>;
  /** Get the accessibility report hosted on the publisher's CDN for this publication, if one was uploaded */
  accessibilityReportFile?: Maybe<File>;
  /** Link to a web page showing detailed accessibility information for this publication */
  accessibilityReportUrl?: Maybe<Scalars['String']['output']>;
  /** WCAG standard accessibility level met by this publication (if any) */
  accessibilityStandard?: Maybe<AccessibilityStandard>;
  /** Date and time at which the publication record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Depth of the physical Publication (in mm, cm or in) (only applicable to non-Chapter Paperbacks and Hardbacks) */
  depth?: Maybe<Scalars['Float']['output']>;
  /** Get the publication file for this publication */
  file?: Maybe<File>;
  /** Height of the physical Publication (in mm, cm or in) (only applicable to non-Chapter Paperbacks and Hardbacks) */
  height?: Maybe<Scalars['Float']['output']>;
  /** International Standard Book Number of the publication, in ISBN-13 format */
  isbn?: Maybe<Scalars['Isbn']['output']>;
  /** Get locations linked to this publication */
  locations: Array<Location>;
  /** Get prices linked to this publication */
  prices: Array<Price>;
  /** Thoth ID of the publication */
  publicationId: Scalars['Uuid']['output'];
  /** Format of this publication */
  publicationType: PublicationType;
  /** Date and time at which the publication record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Weight of the physical Publication (in g or oz) (only applicable to non-Chapter Paperbacks and Hardbacks) */
  weight?: Maybe<Scalars['Float']['output']>;
  /** Width of the physical Publication (in mm, cm or in) (only applicable to non-Chapter Paperbacks and Hardbacks) */
  width?: Maybe<Scalars['Float']['output']>;
  /** Get the work to which this publication belongs */
  work: Work;
  /** Thoth ID of the work to which this publication belongs */
  workId: Scalars['Uuid']['output'];
};


/** A manifestation of a written text */
export type PublicationDepthArgs = {
  units: LengthUnit;
};


/** A manifestation of a written text */
export type PublicationHeightArgs = {
  units: LengthUnit;
};


/** A manifestation of a written text */
export type PublicationLocationsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  locationPlatforms?: InputMaybe<Array<LocationPlatform>>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<LocationOrderBy>;
};


/** A manifestation of a written text */
export type PublicationPricesArgs = {
  currencyCodes?: InputMaybe<Array<CurrencyCode>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<PriceOrderBy>;
};


/** A manifestation of a written text */
export type PublicationWeightArgs = {
  units: WeightUnit;
};


/** A manifestation of a written text */
export type PublicationWidthArgs = {
  units: LengthUnit;
};

/** Field to use when sorting publications list */
export enum PublicationField {
  AccessibilityAdditionalStandard = 'ACCESSIBILITY_ADDITIONAL_STANDARD',
  AccessibilityException = 'ACCESSIBILITY_EXCEPTION',
  AccessibilityReportUrl = 'ACCESSIBILITY_REPORT_URL',
  AccessibilityStandard = 'ACCESSIBILITY_STANDARD',
  CreatedAt = 'CREATED_AT',
  DepthIn = 'DEPTH_IN',
  DepthMm = 'DEPTH_MM',
  HeightIn = 'HEIGHT_IN',
  HeightMm = 'HEIGHT_MM',
  Isbn = 'ISBN',
  PublicationId = 'PUBLICATION_ID',
  PublicationType = 'PUBLICATION_TYPE',
  UpdatedAt = 'UPDATED_AT',
  WeightG = 'WEIGHT_G',
  WeightOz = 'WEIGHT_OZ',
  WidthIn = 'WIDTH_IN',
  WidthMm = 'WIDTH_MM',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting publications list */
export type PublicationOrderBy = {
  direction: Direction;
  field: PublicationField;
};

/** Format of a publication */
export enum PublicationType {
  /** Kindle version 8 (.azw3) ebook format */
  Azw3 = 'AZW3',
  /** Microsoft Word (.docx) ebook format */
  Docx = 'DOCX',
  /** Epub ebook format */
  Epub = 'EPUB',
  /** FictionBook (.fb2, .fb3, .fbz) ebook format */
  FictionBook = 'FICTION_BOOK',
  /** Hardback print format */
  Hardback = 'HARDBACK',
  /** HTML ebook format */
  Html = 'HTML',
  /** Mobipocket (.mobi) ebook format */
  Mobi = 'MOBI',
  /** MP3 audiobook format */
  Mp3 = 'MP3',
  /** Paperback print format */
  Paperback = 'PAPERBACK',
  /** PDF ebook format */
  Pdf = 'PDF',
  /** WAV audiobook format */
  Wav = 'WAV',
  /** XML ebook format */
  Xml = 'XML'
}

/** An organisation that produces and distributes written texts. */
export type Publisher = {
  __typename?: 'Publisher';
  /** URL of the publisher's report on the accessibility of its texts for readers with impairments */
  accessibilityReportUrl?: Maybe<Scalars['String']['output']>;
  /** Statement from the publisher on the accessibility of its texts for readers with impairments */
  accessibilityStatement?: Maybe<Scalars['String']['output']>;
  /** URL of the publisher's CMS, if one is set. Set by superusers only. Independent of the subscription package; consumers decide for which packages to show it */
  cmsUrl?: Maybe<Scalars['String']['output']>;
  /** Get contacts linked to this publisher */
  contacts: Array<Contact>;
  /** Date and time at which the publisher record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Get the distribution platforms currently enabled for this publisher. Retained disabled assignments are excluded */
  distributionPlatforms: Array<PublisherDistributionPlatformAssignment>;
  /** Get imprints linked to this publisher */
  imprints: Array<Imprint>;
  /** Public URL of the publisher's metrics dashboard, if one is set. Set by superusers only. A publisher may hold a URL whatever its package; holding one grants no access to metrics features, which come from the subscription package alone */
  metricsDashboardUrl?: Maybe<Scalars['String']['output']>;
  /** Thoth ID of the publisher */
  publisherId: Scalars['Uuid']['output'];
  /** Name of the publisher */
  publisherName: Scalars['String']['output'];
  /** Short name of the publisher, if any (e.g. an abbreviation) */
  publisherShortname?: Maybe<Scalars['String']['output']>;
  /** URL of the publisher's website */
  publisherUrl?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the publisher record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Zitadel organisation ID associated with the publisher */
  zitadelId?: Maybe<Scalars['String']['output']>;
};


/** An organisation that produces and distributes written texts. */
export type PublisherContactsArgs = {
  contactTypes?: InputMaybe<Array<ContactType>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ContactOrderBy>;
};


/** An organisation that produces and distributes written texts. */
export type PublisherImprintsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ImprintOrderBy>;
};

/** Capability that a subscription package may grant to a publisher. A capability permits a feature but does not configure or activate it */
export enum PublisherCapability {
  /** Thoth-managed drivers may collect and retain canonical metrics when a source account and platform/measure configuration are enabled */
  MetricsCollect = 'METRICS_COLLECT',
  /** A Thoth-owned authenticated service may serve publisher dashboard metrics */
  MetricsDashboard = 'METRICS_DASHBOARD',
  /** Publisher users may submit approved publisher-controlled usage or sales reports */
  MetricsImport = 'METRICS_IMPORT',
  /** Eligible finalized canonical metrics may create and deliver OPERAS export claims */
  MetricsOperasExport = 'METRICS_OPERAS_EXPORT',
  /** Thoth may serve bounded, public, work-level widget metrics for this publisher's works to anonymous callers through the public API */
  MetricsWidget = 'METRICS_WIDGET',
  /** Publisher works may be considered for OAI-PMH after work-level open-licence and lifecycle checks */
  OaiPmh = 'OAI_PMH'
}

export type PublisherContext = {
  __typename?: 'PublisherContext';
  permissions: PublisherPermissions;
  publisher: Publisher;
};

/** An enabled assignment of a publisher to a distribution platform. */
export type PublisherDistributionPlatformAssignment = {
  __typename?: 'PublisherDistributionPlatformAssignment';
  /** Date and time at which the platform's current activation for this publisher began */
  enabledAt: Scalars['Timestamp']['output'];
  /** Distribution platform enabled for the publisher */
  platform: DistributionPlatform;
};

/** Field to use when sorting publishers list */
export enum PublisherField {
  AccessibilityReportUrl = 'ACCESSIBILITY_REPORT_URL',
  AccessibilityStatement = 'ACCESSIBILITY_STATEMENT',
  CreatedAt = 'CREATED_AT',
  PublisherId = 'PUBLISHER_ID',
  PublisherName = 'PUBLISHER_NAME',
  PublisherShortname = 'PUBLISHER_SHORTNAME',
  PublisherUrl = 'PUBLISHER_URL',
  UpdatedAt = 'UPDATED_AT',
  ZitadelId = 'ZITADEL_ID'
}

/** Field and order to use when sorting publishers list */
export type PublisherOrderBy = {
  direction: Direction;
  field: PublisherField;
};

export type PublisherPermissions = {
  __typename?: 'PublisherPermissions';
  cdnWrite: Scalars['Boolean']['output'];
  publisherAdmin: Scalars['Boolean']['output'];
  workLifecycle: Scalars['Boolean']['output'];
};

/** The desired service configuration of one publisher. */
export type PublisherServiceConfiguration = {
  __typename?: 'PublisherServiceConfiguration';
  /** Capabilities the current subscription package grants this publisher, in canonical capability order. Derived from the package; a capability permits a feature but does not configure or activate it */
  effectiveCapabilities: Array<PublisherCapability>;
  /** Distribution platforms currently enabled for the publisher, in canonical platform order */
  enabledDistributionPlatforms: Array<PublisherDistributionPlatformAssignment>;
  /** The publisher this configuration belongs to */
  publisher: Publisher;
  /** Subscription package currently assigned to the publisher */
  subscriptionPackage: ThothPackage;
  /** Version token of this configuration; supply it as expectedUpdatedAt to replace the configuration */
  updatedAt: Scalars['Timestamp']['output'];
};

/** Metadata of one recorded service-configuration change. The before and after states themselves are not exposed. */
export type PublisherServiceConfigurationChange = {
  __typename?: 'PublisherServiceConfigurationChange';
  /** Identity that made the change: the account identifier for SUPERUSER_API, or the authorized control identity for a controlled backfill */
  actor: Scalars['String']['output'];
  /** When the change was committed */
  changedAt: Scalars['Timestamp']['output'];
  /** How the change entered the system */
  source: PublisherServiceConfigurationSource;
};

/** How a recorded service-configuration change entered the system */
export enum PublisherServiceConfigurationSource {
  /** A separately approved controlled historical backfill; the actor is the authorized control identity */
  MigrationBackfill = 'MIGRATION_BACKFILL',
  /** A committed superuser replacePublisherServiceConfiguration call; the actor is the authenticated account identifier */
  SuperuserApi = 'SUPERUSER_API'
}

/** A publisher's service configuration together with its latest change metadata. */
export type PublisherServiceConfigurationSummary = {
  __typename?: 'PublisherServiceConfigurationSummary';
  /** The publisher's desired service configuration */
  configuration: PublisherServiceConfiguration;
  /** Metadata of the most recent recorded configuration change, or null if none has been recorded */
  lastChange?: Maybe<PublisherServiceConfigurationChange>;
};

export type QueryRoot = {
  __typename?: 'QueryRoot';
  /** Query an abstract by its ID */
  abstract: Abstract;
  /** Query the full list of abstracts */
  abstracts: Array<Abstract>;
  /** Query a single additional resource using its ID */
  additionalResource: WorkResource;
  /** Get the total number of additional resources */
  additionalResourceCount: Scalars['Int']['output'];
  /** Query the full list of additional resources */
  additionalResources: Array<WorkResource>;
  /** Query a single affiliation using its ID */
  affiliation: Affiliation;
  /** Get the total number of affiliations */
  affiliationCount: Scalars['Int']['output'];
  /** Query the full list of affiliations */
  affiliations: Array<Affiliation>;
  /** One async job with its attempts and status changes. Superuser only. No claim token is returned */
  asyncJob: AsyncJobDetail;
  /** When each executor last polled, claimed and renewed a lease, per executor name, identity and kind. Superuser only */
  asyncJobExecutorActivity: Array<AsyncJobExecutorActivity>;
  /** The operational signals of each requested kind, or of every kind present in this server's registry or in the job table. Superuser only */
  asyncJobKindSignals: Array<AsyncJobKindSignals>;
  /** The applied evidence of a claimed job's targets, ascending by key, for the executor to check before any write. Requires the DISSEMINATION_WORKER role and the job's current claim token */
  asyncJobTargetState: Array<AsyncJobTargetState>;
  /** Async jobs, newest first, a page at a time. Superuser only. No claim token is returned, and attempts and status changes are read one job at a time through asyncJob */
  asyncJobs: Array<AsyncJob>;
  /** Query a single award using its ID */
  award: Award;
  /** Get the total number of awards */
  awardCount: Scalars['Int']['output'];
  /** Query the full list of awards */
  awards: Array<Award>;
  /** Query biographies by work ID */
  biographies: Array<Biography>;
  /** Query an biography by it's ID */
  biography: Biography;
  /** Query a single book using its DOI */
  bookByDoi: Work;
  /** Get the total number of books (a subset of the total number of works) */
  bookCount: Scalars['Int']['output'];
  /** Query a single book review using its ID */
  bookReview: BookReview;
  /** Get the total number of book reviews */
  bookReviewCount: Scalars['Int']['output'];
  /** Query the full list of book reviews */
  bookReviews: Array<BookReview>;
  /** Query the full list of books (a subset of the full list of works) */
  books: Array<Work>;
  /** Query a single chapter using its DOI */
  chapterByDoi: Work;
  /** Get the total number of chapters (a subset of the total number of works) */
  chapterCount: Scalars['Int']['output'];
  /** Query the full list of chapters (a subset of the full list of works) */
  chapters: Array<Work>;
  /** The next works of the claimed publisher to look up for a running citation refresh. Requires the METRICS_INGEST_SERVICE role. Works have a DOI, are not withdrawn or cancelled and were not looked up in the last seven days; a work submitted in this refresh is never returned again. `done` is true when nothing qualifying remains or the claim's cap of 400 works is reached. */
  citationRefreshWorks: CitationRefreshWorksPage;
  /** Query a single contact using its ID */
  contact: Contact;
  /** Get the total number of contacts */
  contactCount: Scalars['Int']['output'];
  /** Query the full list of contacts */
  contacts: Array<Contact>;
  /** Query a single contribution using its ID */
  contribution: Contribution;
  /** Get the total number of contributions */
  contributionCount: Scalars['Int']['output'];
  /** Query the full list of contributions */
  contributions: Array<Contribution>;
  /** Query a single contributor using its ID */
  contributor: Contributor;
  /** Get the total number of contributors */
  contributorCount: Scalars['Int']['output'];
  /** Query the full list of contributors */
  contributors: Array<Contributor>;
  /** Query contributors by an exact set of ORCID identifiers. Intended for bulk import, which would otherwise issue one request per ORCID. Values must be supplied in the representation Thoth stores (`https://orcid.org/XXXX-XXXX-XXXX-XXXX`); matching is exact equality, so partial identifiers never match and no normalisation is applied. Unknown ORCIDs are omitted, and each matching contributor is returned at most once however often it is requested. */
  contributorsByOrcids: Array<Contributor>;
  /** Query the full list of distribution platforms and their metadata. This list is code-owned and identical for every publisher */
  distributionPlatformOptions: Array<DistributionPlatformOption>;
  /** Query a single endorsement using its ID */
  endorsement: Endorsement;
  /** Get the total number of endorsements */
  endorsementCount: Scalars['Int']['output'];
  /** Query the full list of endorsements */
  endorsements: Array<Endorsement>;
  /** Query a single file using its ID */
  file: File;
  /** Query a single funding using its ID */
  funding: Funding;
  /** Get the total number of funding instances associated to works */
  fundingCount: Scalars['Int']['output'];
  /** Query the full list of fundings */
  fundings: Array<Funding>;
  /** One person and every grant they hold in the managed project, read live from the identity provider. Null when the identity provider knows neither the account nor a grant. Superuser only. Refused unless identity reads are enabled */
  identityPerson?: Maybe<IdentityAccount>;
  /** Who has access to one publisher, with each person's roles judged against the publisher's package, read live from the identity provider. Superuser only. Refused unless identity reads are enabled; a failed or incomplete read is an error, never an empty list */
  identityPublisherAccess: IdentityPublisherAccess;
  /** The identity administration settings of this API. Superuser only. Makes no call to the identity provider */
  identityStatus: IdentityStatus;
  /** Query a single imprint using its ID */
  imprint: Imprint;
  /** Get the total number of imprints */
  imprintCount: Scalars['Int']['output'];
  /** Query the full list of imprints */
  imprints: Array<Imprint>;
  /** Query a single institution using its ID */
  institution: Institution;
  /** Get the total number of institutions */
  institutionCount: Scalars['Int']['output'];
  /** Query the full list of institutions */
  institutions: Array<Institution>;
  /** Query a single issue using its ID */
  issue: Issue;
  /** Get the total number of issues */
  issueCount: Scalars['Int']['output'];
  /** Query the full list of issues */
  issues: Array<Issue>;
  /** Query a single language using its ID */
  language: Language;
  /** Get the total number of languages associated to works */
  languageCount: Scalars['Int']['output'];
  /** Query the full list of languages */
  languages: Array<Language>;
  /** Query a single location using its ID */
  location: Location;
  /** Get the total number of locations associated to works */
  locationCount: Scalars['Int']['output'];
  /** Query the full list of locations */
  locations: Array<Location>;
  /** Get the total number of contacts */
  me: Me;
  /** Citation links of the selected publishers' works as a bounded, paginated read with a summary, read in one snapshot. Requires the METRICS_READ_SERVICE role, and every selected publisher must be entitled to the Metrics dashboard. Works the source does not know are counted as not found, never as zero, and unconfirmed works are counted apart because their links may be out of date. Counts are never summed across sources. Refused as METRIC_CITATIONS_NOT_SERVED while this server does not serve citations */
  metricCitations: MetricCitations;
  /** The cited works of the selected publishers with the number of active citation links each has, most cited first, as a bounded, paginated read in one snapshot. Requires the METRICS_READ_SERVICE role, and every selected publisher must be entitled to the Metrics dashboard. Counts are never summed across sources. Refused as METRIC_CITATIONS_NOT_SERVED while this server does not serve citations */
  metricCitedWorks: MetricCitedWorks;
  /** Coverage-aware Metrics totals, timeline, countries and institutions for one bounded request. Requires the METRICS_READ_SERVICE role, and every selected publisher must be entitled to the Metrics dashboard. Absent totals and timeline values are null unless complete coverage justifies a zero, country and institution rows list only known values, and the response reports its coverage, freshness and warnings. A request intersecting Metrics reported for a reporting period fails with METRIC_QUERY_UNSUPPORTED_SOURCE_GRAIN, and so does one intersecting Metrics reported for a whole month unless this server serves monthly Metrics, and likewise one reported for a whole quarter; a served month or quarter counts only in a value whose dates contain all of it, and where days of that month or quarter are also reported the days are served and the month or quarter is marked incomplete */
  metricDashboard: MetricDashboard;
  /** The version of the Metrics data a dashboard read is served from, which changes when the rollup frontier moves, so a service that caches dashboard reads can tell when to read again. Requires the METRICS_READ_SERVICE role. It takes no input, reads no publisher or value and does not use a dashboard read slot. It is not a coverage or freshness claim, so keep a maximum cache age as well */
  metricDataVersion: MetricDataVersion;
  /** Look up one metric measure by its stable code. Superuser only. This is an administrative lookup, not a public registry query: it returns exactly one measure and offers no listing, search, filter or pagination */
  metricMeasureByCode: MetricMeasure;
  /** Every Metrics measure, enabled or disabled, ordered by code, so a service can select dashboard measures by ID. Requires the METRICS_READ_SERVICE role. At most 500 are returned; a larger registry is an error, never a truncated list */
  metricMeasures: Array<MetricMeasure>;
  /** Look up one metric platform by its stable code. Superuser only. This is an administrative lookup, not a public registry query: it returns exactly one platform and offers no listing, search, filter or pagination */
  metricPlatformByCode: MetricPlatform;
  /** Look up one metric platform/measure mapping by the stable codes of its platform and measure. Superuser only. This is an administrative lookup, not a public registry query */
  metricPlatformMeasureByCodes: MetricPlatformMeasure;
  /** Every Metrics platform, enabled or disabled, ordered by code, so a service can select dashboard platforms by ID. Requires the METRICS_READ_SERVICE role. At most 500 are returned; a larger registry is an error, never a truncated list */
  metricPlatforms: Array<MetricPlatform>;
  /** Look up one metric source account by its globally unique stable code. Superuser only. This is an administrative lookup, not a public registry query: it returns exactly one account, offers no listing, search, filter or pagination, and never exposes a stored configuration outside the supported representations */
  metricSourceAccountByCode: MetricSourceAccount;
  /** Look up one metric source by its stable code. Superuser only. This is an administrative lookup, not a public registry query: it returns exactly one source and offers no listing, search, filter or pagination */
  metricSourceByCode: MetricSource;
  /** Public, read-only Metrics for one work and, optionally, its child works, for the embeddable Metrics widget. No login is needed. Served only while the server enables it and only for works whose publisher is entitled to the Metrics widget. Serves monthly timelines of at most 12 months, or quarterly or yearly timelines over all history, and only one metricWidget field may be requested at a time */
  metricWidget: MetricWidget;
  /** Public, read-only citations of one work and, optionally, its listed child works, for the embeddable Metrics widget. No login is needed. Served only while the server enables both the metric widget and its citations read, and only for works whose publisher is entitled to the Metrics widget. Pages of at most 50 links, newest first; the totals come with the first page only. Counts as the one metric widget field of a request */
  metricWidgetCitations: MetricWidgetCitations;
  /** Query a single price using its ID */
  price: Price;
  /** Get the total number of prices associated to works */
  priceCount: Scalars['Int']['output'];
  /** Query the full list of prices */
  prices: Array<Price>;
  /** Query a single publication using its ID */
  publication: Publication;
  /** Get the total number of publications */
  publicationCount: Scalars['Int']['output'];
  /** Query the full list of publications */
  publications: Array<Publication>;
  /** Query a single publisher using its ID */
  publisher: Publisher;
  /** Get the total number of publishers */
  publisherCount: Scalars['Int']['output'];
  /** Get the total number of publishers with an enabled assignment for a distribution platform */
  publisherCountByDistributionPlatform: Scalars['Int']['output'];
  /** Query the protected desired service configuration of one publisher. Readable only by a superuser or by a PUBLISHER_USER of that publisher */
  publisherServiceConfiguration: PublisherServiceConfiguration;
  /** Get the total number of publishers matching a protected service configuration report filter. Superuser only */
  publisherServiceConfigurationCount: Scalars['Int']['output'];
  /** Query the protected desired service configuration of every publisher, with the metadata of its latest recorded change. Superuser only */
  publisherServiceConfigurations: Array<PublisherServiceConfigurationSummary>;
  /** Query the full list of publishers */
  publishers: Array<Publisher>;
  /** Query the list of publishers with an enabled assignment for a distribution platform */
  publishersByDistributionPlatform: Array<Publisher>;
  /** Query a single reference using its ID */
  reference: Reference;
  /** Get the total number of references */
  referenceCount: Scalars['Int']['output'];
  /** Query the full list of references */
  references: Array<Reference>;
  /** Query a single series using its ID */
  series: Series;
  /** Get the total number of series */
  seriesCount: Scalars['Int']['output'];
  /** Query the full list of series */
  serieses: Array<Series>;
  /** Query a single subject using its ID */
  subject: Subject;
  /** Get the total number of subjects associated to works */
  subjectCount: Scalars['Int']['output'];
  /** Query the full list of subjects */
  subjects: Array<Subject>;
  /** Query a title by its ID */
  title: Title;
  /** Query the full list of titles */
  titles: Array<Title>;
  /** Query a single work using its ID */
  work: Work;
  /** Query a single work using its DOI */
  workByDoi: Work;
  /** Get the total number of works */
  workCount: Scalars['Int']['output'];
  /** Query a single featured video using its ID */
  workFeaturedVideo: WorkFeaturedVideo;
  /** Get the total number of featured videos */
  workFeaturedVideoCount: Scalars['Int']['output'];
  /** Query the full list of featured videos */
  workFeaturedVideos: Array<WorkFeaturedVideo>;
  /** Public, read-only filter values for the works of a set of publishers: the publishers, and the series, language codes, work types, funding institutions and contributor-affiliation institutions of their works. No login is needed. Every list is complete, deduplicated and sorted, or the request fails; no list is ever truncated. At most 100 publishers are accepted, and only one workFilterOptions field may be requested per HTTP request */
  workFilterOptions: WorkFilterOptions;
  /** Resolve platform-reported ISBNs (ISBN-10 or ISBN-13, any hyphenation) to the Thoth work that owns the matching publication, of any type. Returns one entry per input, in input order. At most 500 ISBNs per call. Several publications of one work are one match; different works are AMBIGUOUS; a work with no DOI is NO_DOI */
  workIsbnMatches: Array<IsbnWorkMatch>;
  /** Query the full list of works */
  works: Array<Work>;
};


export type QueryRootAbstractArgs = {
  abstractId: Scalars['Uuid']['input'];
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type QueryRootAbstractsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  localeCodes?: InputMaybe<Array<LocaleCode>>;
  markupFormat?: InputMaybe<MarkupFormat>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<AbstractOrderBy>;
};


export type QueryRootAdditionalResourceArgs = {
  additionalResourceId: Scalars['Uuid']['input'];
};


export type QueryRootAdditionalResourcesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<AdditionalResourceOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootAffiliationArgs = {
  affiliationId: Scalars['Uuid']['input'];
};


export type QueryRootAffiliationsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<AffiliationOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootAsyncJobArgs = {
  asyncJobId: Scalars['Uuid']['input'];
};


export type QueryRootAsyncJobExecutorActivityArgs = {
  since?: InputMaybe<Scalars['Timestamp']['input']>;
};


export type QueryRootAsyncJobKindSignalsArgs = {
  kinds?: InputMaybe<Array<Scalars['String']['input']>>;
};


export type QueryRootAsyncJobTargetStateArgs = {
  input: AsyncJobClaimInput;
};


export type QueryRootAsyncJobsArgs = {
  after?: InputMaybe<AsyncJobListPositionInput>;
  filter?: InputMaybe<AsyncJobFilterInput>;
  limit: Scalars['Int']['input'];
};


export type QueryRootAwardArgs = {
  awardId: Scalars['Uuid']['input'];
};


export type QueryRootAwardsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<AwardOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootBiographiesArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  localeCodes?: InputMaybe<Array<LocaleCode>>;
  markupFormat?: InputMaybe<MarkupFormat>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<BiographyOrderBy>;
};


export type QueryRootBiographyArgs = {
  biographyId: Scalars['Uuid']['input'];
  markupFormat?: InputMaybe<MarkupFormat>;
};


export type QueryRootBookByDoiArgs = {
  doi: Scalars['Doi']['input'];
};


export type QueryRootBookCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  licenseIsOpen?: InputMaybe<Scalars['Boolean']['input']>;
  publicationDate?: InputMaybe<TimeExpression>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  updatedAtWithRelations?: InputMaybe<TimeExpression>;
  workStatus?: InputMaybe<WorkStatus>;
  workStatuses?: InputMaybe<Array<WorkStatus>>;
};


export type QueryRootBookReviewArgs = {
  bookReviewId: Scalars['Uuid']['input'];
};


export type QueryRootBookReviewsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<BookReviewOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootBooksArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  licenseIsOpen?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<WorkOrderBy>;
  publicationDate?: InputMaybe<TimeExpression>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  updatedAtWithRelations?: InputMaybe<TimeExpression>;
  workStatus?: InputMaybe<WorkStatus>;
  workStatuses?: InputMaybe<Array<WorkStatus>>;
};


export type QueryRootChapterByDoiArgs = {
  doi: Scalars['Doi']['input'];
};


export type QueryRootChapterCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  publicationDate?: InputMaybe<TimeExpression>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  updatedAtWithRelations?: InputMaybe<TimeExpression>;
  workStatus?: InputMaybe<WorkStatus>;
  workStatuses?: InputMaybe<Array<WorkStatus>>;
};


export type QueryRootChaptersArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<WorkOrderBy>;
  publicationDate?: InputMaybe<TimeExpression>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  updatedAtWithRelations?: InputMaybe<TimeExpression>;
  workStatus?: InputMaybe<WorkStatus>;
  workStatuses?: InputMaybe<Array<WorkStatus>>;
};


export type QueryRootCitationRefreshWorksArgs = {
  input: CitationRefreshWorksInput;
};


export type QueryRootContactArgs = {
  contactId: Scalars['Uuid']['input'];
};


export type QueryRootContactCountArgs = {
  contactTypes?: InputMaybe<Array<ContactType>>;
};


export type QueryRootContactsArgs = {
  contactTypes?: InputMaybe<Array<ContactType>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ContactOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootContributionArgs = {
  contributionId: Scalars['Uuid']['input'];
};


export type QueryRootContributionCountArgs = {
  contributionTypes?: InputMaybe<Array<ContributionType>>;
};


export type QueryRootContributionsArgs = {
  contributionTypes?: InputMaybe<Array<ContributionType>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ContributionOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootContributorArgs = {
  contributorId: Scalars['Uuid']['input'];
};


export type QueryRootContributorCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
};


export type QueryRootContributorsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ContributorOrderBy>;
};


export type QueryRootContributorsByOrcidsArgs = {
  orcids: Array<Scalars['Orcid']['input']>;
};


export type QueryRootEndorsementArgs = {
  endorsementId: Scalars['Uuid']['input'];
};


export type QueryRootEndorsementsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<EndorsementOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootFileArgs = {
  fileId: Scalars['Uuid']['input'];
};


export type QueryRootFundingArgs = {
  fundingId: Scalars['Uuid']['input'];
};


export type QueryRootFundingsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<FundingOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootIdentityPersonArgs = {
  userId: Scalars['String']['input'];
};


export type QueryRootIdentityPublisherAccessArgs = {
  publisherId: Scalars['Uuid']['input'];
};


export type QueryRootImprintArgs = {
  imprintId: Scalars['Uuid']['input'];
};


export type QueryRootImprintCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootImprintsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ImprintOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootInstitutionArgs = {
  institutionId: Scalars['Uuid']['input'];
};


export type QueryRootInstitutionCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  rorStatuses?: InputMaybe<Array<RorStatus>>;
};


export type QueryRootInstitutionsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<InstitutionOrderBy>;
  rorStatuses?: InputMaybe<Array<RorStatus>>;
};


export type QueryRootIssueArgs = {
  issueId: Scalars['Uuid']['input'];
};


export type QueryRootIssuesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<IssueOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootLanguageArgs = {
  languageId: Scalars['Uuid']['input'];
};


export type QueryRootLanguageCountArgs = {
  languageCodes?: InputMaybe<Array<LanguageCode>>;
  languageRelation?: InputMaybe<LanguageRelation>;
  languageRelations?: InputMaybe<Array<LanguageRelation>>;
};


export type QueryRootLanguagesArgs = {
  languageCodes?: InputMaybe<Array<LanguageCode>>;
  languageRelation?: InputMaybe<LanguageRelation>;
  languageRelations?: InputMaybe<Array<LanguageRelation>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<LanguageOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootLocationArgs = {
  locationId: Scalars['Uuid']['input'];
};


export type QueryRootLocationCountArgs = {
  locationPlatforms?: InputMaybe<Array<LocationPlatform>>;
};


export type QueryRootLocationsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  locationPlatforms?: InputMaybe<Array<LocationPlatform>>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<LocationOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootMetricCitationsArgs = {
  input: MetricCitationsInput;
};


export type QueryRootMetricCitedWorksArgs = {
  input: MetricCitedWorksInput;
};


export type QueryRootMetricDashboardArgs = {
  input: MetricDashboardInput;
};


export type QueryRootMetricMeasureByCodeArgs = {
  code: Scalars['String']['input'];
};


export type QueryRootMetricPlatformByCodeArgs = {
  code: Scalars['String']['input'];
};


export type QueryRootMetricPlatformMeasureByCodesArgs = {
  measureCode: Scalars['String']['input'];
  platformCode: Scalars['String']['input'];
};


export type QueryRootMetricSourceAccountByCodeArgs = {
  code: Scalars['String']['input'];
};


export type QueryRootMetricSourceByCodeArgs = {
  code: Scalars['String']['input'];
};


export type QueryRootMetricWidgetArgs = {
  input: MetricWidgetInput;
};


export type QueryRootMetricWidgetCitationsArgs = {
  input: MetricWidgetCitationsInput;
};


export type QueryRootPriceArgs = {
  priceId: Scalars['Uuid']['input'];
};


export type QueryRootPriceCountArgs = {
  currencyCodes?: InputMaybe<Array<CurrencyCode>>;
};


export type QueryRootPricesArgs = {
  currencyCodes?: InputMaybe<Array<CurrencyCode>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<PriceOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootPublicationArgs = {
  publicationId: Scalars['Uuid']['input'];
};


export type QueryRootPublicationCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  publicationTypes?: InputMaybe<Array<PublicationType>>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootPublicationsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<PublicationOrderBy>;
  publicationTypes?: InputMaybe<Array<PublicationType>>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootPublisherArgs = {
  publisherId: Scalars['Uuid']['input'];
};


export type QueryRootPublisherCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootPublisherCountByDistributionPlatformArgs = {
  platform: DistributionPlatform;
};


export type QueryRootPublisherServiceConfigurationArgs = {
  publisherId: Scalars['Uuid']['input'];
};


export type QueryRootPublisherServiceConfigurationCountArgs = {
  enabledPlatforms?: InputMaybe<Array<DistributionPlatform>>;
  packages?: InputMaybe<Array<ThothPackage>>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootPublisherServiceConfigurationsArgs = {
  enabledPlatforms?: InputMaybe<Array<DistributionPlatform>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<PublisherOrderBy>;
  packages?: InputMaybe<Array<ThothPackage>>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootPublishersArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<PublisherOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootPublishersByDistributionPlatformArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<PublisherOrderBy>;
  platform: DistributionPlatform;
};


export type QueryRootReferenceArgs = {
  referenceId: Scalars['Uuid']['input'];
};


export type QueryRootReferencesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReferenceOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootSeriesArgs = {
  seriesId: Scalars['Uuid']['input'];
};


export type QueryRootSeriesCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  seriesTypes?: InputMaybe<Array<SeriesType>>;
};


export type QueryRootSeriesesArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<SeriesOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  seriesTypes?: InputMaybe<Array<SeriesType>>;
};


export type QueryRootSubjectArgs = {
  subjectId: Scalars['Uuid']['input'];
};


export type QueryRootSubjectCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  subjectTypes?: InputMaybe<Array<SubjectType>>;
  workStatuses?: InputMaybe<Array<WorkStatus>>;
};


export type QueryRootSubjectsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<SubjectOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  subjectTypes?: InputMaybe<Array<SubjectType>>;
  workStatuses?: InputMaybe<Array<WorkStatus>>;
};


export type QueryRootTitleArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
  titleId: Scalars['Uuid']['input'];
};


export type QueryRootTitlesArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  localeCodes?: InputMaybe<Array<LocaleCode>>;
  markupFormat?: InputMaybe<MarkupFormat>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<TitleOrderBy>;
};


export type QueryRootWorkArgs = {
  workId: Scalars['Uuid']['input'];
};


export type QueryRootWorkByDoiArgs = {
  doi: Scalars['Doi']['input'];
};


export type QueryRootWorkCountArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  licenseIsOpen?: InputMaybe<Scalars['Boolean']['input']>;
  publicationDate?: InputMaybe<TimeExpression>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  updatedAtWithRelations?: InputMaybe<TimeExpression>;
  workStatus?: InputMaybe<WorkStatus>;
  workStatuses?: InputMaybe<Array<WorkStatus>>;
  workTypes?: InputMaybe<Array<WorkType>>;
};


export type QueryRootWorkFeaturedVideoArgs = {
  workFeaturedVideoId: Scalars['Uuid']['input'];
};


export type QueryRootWorkFeaturedVideosArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<WorkFeaturedVideoOrderBy>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootWorkFilterOptionsArgs = {
  publisherIds: Array<Scalars['Uuid']['input']>;
};


export type QueryRootWorkIsbnMatchesArgs = {
  isbns: Array<Scalars['String']['input']>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
};


export type QueryRootWorksArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  licenseIsOpen?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<WorkOrderBy>;
  publicationDate?: InputMaybe<TimeExpression>;
  publishers?: InputMaybe<Array<Scalars['Uuid']['input']>>;
  updatedAtWithRelations?: InputMaybe<TimeExpression>;
  workStatus?: InputMaybe<WorkStatus>;
  workStatuses?: InputMaybe<Array<WorkStatus>>;
  workTypes?: InputMaybe<Array<WorkType>>;
};

/** Which durable rollup frontier the monthly rebuild is pinned to */
export type RebuildMetricRollupMonthsInput = {
  /** The current appliedThroughSequence the caller observed, as a decimal string holding a non-negative 64-bit integer. It is the only accepted input: the rebuild is rejected before any monthly row is touched if the durable frontier differs, and every rebuilt value is derived from durable work-day state */
  expectedAppliedThroughSequence: Scalars['String']['input'];
};

/** A citation to a written text. References must always include the DOI of the cited work, the unstructured citation, or both. */
export type Reference = {
  __typename?: 'Reference';
  /** Journal article, conference paper, or book chapter title. */
  articleTitle?: Maybe<Scalars['String']['output']>;
  /** First author of the cited work. */
  author?: Maybe<Scalars['String']['output']>;
  /** The chapter, section or part number, when the cited work is a component of a book. */
  componentNumber?: Maybe<Scalars['String']['output']>;
  /** Timestamp of the creation of this record within Thoth. */
  createdAt: Scalars['Timestamp']['output'];
  /** Digital Object Identifier of the cited work as full URL. */
  doi?: Maybe<Scalars['Doi']['output']>;
  /** Book edition number. */
  edition?: Maybe<Scalars['Int']['output']>;
  /** First page of the cited page range. */
  firstPage?: Maybe<Scalars['String']['output']>;
  /** Book ISBN, when the cited work is a book or a chapter. */
  isbn?: Maybe<Scalars['Isbn']['output']>;
  /** ISSN of a series. */
  issn?: Maybe<Scalars['String']['output']>;
  /** Journal issue, when the cited work is an article. */
  issue?: Maybe<Scalars['String']['output']>;
  /** Title of a journal, when the cited work is an article. */
  journalTitle?: Maybe<Scalars['String']['output']>;
  /** Publication date of the cited work. Day and month should be set to "01" when only the publication year is known. */
  publicationDate?: Maybe<Scalars['Date']['output']>;
  /** UUID of the reference. */
  referenceId: Scalars['Uuid']['output'];
  /** Number used to order references within a work's bibliography. */
  referenceOrdinal: Scalars['Int']['output'];
  /** Date the cited work was accessed, when citing a website or online article. */
  retrievalDate?: Maybe<Scalars['Date']['output']>;
  /** Title of a book or conference series. */
  seriesTitle?: Maybe<Scalars['String']['output']>;
  /** Standard identifier (e.g. "14064-1"), when the cited work is a standard. */
  standardDesignator?: Maybe<Scalars['String']['output']>;
  /** Acronym of the standards organisation (e.g. "ISO"), when the cited work is a standard. */
  standardsBodyAcronym?: Maybe<Scalars['String']['output']>;
  /** Full name of the standards organisation (e.g. "International Organization for Standardization"), when the cited work is a standard. */
  standardsBodyName?: Maybe<Scalars['String']['output']>;
  /** Full reference text. When the DOI of the cited work is not known this field is required, and may be used in conjunction with other structured data to help identify the cited work. */
  unstructuredCitation?: Maybe<Scalars['String']['output']>;
  /** Timestamp of the last update to this record within Thoth. */
  updatedAt: Scalars['Timestamp']['output'];
  /** URL of the cited work. */
  url?: Maybe<Scalars['String']['output']>;
  /** Volume number of a journal or book set. */
  volume?: Maybe<Scalars['String']['output']>;
  /** Title of a book or conference proceeding. */
  volumeTitle?: Maybe<Scalars['String']['output']>;
  /** The citing work. */
  work: Work;
  /** UUID of the citing work. */
  workId: Scalars['Uuid']['output'];
};

/** Field to use when sorting references list */
export enum ReferenceField {
  ArticleTitle = 'ARTICLE_TITLE',
  Author = 'AUTHOR',
  ComponentNumber = 'COMPONENT_NUMBER',
  CreatedAt = 'CREATED_AT',
  Doi = 'DOI',
  Edition = 'EDITION',
  FirstPage = 'FIRST_PAGE',
  Isbn = 'ISBN',
  Issn = 'ISSN',
  Issue = 'ISSUE',
  JournalTitle = 'JOURNAL_TITLE',
  PublicationDate = 'PUBLICATION_DATE',
  ReferenceId = 'REFERENCE_ID',
  ReferenceOrdinal = 'REFERENCE_ORDINAL',
  RetrievalDate = 'RETRIEVAL_DATE',
  SeriesTitle = 'SERIES_TITLE',
  StandardsBodyAcronym = 'STANDARDS_BODY_ACRONYM',
  StandardsBodyName = 'STANDARDS_BODY_NAME',
  StandardDesignator = 'STANDARD_DESIGNATOR',
  UnstructuredCitation = 'UNSTRUCTURED_CITATION',
  UpdatedAt = 'UPDATED_AT',
  Url = 'URL',
  Volume = 'VOLUME',
  VolumeTitle = 'VOLUME_TITLE',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting references list */
export type ReferenceOrderBy = {
  direction: Direction;
  field: ReferenceField;
};

/** Nature of a relationship between works */
export enum RelationType {
  /** The work to which this relation belongs contains the other work (chapter) in the relationship */
  HasChild = 'HAS_CHILD',
  /** The work to which this relation belongs contains the other work (part) in the relationship */
  HasPart = 'HAS_PART',
  /** The work to which this relation belongs is translated by the other work in the relationship */
  HasTranslation = 'HAS_TRANSLATION',
  /** The work to which this relation belongs is a component (chapter) of the other work in the relationship */
  IsChildOf = 'IS_CHILD_OF',
  /** The work to which this relation belongs is a component (part) of the other work in the relationship */
  IsPartOf = 'IS_PART_OF',
  /** The work to which this relation belongs is replaced by the other work in the relationship */
  IsReplacedBy = 'IS_REPLACED_BY',
  /** The work to which this relation belongs is a translation of the other work in the relationship */
  IsTranslationOf = 'IS_TRANSLATION_OF',
  /** The work to which this relation belongs replaces the other work in the relationship */
  Replaces = 'REPLACES'
}

/** A claim to renew and the requested lease */
export type RenewAsyncJobLeaseInput = {
  /** The claimed job */
  asyncJobId: Scalars['Uuid']['input'];
  /** The token the claim returned */
  claimToken: Scalars['Uuid']['input'];
  /** The requested lease in seconds, clamped to the kind's bounds and never past the attempt's runtime deadline. The kind's default when absent */
  leaseSeconds?: InputMaybe<Scalars['Int']['input']>;
};

/** Complete desired service configuration to store for a publisher. This is a replace, not a patch: the platform list is the complete desired enabled set, and an empty list means no destination is enabled */
export type ReplacePublisherServiceConfigurationInput = {
  enabledDistributionPlatforms: Array<DistributionPlatform>;
  expectedUpdatedAt: Scalars['Timestamp']['input'];
  publisherId: Scalars['Uuid']['input'];
  subscriptionPackage: ThothPackage;
};

/** A staff resolution of an async job's reconciliation and its evidence */
export type ResolveAsyncJobReconciliationAsStaffInput = {
  /** The job, which must be RECONCILIATION_REQUIRED */
  asyncJobId: Scalars['Uuid']['input'];
  /** WAITING only: a JSON object, as a string, that the next attempt resumes from */
  checkpoint?: InputMaybe<Scalars['String']['input']>;
  /** One entry per job target, required for SUCCEEDED and refused with any other outcome */
  entries?: InputMaybe<Array<AsyncJobEvidenceEntryInput>>;
  /** The kind's evidence object as a JSON string: applied evidence for SUCCEEDED (optional) and ACCEPT_REGRESSION (required), no-effect evidence for FAILED and CANCELLED at EFFECT_STARTED, not-applied evidence for FAILED at EFFECT_CONFIRMED; refused for WAITING */
  evidence?: InputMaybe<Scalars['String']['input']>;
  /** One of the outcomes the job's kind lists for staff */
  outcome: AsyncJobStaffOutcome;
  /** Why staff issue the command: audit text kept for the life of the record, non-blank and at most 1000 characters. Do not paste provider diagnostics or personal data into it */
  reason: Scalars['String']['input'];
  /** A new ID for each command attempt. A repeat with the same ID and inputs returns the stored outcome, REFUSED included, for ever, so a new attempt needs a new ID */
  requestId: Scalars['Uuid']['input'];
  /** WAITING only: when the job may be claimed again */
  resumeAt?: InputMaybe<Scalars['Timestamp']['input']>;
};

/** A claimed reconciliation's resolution and its evidence */
export type ResolveAsyncJobReconciliationInput = {
  /** The job whose reconciliation is claimed */
  asyncJobId: Scalars['Uuid']['input'];
  /** WAITING only: a JSON object, as a string, that the next attempt resumes from */
  checkpoint?: InputMaybe<Scalars['String']['input']>;
  /** The token the reconciliation claim returned */
  claimToken: Scalars['Uuid']['input'];
  /** One entry per job target, required for SUCCEEDED and refused with any other outcome */
  entries?: InputMaybe<Array<AsyncJobEvidenceEntryInput>>;
  /** The kind's evidence object as a JSON string: applied evidence, optional, for SUCCEEDED; no-effect evidence, required, for FAILED and CANCELLED; refused otherwise */
  evidence?: InputMaybe<Scalars['String']['input']>;
  /** What the reconciler established */
  outcome: AsyncJobReconcilerOutcome;
  /** WAITING only: when the job may be claimed again */
  resumeAt?: InputMaybe<Scalars['Timestamp']['input']>;
};

/** Type of additional resource */
export enum ResourceType {
  Article = 'ARTICLE',
  Audio = 'AUDIO',
  Blog = 'BLOG',
  Book = 'BOOK',
  Dataset = 'DATASET',
  Document = 'DOCUMENT',
  Image = 'IMAGE',
  Map = 'MAP',
  Other = 'OTHER',
  Source = 'SOURCE',
  Spreadsheet = 'SPREADSHEET',
  Video = 'VIDEO',
  Website = 'WEBSITE'
}

/** Status of an organisation's record in the Research Organization Registry (ROR) */
export enum RorStatus {
  /** The ROR record is active */
  Active = 'ACTIVE',
  /** The ROR record is inactive: the organisation no longer operates, or has been succeeded by another */
  Inactive = 'INACTIVE',
  /** The ROR record has been withdrawn, for example because it duplicated another record */
  Withdrawn = 'WITHDRAWN'
}

/** A periodical of publications about a particular subject. */
export type Series = {
  __typename?: 'Series';
  /** Date and time at which the series record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Get the imprint linked to this series */
  imprint: Imprint;
  /** Thoth ID of the imprint to which this series belongs */
  imprintId: Scalars['Uuid']['output'];
  /** Electronic ISSN (International Standard Serial Number) of the series. This represents the online version. */
  issnDigital?: Maybe<Scalars['String']['output']>;
  /** Print ISSN (International Standard Serial Number) of the series. This represents the print media version. */
  issnPrint?: Maybe<Scalars['String']['output']>;
  /** Get issues linked to this series */
  issues: Array<Issue>;
  /** URL of the series' call for proposals page */
  seriesCfpUrl?: Maybe<Scalars['String']['output']>;
  /** Description of the series */
  seriesDescription?: Maybe<Scalars['String']['output']>;
  /** Thoth ID of the series */
  seriesId: Scalars['Uuid']['output'];
  /** Name of the series */
  seriesName: Scalars['String']['output'];
  /** Type of the series */
  seriesType: SeriesType;
  /** URL of the series' landing page */
  seriesUrl?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the series record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
};


/** A periodical of publications about a particular subject. */
export type SeriesIssuesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<IssueOrderBy>;
};


/** A periodical of publications about a particular subject. */
export type SeriesSeriesDescriptionArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};

/** Field to use when sorting series list */
export enum SeriesField {
  CreatedAt = 'CREATED_AT',
  IssnDigital = 'ISSN_DIGITAL',
  IssnPrint = 'ISSN_PRINT',
  SeriesCfpUrl = 'SERIES_CFP_URL',
  SeriesDescription = 'SERIES_DESCRIPTION',
  SeriesId = 'SERIES_ID',
  SeriesName = 'SERIES_NAME',
  SeriesType = 'SERIES_TYPE',
  SeriesUrl = 'SERIES_URL',
  UpdatedAt = 'UPDATED_AT'
}

/** Field and order to use when sorting serieses list */
export type SeriesOrderBy = {
  direction: Direction;
  field: SeriesField;
};

/** Type of a series */
export enum SeriesType {
  /** A set of related books, published periodically */
  BookSeries = 'BOOK_SERIES',
  /** A set of collections of articles on a specific topic, published periodically */
  Journal = 'JOURNAL'
}

/** Which kind of resumable monthly rebuild run to start */
export type StartMetricRollupMonthRebuildInput = {
  /** REBUILD to build and then verify, or VERIFY to verify only. No size, range, key, value or SQL is accepted */
  mode: MetricRollupMonthRebuildMode;
};

/** A significant discipline or term related to a work. */
export type Subject = {
  __typename?: 'Subject';
  /** Date and time at which the subject record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Code representing the subject within the specified type */
  subjectCode: Scalars['String']['output'];
  /** Thoth ID of the subject */
  subjectId: Scalars['Uuid']['output'];
  /** Number representing this subject's position in an ordered list of subjects of the same type within the work (subjects of equal prominence can have the same number) */
  subjectOrdinal: Scalars['Int']['output'];
  /** Type of the subject (e.g. the subject category scheme being used) */
  subjectType: SubjectType;
  /** Date and time at which the subject record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Get the work to which the subject is linked */
  work: Work;
  /** Thoth ID of the work to which the subject is linked */
  workId: Scalars['Uuid']['output'];
};

/** Field to use when sorting subjects list */
export enum SubjectField {
  CreatedAt = 'CREATED_AT',
  SubjectCode = 'SUBJECT_CODE',
  SubjectId = 'SUBJECT_ID',
  SubjectOrdinal = 'SUBJECT_ORDINAL',
  SubjectType = 'SUBJECT_TYPE',
  UpdatedAt = 'UPDATED_AT',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting subjects list */
export type SubjectOrderBy = {
  direction: Direction;
  field: SubjectField;
};

/** Type of a subject (e.g. the subject category scheme being used) */
export enum SubjectType {
  Bic = 'BIC',
  Bisac = 'BISAC',
  Custom = 'CUSTOM',
  Keyword = 'KEYWORD',
  Lcc = 'LCC',
  Thema = 'THEMA'
}

/** One batch of a running refresh: at most 50 works, 2000 links and 1 MiB. A work may span several batches */
export type SubmitCitationBatchInput = {
  /** Idempotency key, unique within the refresh. Non-blank, at most 200 characters */
  batchKey: Scalars['String']['input'];
  leaseToken: Scalars['Uuid']['input'];
  refreshId: Scalars['Uuid']['input'];
  sourceAccountCode: Scalars['String']['input'];
  works: Array<CitationWorkEntryInput>;
};

/** Subscription package determining which publisher services a publisher is entitled to */
export enum ThothPackage {
  /** Default package, with no publisher-service capabilities */
  Oasis = 'OASIS',
  /** Package permitting OAI-PMH eligibility and private managed metrics collection */
  Obelisk = 'OBELISK',
  /** Package permitting OAI-PMH eligibility and all initial metrics capabilities */
  Pyramid = 'PYRAMID',
  /** Package permitting OAI-PMH eligibility and all initial metrics capabilities */
  Sphinx = 'SPHINX'
}

/** Timestamp and choice out of greater than/less than to use when filtering by a time field (e.g. updated_at) */
export type TimeExpression = {
  expression: Expression;
  timestamp: Scalars['Timestamp']['input'];
};

/** A title associated with a work. */
export type Title = {
  __typename?: 'Title';
  /** Whether this is the canonical title for the work */
  canonical: Scalars['Boolean']['output'];
  /** Full title including subtitle */
  fullTitle: Scalars['String']['output'];
  /** Locale code of the title */
  localeCode: LocaleCode;
  /** Subtitle of the work */
  subtitle?: Maybe<Scalars['String']['output']>;
  /** Main title (excluding subtitle) */
  title: Scalars['String']['output'];
  /** Thoth ID of the title */
  titleId: Scalars['Uuid']['output'];
  /** Get the work to which the title is linked */
  work: Work;
  /** Thoth ID of the work to which the title is linked */
  workId: Scalars['Uuid']['output'];
};

/** Field to use when sorting title list */
export enum TitleField {
  Canonical = 'CANONICAL',
  FullTitle = 'FULL_TITLE',
  LocaleCode = 'LOCALE_CODE',
  Subtitle = 'SUBTITLE',
  Title = 'TITLE',
  TitleId = 'TITLE_ID',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting titles list */
export type TitleOrderBy = {
  direction: Direction;
  field: TitleField;
};

/** Which terminal metric import to record on its source account checkpoint, releasing the claim */
export type UpdateMetricSourceCheckpointInput = {
  /** Thoth ID of the terminal import */
  importId: Scalars['Uuid']['input'];
  /** The lease token returned by the claim */
  leaseToken: Scalars['Uuid']['input'];
};

/** Single required HTTP header for presigned file upload. */
export type UploadRequestHeader = {
  __typename?: 'UploadRequestHeader';
  /** HTTP header name. */
  name: Scalars['String']['output'];
  /** HTTP header value. */
  value: Scalars['String']['output'];
};

/** A claim that checkpoints its job and yields it until a later time */
export type WaitAsyncJobInput = {
  /** The claimed job */
  asyncJobId: Scalars['Uuid']['input'];
  /** A JSON object, as a string, that the next attempt resumes from, at most 65536 bytes */
  checkpoint: Scalars['String']['input'];
  /** The token the claim returned */
  claimToken: Scalars['Uuid']['input'];
  /** The provider's reference for the effect: free text, stripped of control characters and truncated to 512 characters. Never include credentials */
  providerRef?: InputMaybe<Scalars['String']['input']>;
  /** When the job may be claimed again, within the kind's poll interval and waiting deadline */
  resumeAt: Scalars['Timestamp']['input'];
};

/** Unit of measurement for physical Work weight (grams or ounces) */
export enum WeightUnit {
  /** Grams */
  G = 'G',
  /** Ounces */
  Oz = 'OZ'
}

/** A written text that can be published */
export type Work = {
  __typename?: 'Work';
  /** Query abstracts by work ID */
  abstracts: Array<Abstract>;
  /** Get additional resources linked to this work */
  additionalResources: Array<WorkResource>;
  /** Total number of audio fragments in the work */
  audioCount?: Maybe<Scalars['Int']['output']>;
  /** Get awards linked to this work */
  awards: Array<Award>;
  /** Indicates that the work contains a bibliography or other similar information */
  bibliographyNote?: Maybe<Scalars['String']['output']>;
  /** Get book reviews linked to this work */
  bookReviews: Array<BookReview>;
  /** Get contributions linked to this work */
  contributions: Array<Contribution>;
  /** Copyright holder of the work */
  copyrightHolder?: Maybe<Scalars['String']['output']>;
  /** Caption describing the work's cover image */
  coverCaption?: Maybe<Scalars['String']['output']>;
  /** URL of the work's cover image */
  coverUrl?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the work record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Digital Object Identifier of the work as full URL, using the HTTPS scheme and the doi.org domain (e.g. https://doi.org/10.11647/obp.0001) */
  doi?: Maybe<Scalars['Doi']['output']>;
  /** Edition number of the work (not applicable to chapters) */
  edition?: Maybe<Scalars['Int']['output']>;
  /** Get endorsements linked to this work */
  endorsements: Array<Endorsement>;
  /** Get the featured video linked to this work */
  featuredVideo?: Maybe<WorkFeaturedVideo>;
  /** Page number on which the work begins (only applicable to chapters) */
  firstPage?: Maybe<Scalars['String']['output']>;
  /** Get the front cover file for this work */
  frontcover?: Maybe<File>;
  /**
   * Concatenation of title and subtitle with punctuation mark
   * @deprecated Please use Work `titles` field instead to get the correct full title in a multilingual manner
   */
  fullTitle: Scalars['String']['output'];
  /** Get fundings linked to this work */
  fundings: Array<Funding>;
  /** A general-purpose field used to include information that does not have a specific designated field */
  generalNote?: Maybe<Scalars['String']['output']>;
  /** Total number of images in the work */
  imageCount?: Maybe<Scalars['Int']['output']>;
  /** Get this work's imprint */
  imprint: Imprint;
  /** Thoth ID of the work's imprint */
  imprintId: Scalars['Uuid']['output'];
  /** Get issues linked to this work */
  issues: Array<Issue>;
  /** URL of the web page of the work */
  landingPage?: Maybe<Scalars['String']['output']>;
  /** Get languages linked to this work */
  languages: Array<Language>;
  /** Page number on which the work ends (only applicable to chapters) */
  lastPage?: Maybe<Scalars['String']['output']>;
  /** Library of Congress Control Number of the work (not applicable to chapters) */
  lccn?: Maybe<Scalars['String']['output']>;
  /** URL of the license which applies to this work (frequently a Creative Commons license for open-access works) */
  license?: Maybe<Scalars['String']['output']>;
  /** Whether the work's license is recognised as an open license (decided by the cc-license crate; a missing or unrecognised license is not open) */
  licenseIsOpen: Scalars['Boolean']['output'];
  /**
   * Abstract of the work. Where a work has only one abstract, it should be entered here, and Short Abstract can be left blank. Long Abstract is output in metadata formats, and Short Abstract is not.
   * @deprecated Please use Work `abstracts` field instead to get the correct long abstract in a multilingual manner
   */
  longAbstract?: Maybe<Scalars['String']['output']>;
  /** OCLC (WorldCat) Control Number of the work (not applicable to chapters) */
  oclc?: Maybe<Scalars['String']['output']>;
  /** Breakdown of work's page count into front matter, main content, and/or back matter (e.g. 'xi + 140') */
  pageBreakdown?: Maybe<Scalars['String']['output']>;
  /** Total number of pages in the work. In most cases, unnumbered pages (e.g. endpapers) should be omitted from this count. */
  pageCount?: Maybe<Scalars['Int']['output']>;
  /** Concatenation of first page and last page with dash (only applicable to chapters) */
  pageInterval?: Maybe<Scalars['String']['output']>;
  /** Place of publication of the work */
  place?: Maybe<Scalars['String']['output']>;
  /** Date the work was published */
  publicationDate?: Maybe<Scalars['Date']['output']>;
  /** Get publications linked to this work */
  publications: Array<Publication>;
  /** Internal reference code */
  reference?: Maybe<Scalars['String']['output']>;
  /** Get references cited by this work */
  references: Array<Reference>;
  /** Get other works related to this work */
  relations: Array<WorkRelation>;
  /** Description of additional resources linked to this work */
  resourcesDescription?: Maybe<Scalars['String']['output']>;
  /**
   * Short abstract of the work. Where a work has two different versions of the abstract, the truncated version should be entered here. Otherwise, it can be left blank. This field is not output in metadata formats; where relevant, Long Abstract is used instead.
   * @deprecated Please use Work `abstracts` field instead to get the correct short abstract in a multilingual manner
   */
  shortAbstract?: Maybe<Scalars['String']['output']>;
  /** Get subjects linked to this work */
  subjects: Array<Subject>;
  /**
   * Secondary title of the work (excluding main title)
   * @deprecated Please use Work `titles` field instead to get the correct sub_title in a multilingual manner
   */
  subtitle?: Maybe<Scalars['String']['output']>;
  /** Total number of tables in the work */
  tableCount?: Maybe<Scalars['Int']['output']>;
  /**
   * Main title of the work (excluding subtitle)
   * @deprecated Please use Work `titles` field instead to get the correct title in a multilingual manner
   */
  title: Scalars['String']['output'];
  /** Query titles by work ID */
  titles: Array<Title>;
  /** Table of contents of the work (not applicable to chapters) */
  toc?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the work record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Date and time at which the work record or any of its linked records was last updated */
  updatedAtWithRelations: Scalars['Timestamp']['output'];
  /** Total number of video fragments in the work */
  videoCount?: Maybe<Scalars['Int']['output']>;
  /** Date the work was withdrawn from publication. Only applies to out of print and withdrawn works. */
  withdrawnDate?: Maybe<Scalars['Date']['output']>;
  /** Thoth ID of the work */
  workId: Scalars['Uuid']['output'];
  /** Publication status of the work */
  workStatus: WorkStatus;
  /** Type of the work */
  workType: WorkType;
};


/** A written text that can be published */
export type WorkAbstractsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  localeCodes?: InputMaybe<Array<LocaleCode>>;
  markupFormat?: InputMaybe<MarkupFormat>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<AbstractOrderBy>;
};


/** A written text that can be published */
export type WorkAdditionalResourcesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  markupFormat?: InputMaybe<MarkupFormat>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


/** A written text that can be published */
export type WorkAwardsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


/** A written text that can be published */
export type WorkBookReviewsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


/** A written text that can be published */
export type WorkContributionsArgs = {
  contributionTypes?: InputMaybe<Array<ContributionType>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ContributionOrderBy>;
};


/** A written text that can be published */
export type WorkEndorsementsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};


/** A written text that can be published */
export type WorkFundingsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<FundingOrderBy>;
};


/** A written text that can be published */
export type WorkIssuesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<IssueOrderBy>;
};


/** A written text that can be published */
export type WorkLanguagesArgs = {
  languageCodes?: InputMaybe<Array<LanguageCode>>;
  languageRelation?: InputMaybe<LanguageRelation>;
  languageRelations?: InputMaybe<Array<LanguageRelation>>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<LanguageOrderBy>;
};


/** A written text that can be published */
export type WorkPublicationsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<PublicationOrderBy>;
  publicationTypes?: InputMaybe<Array<PublicationType>>;
};


/** A written text that can be published */
export type WorkReferencesArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<ReferenceOrderBy>;
};


/** A written text that can be published */
export type WorkRelationsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<WorkRelationOrderBy>;
  relationTypes?: InputMaybe<Array<RelationType>>;
};


/** A written text that can be published */
export type WorkResourcesDescriptionArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};


/** A written text that can be published */
export type WorkSubjectsArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<SubjectOrderBy>;
  subjectTypes?: InputMaybe<Array<SubjectType>>;
};


/** A written text that can be published */
export type WorkTitlesArgs = {
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  localeCodes?: InputMaybe<Array<LocaleCode>>;
  markupFormat?: InputMaybe<MarkupFormat>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  order?: InputMaybe<TitleOrderBy>;
};

/** A featured video linked to a work. */
export type WorkFeaturedVideo = {
  __typename?: 'WorkFeaturedVideo';
  /** Date and time at which the featured video record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Get the hosted file linked to this featured video */
  file?: Maybe<File>;
  /** Rendered height of the featured video embed */
  height: Scalars['Int']['output'];
  /** Title or caption of the featured video */
  title: Scalars['String']['output'];
  /** Date and time at which the featured video record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** CDN URL of the featured video */
  url?: Maybe<Scalars['String']['output']>;
  /** Rendered width of the featured video embed */
  width: Scalars['Int']['output'];
  /** Get the work linked to this featured video */
  work: Work;
  /** Thoth ID of the featured video */
  workFeaturedVideoId: Scalars['Uuid']['output'];
  /** Thoth ID of the work to which this featured video belongs */
  workId: Scalars['Uuid']['output'];
};

/** Field to use when sorting featured videos list */
export enum WorkFeaturedVideoField {
  CreatedAt = 'CREATED_AT',
  Height = 'HEIGHT',
  Title = 'TITLE',
  UpdatedAt = 'UPDATED_AT',
  Url = 'URL',
  Width = 'WIDTH',
  WorkFeaturedVideoId = 'WORK_FEATURED_VIDEO_ID',
  WorkId = 'WORK_ID'
}

/** Field and order to use when sorting featured videos list */
export type WorkFeaturedVideoOrderBy = {
  direction: Direction;
  field: WorkFeaturedVideoField;
};

/** Field to use when sorting works list */
export enum WorkField {
  AudioCount = 'AUDIO_COUNT',
  BibliographyNote = 'BIBLIOGRAPHY_NOTE',
  CopyrightHolder = 'COPYRIGHT_HOLDER',
  CoverCaption = 'COVER_CAPTION',
  CoverUrl = 'COVER_URL',
  CreatedAt = 'CREATED_AT',
  Doi = 'DOI',
  Edition = 'EDITION',
  FirstPage = 'FIRST_PAGE',
  FullTitle = 'FULL_TITLE',
  GeneralNote = 'GENERAL_NOTE',
  ImageCount = 'IMAGE_COUNT',
  LandingPage = 'LANDING_PAGE',
  LastPage = 'LAST_PAGE',
  Lccn = 'LCCN',
  License = 'LICENSE',
  LongAbstract = 'LONG_ABSTRACT',
  Oclc = 'OCLC',
  PageBreakdown = 'PAGE_BREAKDOWN',
  PageCount = 'PAGE_COUNT',
  PageInterval = 'PAGE_INTERVAL',
  Place = 'PLACE',
  PublicationDate = 'PUBLICATION_DATE',
  Reference = 'REFERENCE',
  ResourcesDescription = 'RESOURCES_DESCRIPTION',
  ShortAbstract = 'SHORT_ABSTRACT',
  Subtitle = 'SUBTITLE',
  TableCount = 'TABLE_COUNT',
  Title = 'TITLE',
  Toc = 'TOC',
  UpdatedAt = 'UPDATED_AT',
  UpdatedAtWithRelations = 'UPDATED_AT_WITH_RELATIONS',
  VideoCount = 'VIDEO_COUNT',
  WithdrawnDate = 'WITHDRAWN_DATE',
  WorkId = 'WORK_ID',
  WorkStatus = 'WORK_STATUS',
  WorkType = 'WORK_TYPE'
}

/** An institution offered as a work filter value */
export type WorkFilterInstitution = {
  __typename?: 'WorkFilterInstitution';
  /** Thoth ID of the institution */
  institutionId: Scalars['Uuid']['output'];
  /** Name of the institution */
  institutionName: Scalars['String']['output'];
  /** ROR identifier of the institution */
  ror?: Maybe<Scalars['Ror']['output']>;
};

/** The filter values of a set of publishers' works: every list is complete, deduplicated and sorted */
export type WorkFilterOptions = {
  __typename?: 'WorkFilterOptions';
  /** Every institution of an affiliation of a contribution to one of the works, ordered by name, then ID */
  affiliationInstitutions: Array<WorkFilterInstitution>;
  /** Every institution that funds one of the works, ordered by name, then ID */
  fundingInstitutions: Array<WorkFilterInstitution>;
  /** Every language code on a language record of one of the works, ordered by code */
  languageCodes: Array<LanguageCode>;
  /** Every requested publisher, including one with no works, ordered by name, then ID */
  publishers: Array<WorkFilterPublisher>;
  /** Every series that issues one of the works, or that issues the parent work of one of the works that is a book chapter (the parent may belong to another publisher), ordered by name, then ID */
  series: Array<WorkFilterSeries>;
  /** Every work type of the works, ordered by its database label */
  workTypes: Array<WorkType>;
};

/** A publisher offered as a work filter value */
export type WorkFilterPublisher = {
  __typename?: 'WorkFilterPublisher';
  /** Thoth ID of the publisher */
  publisherId: Scalars['Uuid']['output'];
  /** Name of the publisher */
  publisherName: Scalars['String']['output'];
};

/** A series offered as a work filter value */
export type WorkFilterSeries = {
  __typename?: 'WorkFilterSeries';
  /** Electronic ISSN of the series */
  issnDigital?: Maybe<Scalars['String']['output']>;
  /** Print ISSN of the series */
  issnPrint?: Maybe<Scalars['String']['output']>;
  /** Thoth ID of the series */
  seriesId: Scalars['Uuid']['output'];
  /** Name of the series */
  seriesName: Scalars['String']['output'];
  /** Type of the series */
  seriesType: SeriesType;
};

/** Field and order to use when sorting works list */
export type WorkOrderBy = {
  direction: Direction;
  field: WorkField;
};

/** A relationship between two works, e.g. a book and one of its chapters, or an original and its translation. */
export type WorkRelation = {
  __typename?: 'WorkRelation';
  /** Date and time at which the work relation record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Get the other work in the relationship */
  relatedWork: Work;
  /** Thoth ID of the other work in the relationship */
  relatedWorkId: Scalars['Uuid']['output'];
  /** Number representing this work relation's position in an ordered list of relations of the same type within the work */
  relationOrdinal: Scalars['Int']['output'];
  /** Nature of the relationship */
  relationType: RelationType;
  /** Thoth ID of the work to which this work relation belongs */
  relatorWorkId: Scalars['Uuid']['output'];
  /** Date and time at which the work relation record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** Thoth ID of the work relation */
  workRelationId: Scalars['Uuid']['output'];
};

/** Field to use when sorting work relations list */
export enum WorkRelationField {
  CreatedAt = 'CREATED_AT',
  RelatedWorkId = 'RELATED_WORK_ID',
  RelationOrdinal = 'RELATION_ORDINAL',
  RelationType = 'RELATION_TYPE',
  RelatorWorkId = 'RELATOR_WORK_ID',
  UpdatedAt = 'UPDATED_AT',
  WorkRelationId = 'WORK_RELATION_ID'
}

/** Field and order to use when sorting work relations list */
export type WorkRelationOrderBy = {
  direction: Direction;
  field: WorkRelationField;
};

/** A resource linked to a work but not embedded in the work text. */
export type WorkResource = {
  __typename?: 'WorkResource';
  /** Attribution for the resource source/author */
  attribution?: Maybe<Scalars['String']['output']>;
  /** Date and time at which the resource record was created */
  createdAt: Scalars['Timestamp']['output'];
  /** Date associated with the additional resource */
  date?: Maybe<Scalars['Date']['output']>;
  /** Description of the additional resource */
  description?: Maybe<Scalars['String']['output']>;
  /** DOI of the resource as full URL, using the HTTPS scheme and the doi.org domain */
  doi?: Maybe<Scalars['Doi']['output']>;
  /** Get the hosted file linked to this resource */
  file?: Maybe<File>;
  /** Handle identifier of the resource */
  handle?: Maybe<Scalars['String']['output']>;
  /** Number representing this resource's position in an ordered list of resources within the work */
  resourceOrdinal: Scalars['Int']['output'];
  /** Type of additional resource */
  resourceType: Scalars['String']['output'];
  /** Title of the additional resource */
  title: Scalars['String']['output'];
  /** Date and time at which the resource record was last updated */
  updatedAt: Scalars['Timestamp']['output'];
  /** URL of the additional resource */
  url?: Maybe<Scalars['String']['output']>;
  /** Get the work linked to this resource */
  work: Work;
  /** Thoth ID of the work to which this resource belongs */
  workId: Scalars['Uuid']['output'];
  /** Thoth ID of the work resource */
  workResourceId: Scalars['Uuid']['output'];
};


/** A resource linked to a work but not embedded in the work text. */
export type WorkResourceDescriptionArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};


/** A resource linked to a work but not embedded in the work text. */
export type WorkResourceTitleArgs = {
  markupFormat?: InputMaybe<MarkupFormat>;
};

/** Publication status of a work throughout its lifecycle. For a visual representation of the workflow, refer to the work status flowchart https://github.com/thoth-pub/thoth/wiki/Thoth_Works#work-status-flowchart */
export enum WorkStatus {
  /** The work is published and currently available. This status indicates that the work is officially released. */
  Active = 'ACTIVE',
  /** The work has been permanently cancelled and will not be published. */
  Cancelled = 'CANCELLED',
  /** The work is in progress and is expected to be published. This is the typical status for a work that has not yet been released but is planned for publication. */
  Forthcoming = 'FORTHCOMING',
  /** The work's release has been delayed indefinitely. It may be resumed at a later time, but currently, no publication date is set. */
  PostponedIndefinitely = 'POSTPONED_INDEFINITELY',
  /** The work has been replaced by a new edition, with the previous edition now considered outdated. The two editions should be linked using a `WorkRelation` of type `REPLACES`/`IS_REPLACED_BY`. */
  Superseded = 'SUPERSEDED',
  /** The work has been withdrawn from publication and will be removed from all distribution channels. This status indicates that the work is no longer available for sale or distribution and will no longer be accessible. */
  Withdrawn = 'WITHDRAWN'
}

/** Type of a work */
export enum WorkType {
  /** Section of a larger parent work */
  BookChapter = 'BOOK_CHAPTER',
  /** Group of volumes published together forming a single work */
  BookSet = 'BOOK_SET',
  /** Collection of short works by different authors on a single theme */
  EditedBook = 'EDITED_BOOK',
  /** Single publication within a series of collections of related articles */
  JournalIssue = 'JOURNAL_ISSUE',
  /** Long-form work on a single theme, by a small number of authors */
  Monograph = 'MONOGRAPH',
  /** Work used for educational purposes */
  Textbook = 'TEXTBOOK'
}

export type CreateAbstractMutationVariables = Exact<{
  data: NewAbstract;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type CreateAbstractMutation = { __typename?: 'MutationRoot', createAbstract: (
    { __typename?: 'Abstract' }
    & { ' $fragmentRefs'?: { 'AbstractFragmentFragment': AbstractFragmentFragment } }
  ) };

export type UpdateAbstractMutationVariables = Exact<{
  data: PatchAbstract;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type UpdateAbstractMutation = { __typename?: 'MutationRoot', updateAbstract: (
    { __typename?: 'Abstract' }
    & { ' $fragmentRefs'?: { 'AbstractFragmentFragment': AbstractFragmentFragment } }
  ) };

export type DeleteAbstractMutationVariables = Exact<{
  abstractId: Scalars['Uuid']['input'];
}>;


export type DeleteAbstractMutation = { __typename?: 'MutationRoot', deleteAbstract: { __typename?: 'Abstract', abstractId: any } };

export type CreateAdditionalResourceMutationVariables = Exact<{
  data: NewAdditionalResource;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type CreateAdditionalResourceMutation = { __typename?: 'MutationRoot', createAdditionalResource: (
    { __typename?: 'WorkResource' }
    & { ' $fragmentRefs'?: { 'WorkResourceFragmentFragment': WorkResourceFragmentFragment } }
  ) };

export type UpdateAdditionalResourceMutationVariables = Exact<{
  data: PatchAdditionalResource;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type UpdateAdditionalResourceMutation = { __typename?: 'MutationRoot', updateAdditionalResource: (
    { __typename?: 'WorkResource' }
    & { ' $fragmentRefs'?: { 'WorkResourceFragmentFragment': WorkResourceFragmentFragment } }
  ) };

export type DeleteAdditionalResourceMutationVariables = Exact<{
  additionalResourceId: Scalars['Uuid']['input'];
}>;


export type DeleteAdditionalResourceMutation = { __typename?: 'MutationRoot', deleteAdditionalResource: (
    { __typename?: 'WorkResource' }
    & { ' $fragmentRefs'?: { 'WorkResourceFragmentFragment': WorkResourceFragmentFragment } }
  ) };

export type MoveAdditionalResourceMutationVariables = Exact<{
  additionalResourceId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveAdditionalResourceMutation = { __typename?: 'MutationRoot', moveAdditionalResource: (
    { __typename?: 'WorkResource' }
    & { ' $fragmentRefs'?: { 'WorkResourceFragmentFragment': WorkResourceFragmentFragment } }
  ) };

export type CreateAffiliationMutationVariables = Exact<{
  data: NewAffiliation;
}>;


export type CreateAffiliationMutation = { __typename?: 'MutationRoot', createAffiliation: (
    { __typename?: 'Affiliation' }
    & { ' $fragmentRefs'?: { 'AffiliationFragmentFragment': AffiliationFragmentFragment } }
  ) };

export type UpdateAffiliationMutationVariables = Exact<{
  data: PatchAffiliation;
}>;


export type UpdateAffiliationMutation = { __typename?: 'MutationRoot', updateAffiliation: (
    { __typename?: 'Affiliation' }
    & { ' $fragmentRefs'?: { 'AffiliationFragmentFragment': AffiliationFragmentFragment } }
  ) };

export type DeleteAffiliationMutationVariables = Exact<{
  affiliationId: Scalars['Uuid']['input'];
}>;


export type DeleteAffiliationMutation = { __typename?: 'MutationRoot', deleteAffiliation: { __typename?: 'Affiliation', affiliationId: any } };

export type MoveAffiliationMutationVariables = Exact<{
  affiliationId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveAffiliationMutation = { __typename?: 'MutationRoot', moveAffiliation: (
    { __typename?: 'Affiliation' }
    & { ' $fragmentRefs'?: { 'AffiliationFragmentFragment': AffiliationFragmentFragment } }
  ) };

export type CreateAwardMutationVariables = Exact<{
  data: NewAward;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type CreateAwardMutation = { __typename?: 'MutationRoot', createAward: (
    { __typename?: 'Award' }
    & { ' $fragmentRefs'?: { 'AwardFragmentFragment': AwardFragmentFragment } }
  ) };

export type UpdateAwardMutationVariables = Exact<{
  data: PatchAward;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type UpdateAwardMutation = { __typename?: 'MutationRoot', updateAward: (
    { __typename?: 'Award' }
    & { ' $fragmentRefs'?: { 'AwardFragmentFragment': AwardFragmentFragment } }
  ) };

export type DeleteAwardMutationVariables = Exact<{
  awardId: Scalars['Uuid']['input'];
}>;


export type DeleteAwardMutation = { __typename?: 'MutationRoot', deleteAward: (
    { __typename?: 'Award' }
    & { ' $fragmentRefs'?: { 'AwardFragmentFragment': AwardFragmentFragment } }
  ) };

export type MoveAwardMutationVariables = Exact<{
  awardId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveAwardMutation = { __typename?: 'MutationRoot', moveAward: (
    { __typename?: 'Award' }
    & { ' $fragmentRefs'?: { 'AwardFragmentFragment': AwardFragmentFragment } }
  ) };

export type CreateBookReviewMutationVariables = Exact<{
  data: NewBookReview;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type CreateBookReviewMutation = { __typename?: 'MutationRoot', createBookReview: (
    { __typename?: 'BookReview' }
    & { ' $fragmentRefs'?: { 'BookReviewFragmentFragment': BookReviewFragmentFragment } }
  ) };

export type UpdateBookReviewMutationVariables = Exact<{
  data: PatchBookReview;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type UpdateBookReviewMutation = { __typename?: 'MutationRoot', updateBookReview: (
    { __typename?: 'BookReview' }
    & { ' $fragmentRefs'?: { 'BookReviewFragmentFragment': BookReviewFragmentFragment } }
  ) };

export type DeleteBookReviewMutationVariables = Exact<{
  bookReviewId: Scalars['Uuid']['input'];
}>;


export type DeleteBookReviewMutation = { __typename?: 'MutationRoot', deleteBookReview: (
    { __typename?: 'BookReview' }
    & { ' $fragmentRefs'?: { 'BookReviewFragmentFragment': BookReviewFragmentFragment } }
  ) };

export type MoveBookReviewMutationVariables = Exact<{
  bookReviewId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveBookReviewMutation = { __typename?: 'MutationRoot', moveBookReview: (
    { __typename?: 'BookReview' }
    & { ' $fragmentRefs'?: { 'BookReviewFragmentFragment': BookReviewFragmentFragment } }
  ) };

export type GetBooksQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  direction?: InputMaybe<Direction>;
  filter?: InputMaybe<Scalars['String']['input']>;
  workStatus?: InputMaybe<WorkStatus>;
  field?: InputMaybe<WorkField>;
  updatedAtWithRelations?: InputMaybe<TimeExpression>;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetBooksQuery = { __typename?: 'QueryRoot', books: Array<(
    { __typename?: 'Work' }
    & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
  )> };

export type GetBooksCountQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  workStatus?: InputMaybe<WorkStatus>;
  updatedAtWithRelations?: InputMaybe<TimeExpression>;
  publicationDate?: InputMaybe<TimeExpression>;
  workStatuses?: InputMaybe<Array<WorkStatus> | WorkStatus>;
}>;


export type GetBooksCountQuery = { __typename?: 'QueryRoot', bookCount: number };

export type GetBooksCountsByDatesQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  workStatuses?: InputMaybe<Array<WorkStatus> | WorkStatus>;
  d0?: InputMaybe<TimeExpression>;
  d1?: InputMaybe<TimeExpression>;
  d2?: InputMaybe<TimeExpression>;
  d3?: InputMaybe<TimeExpression>;
  d4?: InputMaybe<TimeExpression>;
  d5?: InputMaybe<TimeExpression>;
  d6?: InputMaybe<TimeExpression>;
  d7?: InputMaybe<TimeExpression>;
  d8?: InputMaybe<TimeExpression>;
  d9?: InputMaybe<TimeExpression>;
  d10?: InputMaybe<TimeExpression>;
  d11?: InputMaybe<TimeExpression>;
  d12?: InputMaybe<TimeExpression>;
}>;


export type GetBooksCountsByDatesQuery = { __typename?: 'QueryRoot', m0: number, m1: number, m2: number, m3: number, m4: number, m5: number, m6: number, m7: number, m8: number, m9: number, m10: number, m11: number, m12: number };

export type GetBooksStatusCountsQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
}>;


export type GetBooksStatusCountsQuery = { __typename?: 'QueryRoot', total: number, active: number, forthcoming: number };

export type CreateContributionMutationVariables = Exact<{
  data: NewContribution;
}>;


export type CreateContributionMutation = { __typename?: 'MutationRoot', createContribution: { __typename?: 'Contribution', workId: any, contributionId: any } };

export type DeleteContributionMutationVariables = Exact<{
  contributionId: Scalars['Uuid']['input'];
}>;


export type DeleteContributionMutation = { __typename?: 'MutationRoot', deleteContribution: { __typename?: 'Contribution', workId: any } };

export type UpdateContributionMutationVariables = Exact<{
  data: PatchContribution;
}>;


export type UpdateContributionMutation = { __typename?: 'MutationRoot', updateContribution: { __typename?: 'Contribution', workId: any } };

export type MoveContributionMutationVariables = Exact<{
  contributionId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveContributionMutation = { __typename?: 'MutationRoot', moveContribution: { __typename?: 'Contribution', workId: any } };

export type CreateBiographyMutationVariables = Exact<{
  data: NewBiography;
  markupFormat: MarkupFormat;
}>;


export type CreateBiographyMutation = { __typename?: 'MutationRoot', createBiography: (
    { __typename?: 'Biography' }
    & { ' $fragmentRefs'?: { 'BiographyFragmentFragment': BiographyFragmentFragment } }
  ) };

export type UpdateBiographyMutationVariables = Exact<{
  data: PatchBiography;
  markupFormat: MarkupFormat;
}>;


export type UpdateBiographyMutation = { __typename?: 'MutationRoot', updateBiography: (
    { __typename?: 'Biography' }
    & { ' $fragmentRefs'?: { 'BiographyFragmentFragment': BiographyFragmentFragment } }
  ) };

export type DeleteBiographyMutationVariables = Exact<{
  biographyId: Scalars['Uuid']['input'];
}>;


export type DeleteBiographyMutation = { __typename?: 'MutationRoot', deleteBiography: (
    { __typename?: 'Biography' }
    & { ' $fragmentRefs'?: { 'BiographyFragmentFragment': BiographyFragmentFragment } }
  ) };

export type GetContributionBiographiesQueryVariables = Exact<{
  contributionId: Scalars['Uuid']['input'];
}>;


export type GetContributionBiographiesQuery = { __typename?: 'QueryRoot', contribution: { __typename?: 'Contribution', biographies: Array<(
      { __typename?: 'Biography', contributionId: any, work: { __typename?: 'Work', workId: any } }
      & { ' $fragmentRefs'?: { 'BiographyFragmentFragment': BiographyFragmentFragment } }
    )> } };

export type GetContributorsQueryVariables = Exact<{
  filter?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetContributorsQuery = { __typename?: 'QueryRoot', contributors: Array<{ __typename?: 'Contributor', orcid?: any | null, fullName: string, firstName?: string | null, lastName: string, website?: string | null, updatedAt: any, contributorId: any, contributions: Array<{ __typename?: 'Contribution', work: { __typename?: 'Work', titles: Array<{ __typename?: 'Title', canonical: boolean, title: string }> } }> }> };

export type GetContributorsByOrcidsQueryVariables = Exact<{
  orcids: Array<Scalars['Orcid']['input']> | Scalars['Orcid']['input'];
}>;


export type GetContributorsByOrcidsQuery = { __typename?: 'QueryRoot', contributorsByOrcids: Array<{ __typename?: 'Contributor', orcid?: any | null, fullName: string, firstName?: string | null, lastName: string, website?: string | null, updatedAt: any, contributorId: any, contributions: Array<{ __typename?: 'Contribution', work: { __typename?: 'Work', titles: Array<{ __typename?: 'Title', canonical: boolean, title: string }> } }> }> };

export type GetLinkedPublishersQueryVariables = Exact<{
  contributorId: Scalars['Uuid']['input'];
  offset: Scalars['Int']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetLinkedPublishersQuery = { __typename?: 'QueryRoot', contributor: { __typename?: 'Contributor', contributions: Array<{ __typename?: 'Contribution', work: { __typename?: 'Work', imprint: { __typename?: 'Imprint', publisherId: any } } }> } };

export type CreateContributorMutationVariables = Exact<{
  data: NewContributor;
}>;


export type CreateContributorMutation = { __typename?: 'MutationRoot', createContributor: (
    { __typename?: 'Contributor' }
    & { ' $fragmentRefs'?: { 'ContributorFragmentFragment': ContributorFragmentFragment } }
  ) };

export type UpdateContributorMutationVariables = Exact<{
  data: PatchContributor;
}>;


export type UpdateContributorMutation = { __typename?: 'MutationRoot', updateContributor: (
    { __typename?: 'Contributor' }
    & { ' $fragmentRefs'?: { 'ContributorFragmentFragment': ContributorFragmentFragment } }
  ) };

export type GetContributorQueryVariables = Exact<{
  contributorId: Scalars['Uuid']['input'];
}>;


export type GetContributorQuery = { __typename?: 'QueryRoot', contributor: (
    { __typename?: 'Contributor' }
    & { ' $fragmentRefs'?: { 'ContributorFragmentFragment': ContributorFragmentFragment } }
  ) };

export type CreateEndorsementMutationVariables = Exact<{
  markupFormat?: InputMaybe<MarkupFormat>;
  data: NewEndorsement;
}>;


export type CreateEndorsementMutation = { __typename?: 'MutationRoot', createEndorsement: { __typename?: 'Endorsement', endorsementId: any, workId: any, authorName: string, authorOrcid?: any | null, authorRole?: string | null, authorInstitutionId?: any | null, url?: string | null, text?: string | null, endorsementOrdinal: number, authorInstitution?: { __typename?: 'Institution', institutionId: any, institutionName: string, ror?: any | null } | null } };

export type UpdateEndorsementMutationVariables = Exact<{
  markupFormat?: InputMaybe<MarkupFormat>;
  data: PatchEndorsement;
}>;


export type UpdateEndorsementMutation = { __typename?: 'MutationRoot', updateEndorsement: { __typename?: 'Endorsement', endorsementId: any, workId: any, authorName: string, authorOrcid?: any | null, authorRole?: string | null, authorInstitutionId?: any | null, url?: string | null, text?: string | null, endorsementOrdinal: number, authorInstitution?: { __typename?: 'Institution', institutionId: any, institutionName: string, ror?: any | null } | null } };

export type DeleteEndorsementMutationVariables = Exact<{
  endorsementId: Scalars['Uuid']['input'];
}>;


export type DeleteEndorsementMutation = { __typename?: 'MutationRoot', deleteEndorsement: { __typename?: 'Endorsement', endorsementId: any, workId: any, authorName: string, authorOrcid?: any | null, authorRole?: string | null, authorInstitutionId?: any | null, url?: string | null, text?: string | null, endorsementOrdinal: number, authorInstitution?: { __typename?: 'Institution', institutionId: any, institutionName: string, ror?: any | null } | null } };

export type MoveEndorsementMutationVariables = Exact<{
  endorsementId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveEndorsementMutation = { __typename?: 'MutationRoot', moveEndorsement: { __typename?: 'Endorsement', endorsementId: any, workId: any, authorName: string, authorOrcid?: any | null, authorRole?: string | null, authorInstitutionId?: any | null, url?: string | null, text?: string | null, endorsementOrdinal: number, authorInstitution?: { __typename?: 'Institution', institutionId: any, institutionName: string, ror?: any | null } | null } };

export type CreateWorkFeaturedVideoMutationVariables = Exact<{
  data: NewWorkFeaturedVideo;
}>;


export type CreateWorkFeaturedVideoMutation = { __typename?: 'MutationRoot', createWorkFeaturedVideo: (
    { __typename?: 'WorkFeaturedVideo' }
    & { ' $fragmentRefs'?: { 'WorkFeaturedVideoFragmentFragment': WorkFeaturedVideoFragmentFragment } }
  ) };

export type UpdateWorkFeaturedVideoMutationVariables = Exact<{
  data: PatchWorkFeaturedVideo;
}>;


export type UpdateWorkFeaturedVideoMutation = { __typename?: 'MutationRoot', updateWorkFeaturedVideo: (
    { __typename?: 'WorkFeaturedVideo' }
    & { ' $fragmentRefs'?: { 'WorkFeaturedVideoFragmentFragment': WorkFeaturedVideoFragmentFragment } }
  ) };

export type DeleteWorkFeaturedVideoMutationVariables = Exact<{
  workFeaturedVideoId: Scalars['Uuid']['input'];
}>;


export type DeleteWorkFeaturedVideoMutation = { __typename?: 'MutationRoot', deleteWorkFeaturedVideo: (
    { __typename?: 'WorkFeaturedVideo' }
    & { ' $fragmentRefs'?: { 'WorkFeaturedVideoFragmentFragment': WorkFeaturedVideoFragmentFragment } }
  ) };

export type CreateFundingMutationVariables = Exact<{
  data: NewFunding;
}>;


export type CreateFundingMutation = { __typename?: 'MutationRoot', createFunding: (
    { __typename?: 'Funding' }
    & { ' $fragmentRefs'?: { 'FundingFragmentFragment': FundingFragmentFragment } }
  ) };

export type UpdateFundingMutationVariables = Exact<{
  data: PatchFunding;
}>;


export type UpdateFundingMutation = { __typename?: 'MutationRoot', updateFunding: (
    { __typename?: 'Funding' }
    & { ' $fragmentRefs'?: { 'FundingFragmentFragment': FundingFragmentFragment } }
  ) };

export type DeleteFundingMutationVariables = Exact<{
  fundingId: Scalars['Uuid']['input'];
}>;


export type DeleteFundingMutation = { __typename?: 'MutationRoot', deleteFunding: (
    { __typename?: 'Funding' }
    & { ' $fragmentRefs'?: { 'FundingFragmentFragment': FundingFragmentFragment } }
  ) };

export type CreateImprintMutationVariables = Exact<{
  data: NewImprint;
}>;


export type CreateImprintMutation = { __typename?: 'MutationRoot', createImprint: { __typename?: 'Imprint', imprintId: any } };

export type UpdateImprintMutationVariables = Exact<{
  data: PatchImprint;
}>;


export type UpdateImprintMutation = { __typename?: 'MutationRoot', updateImprint: { __typename?: 'Imprint', imprintId: any, imprintName: string, imprintUrl?: string | null, updatedAt: any, crossmarkDoi?: any | null, defaultCurrency?: CurrencyCode | null, defaultLocale?: LocaleCode | null, defaultPlace?: string | null, publisher: { __typename?: 'Publisher', publisherName: string } } };

export type UpdateImprintAdminMutationVariables = Exact<{
  data: PatchImprint;
}>;


export type UpdateImprintAdminMutation = { __typename?: 'MutationRoot', updateImprint: { __typename?: 'Imprint', imprintId: any, imprintName: string, imprintUrl?: string | null, updatedAt: any, crossmarkDoi?: any | null, defaultCurrency?: CurrencyCode | null, defaultLocale?: LocaleCode | null, defaultPlace?: string | null, s3Bucket?: string | null, cdnDomain?: string | null, cloudfrontDistId?: string | null, publisher: { __typename?: 'Publisher', publisherName: string } } };

export type DeleteImprintMutationVariables = Exact<{
  imprintId: Scalars['Uuid']['input'];
}>;


export type DeleteImprintMutation = { __typename?: 'MutationRoot', deleteImprint: { __typename?: 'Imprint', imprintId: any } };

export type GetImprintsCountQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
}>;


export type GetImprintsCountQuery = { __typename?: 'QueryRoot', imprintCount: number };

export type GetImprintsQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
}>;


export type GetImprintsQuery = { __typename?: 'QueryRoot', imprints: Array<{ __typename?: 'Imprint', imprintId: any, imprintName: string, imprintUrl?: string | null, updatedAt: any, crossmarkDoi?: any | null, defaultCurrency?: CurrencyCode | null, defaultLocale?: LocaleCode | null, defaultPlace?: string | null, publisher: { __typename?: 'Publisher', publisherName: string } }> };

export type GetImprintsAdminQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
}>;


export type GetImprintsAdminQuery = { __typename?: 'QueryRoot', imprints: Array<{ __typename?: 'Imprint', imprintId: any, imprintName: string, imprintUrl?: string | null, updatedAt: any, crossmarkDoi?: any | null, defaultCurrency?: CurrencyCode | null, defaultLocale?: LocaleCode | null, defaultPlace?: string | null, s3Bucket?: string | null, cdnDomain?: string | null, cloudfrontDistId?: string | null, publisher: { __typename?: 'Publisher', publisherName: string } }> };

export type GetInstitutionsQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  filter?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetInstitutionsQuery = { __typename?: 'QueryRoot', institutions: Array<{ __typename?: 'Institution', institutionId: any, institutionName: string, institutionDoi?: any | null, ror?: any | null, countryCode?: CountryCode | null, updatedAt: any }> };

export type GetInstitutionsCountQueryVariables = Exact<{
  filter?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetInstitutionsCountQuery = { __typename?: 'QueryRoot', institutionCount: number };

export type CreateLanguageMutationVariables = Exact<{
  data: NewLanguage;
}>;


export type CreateLanguageMutation = { __typename?: 'MutationRoot', createLanguage: (
    { __typename?: 'Language' }
    & { ' $fragmentRefs'?: { 'LanguageFragmentFragment': LanguageFragmentFragment } }
  ) };

export type UpdateLanguageMutationVariables = Exact<{
  data: PatchLanguage;
}>;


export type UpdateLanguageMutation = { __typename?: 'MutationRoot', updateLanguage: (
    { __typename?: 'Language' }
    & { ' $fragmentRefs'?: { 'LanguageFragmentFragment': LanguageFragmentFragment } }
  ) };

export type DeleteLanguageMutationVariables = Exact<{
  languageId: Scalars['Uuid']['input'];
}>;


export type DeleteLanguageMutation = { __typename?: 'MutationRoot', deleteLanguage: { __typename?: 'Language', languageId: any } };

export type CreateLocationMutationVariables = Exact<{
  data: NewLocation;
}>;


export type CreateLocationMutation = { __typename?: 'MutationRoot', createLocation: (
    { __typename?: 'Location' }
    & { ' $fragmentRefs'?: { 'LocationFragmentFragment': LocationFragmentFragment } }
  ) };

export type UpdateLocationMutationVariables = Exact<{
  data: PatchLocation;
}>;


export type UpdateLocationMutation = { __typename?: 'MutationRoot', updateLocation: (
    { __typename?: 'Location' }
    & { ' $fragmentRefs'?: { 'LocationFragmentFragment': LocationFragmentFragment } }
  ) };

export type DeleteLocationMutationVariables = Exact<{
  locationId: Scalars['Uuid']['input'];
}>;


export type DeleteLocationMutation = { __typename?: 'MutationRoot', deleteLocation: { __typename?: 'Location', locationId: any } };

export type CreatePriceMutationVariables = Exact<{
  data: NewPrice;
}>;


export type CreatePriceMutation = { __typename?: 'MutationRoot', createPrice: (
    { __typename?: 'Price' }
    & { ' $fragmentRefs'?: { 'PriceFragmentFragment': PriceFragmentFragment } }
  ) };

export type DeletePriceMutationVariables = Exact<{
  priceId: Scalars['Uuid']['input'];
}>;


export type DeletePriceMutation = { __typename?: 'MutationRoot', deletePrice: { __typename?: 'Price', priceId: any } };

export type UpdatePriceMutationVariables = Exact<{
  data: PatchPrice;
}>;


export type UpdatePriceMutation = { __typename?: 'MutationRoot', updatePrice: (
    { __typename?: 'Price' }
    & { ' $fragmentRefs'?: { 'PriceFragmentFragment': PriceFragmentFragment } }
  ) };

export type GetPublicationsQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
}>;


export type GetPublicationsQuery = { __typename?: 'QueryRoot', publications: Array<{ __typename?: 'Publication', isbn?: any | null, publicationId: any, publicationType: PublicationType, updatedAt: any, weightG?: number | null, weightOz?: number | null, widthMm?: number | null, widthIn?: number | null, heightMm?: number | null, heightIn?: number | null, depthMm?: number | null, depthIn?: number | null, work: { __typename?: 'Work', doi?: any | null, titles: Array<{ __typename?: 'Title', canonical: boolean, fullTitle: string, localeCode: LocaleCode, subtitle?: string | null, title: string, titleId: any }>, imprint: { __typename?: 'Imprint', publisher: { __typename?: 'Publisher', publisherName: string } } }, prices: Array<{ __typename?: 'Price', unitPrice: number, priceId: any, currencyCode: CurrencyCode }>, locations: Array<{ __typename?: 'Location', canonical: boolean, fullTextUrl?: string | null, landingPage?: string | null, locationPlatform: LocationPlatform, locationId: any }> }> };

export type CreatePublicationMutationVariables = Exact<{
  data: NewPublication;
}>;


export type CreatePublicationMutation = { __typename?: 'MutationRoot', createPublication: { __typename?: 'Publication', publicationId: any, work: { __typename?: 'Work', doi?: any | null, titles: Array<{ __typename?: 'Title', canonical: boolean, fullTitle: string, localeCode: LocaleCode, subtitle?: string | null, title: string, titleId: any }>, imprint: { __typename?: 'Imprint', publisher: { __typename?: 'Publisher', publisherName: string } } }, prices: Array<{ __typename?: 'Price', unitPrice: number, priceId: any, currencyCode: CurrencyCode }> } };

export type UpdatePublicationMutationVariables = Exact<{
  data: PatchPublication;
}>;


export type UpdatePublicationMutation = { __typename?: 'MutationRoot', updatePublication: { __typename?: 'Publication', publicationId: any } };

export type DeletePublicationMutationVariables = Exact<{
  publicationId: Scalars['Uuid']['input'];
}>;


export type DeletePublicationMutation = { __typename?: 'MutationRoot', deletePublication: { __typename?: 'Publication', publicationId: any } };

export type CreateContactMutationVariables = Exact<{
  data: NewContact;
}>;


export type CreateContactMutation = { __typename?: 'MutationRoot', createContact: { __typename?: 'Contact', contactId: any, contactType: ContactType, email: string } };

export type UpdateContactMutationVariables = Exact<{
  data: PatchContact;
}>;


export type UpdateContactMutation = { __typename?: 'MutationRoot', updateContact: { __typename?: 'Contact', contactId: any, contactType: ContactType, email: string } };

export type DeleteContactMutationVariables = Exact<{
  contactId: Scalars['Uuid']['input'];
}>;


export type DeleteContactMutation = { __typename?: 'MutationRoot', deleteContact: { __typename?: 'Contact', contactId: any } };

export type CreatePublisherMutationVariables = Exact<{
  data: NewPublisher;
}>;


export type CreatePublisherMutation = { __typename?: 'MutationRoot', createPublisher: { __typename?: 'Publisher', publisherId: any } };

export type SetPublisherMetricsDashboardUrlMutationVariables = Exact<{
  publisherId: Scalars['Uuid']['input'];
  metricsDashboardUrl?: InputMaybe<Scalars['String']['input']>;
}>;


export type SetPublisherMetricsDashboardUrlMutation = { __typename?: 'MutationRoot', setPublisherMetricsDashboardUrl: { __typename?: 'Publisher', publisherId: any, metricsDashboardUrl?: string | null } };

export type ReplacePublisherServiceConfigurationMutationVariables = Exact<{
  data: ReplacePublisherServiceConfigurationInput;
}>;


export type ReplacePublisherServiceConfigurationMutation = { __typename?: 'MutationRoot', replacePublisherServiceConfiguration: { __typename?: 'PublisherServiceConfiguration', subscriptionPackage: ThothPackage, effectiveCapabilities: Array<PublisherCapability>, updatedAt: any, enabledDistributionPlatforms: Array<{ __typename?: 'PublisherDistributionPlatformAssignment', platform: DistributionPlatform }> } };

export type GetPublishersQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  offset: Scalars['Int']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
}>;


export type GetPublishersQuery = { __typename?: 'QueryRoot', publishers: Array<(
    { __typename?: 'Publisher' }
    & { ' $fragmentRefs'?: { 'PublisherFragmentFragment': PublisherFragmentFragment } }
  )> };

export type GetPublisherQueryVariables = Exact<{
  publisherId: Scalars['Uuid']['input'];
}>;


export type GetPublisherQuery = { __typename?: 'QueryRoot', publisher: (
    { __typename?: 'Publisher' }
    & { ' $fragmentRefs'?: { 'PublisherFragmentFragment': PublisherFragmentFragment } }
  ) };

export type GetPublisherMetricsDashboardUrlQueryVariables = Exact<{
  publisherId: Scalars['Uuid']['input'];
}>;


export type GetPublisherMetricsDashboardUrlQuery = { __typename?: 'QueryRoot', publisher: { __typename?: 'Publisher', publisherId: any, metricsDashboardUrl?: string | null } };

export type GetPublisherAdminQueryVariables = Exact<{
  publisherId: Scalars['Uuid']['input'];
}>;


export type GetPublisherAdminQuery = { __typename?: 'QueryRoot', publisher: (
    { __typename?: 'Publisher', zitadelId?: string | null }
    & { ' $fragmentRefs'?: { 'PublisherFragmentFragment': PublisherFragmentFragment } }
  ) };

export type UpdatePublisherMutationVariables = Exact<{
  data: PatchPublisher;
}>;


export type UpdatePublisherMutation = { __typename?: 'MutationRoot', updatePublisher: (
    { __typename?: 'Publisher' }
    & { ' $fragmentRefs'?: { 'PublisherFragmentFragment': PublisherFragmentFragment } }
  ) };

export type GetPublisherServiceConfigurationQueryVariables = Exact<{
  publisherId: Scalars['Uuid']['input'];
}>;


export type GetPublisherServiceConfigurationQuery = { __typename?: 'QueryRoot', publisherServiceConfiguration: { __typename?: 'PublisherServiceConfiguration', subscriptionPackage: ThothPackage, effectiveCapabilities: Array<PublisherCapability>, updatedAt: any, enabledDistributionPlatforms: Array<{ __typename?: 'PublisherDistributionPlatformAssignment', platform: DistributionPlatform }> } };

export type GetPublisherServiceConfigurationReportQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  packages: Array<ThothPackage> | ThothPackage;
  enabledPlatforms: Array<DistributionPlatform> | DistributionPlatform;
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
  order: PublisherOrderBy;
}>;


export type GetPublisherServiceConfigurationReportQuery = { __typename?: 'QueryRoot', publisherServiceConfigurations: Array<{ __typename?: 'PublisherServiceConfigurationSummary', configuration: { __typename?: 'PublisherServiceConfiguration', subscriptionPackage: ThothPackage, updatedAt: any, publisher: { __typename?: 'Publisher', publisherId: any, publisherName: string }, enabledDistributionPlatforms: Array<{ __typename?: 'PublisherDistributionPlatformAssignment', platform: DistributionPlatform }> }, lastChange?: { __typename?: 'PublisherServiceConfigurationChange', changedAt: any } | null }> };

export type GetPublisherServiceConfigurationReportCountQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  packages: Array<ThothPackage> | ThothPackage;
  enabledPlatforms: Array<DistributionPlatform> | DistributionPlatform;
}>;


export type GetPublisherServiceConfigurationReportCountQuery = { __typename?: 'QueryRoot', publisherServiceConfigurationCount: number };

export type GetDistributionPlatformOptionsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetDistributionPlatformOptionsQuery = { __typename?: 'QueryRoot', distributionPlatformOptions: Array<{ __typename?: 'DistributionPlatformOption', platform: DistributionPlatform, displayLabel: string, assignable: boolean, linkedGroup?: DistributionPlatformGroup | null, backCatalogueBehaviour: BackCatalogueBehaviour }> };

export type CreateReferenceMutationVariables = Exact<{
  data: NewReference;
}>;


export type CreateReferenceMutation = { __typename?: 'MutationRoot', createReference: (
    { __typename?: 'Reference' }
    & { ' $fragmentRefs'?: { 'ReferenceFragmentFragment': ReferenceFragmentFragment } }
  ) };

export type UpdateReferenceMutationVariables = Exact<{
  data: PatchReference;
}>;


export type UpdateReferenceMutation = { __typename?: 'MutationRoot', updateReference: (
    { __typename?: 'Reference' }
    & { ' $fragmentRefs'?: { 'ReferenceFragmentFragment': ReferenceFragmentFragment } }
  ) };

export type DeleteReferenceMutationVariables = Exact<{
  referenceId: Scalars['Uuid']['input'];
}>;


export type DeleteReferenceMutation = { __typename?: 'MutationRoot', deleteReference: (
    { __typename?: 'Reference' }
    & { ' $fragmentRefs'?: { 'ReferenceFragmentFragment': ReferenceFragmentFragment } }
  ) };

export type MoveReferenceMutationVariables = Exact<{
  referenceId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveReferenceMutation = { __typename?: 'MutationRoot', moveReference: (
    { __typename?: 'Reference' }
    & { ' $fragmentRefs'?: { 'ReferenceFragmentFragment': ReferenceFragmentFragment } }
  ) };

export type CreateSeriesMutationVariables = Exact<{
  data: NewSeries;
}>;


export type CreateSeriesMutation = { __typename?: 'MutationRoot', createSeries: { __typename?: 'Series', seriesId: any } };

export type UpdateSeriesMutationVariables = Exact<{
  data: PatchSeries;
}>;


export type UpdateSeriesMutation = { __typename?: 'MutationRoot', updateSeries: { __typename?: 'Series', seriesId: any } };

export type DeleteSeriesMutationVariables = Exact<{
  seriesId: Scalars['Uuid']['input'];
}>;


export type DeleteSeriesMutation = { __typename?: 'MutationRoot', deleteSeries: { __typename?: 'Series', seriesId: any } };

export type CreateIssueMutationVariables = Exact<{
  data: NewIssue;
}>;


export type CreateIssueMutation = { __typename?: 'MutationRoot', createIssue: { __typename?: 'Issue', issueId: any } };

export type UpdateIssueMutationVariables = Exact<{
  data: PatchIssue;
}>;


export type UpdateIssueMutation = { __typename?: 'MutationRoot', updateIssue: { __typename?: 'Issue', issueId: any, issueOrdinal: number, seriesId: any, workId: any } };

export type DeleteIssueMutationVariables = Exact<{
  issueId: Scalars['Uuid']['input'];
}>;


export type DeleteIssueMutation = { __typename?: 'MutationRoot', deleteIssue: { __typename?: 'Issue', issueId: any } };

export type MoveIssueMutationVariables = Exact<{
  issueId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveIssueMutation = { __typename?: 'MutationRoot', moveIssue: { __typename?: 'Issue', issueId: any } };

export type GetSeriesesQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  direction?: InputMaybe<Direction>;
  field?: InputMaybe<SeriesField>;
  seriesTypes?: InputMaybe<Array<SeriesType> | SeriesType>;
}>;


export type GetSeriesesQuery = { __typename?: 'QueryRoot', serieses: Array<{ __typename?: 'Series', seriesId: any, seriesName: string, seriesType: SeriesType, issnPrint?: string | null, issnDigital?: string | null, updatedAt: any, imprintId: any, seriesUrl?: string | null, seriesCfpUrl?: string | null, seriesDescription?: string | null, imprint: { __typename?: 'Imprint', imprintName: string }, issues: Array<{ __typename?: 'Issue', issueId: any, issueOrdinal: number, work: { __typename?: 'Work', workId: any, title: string, coverUrl?: string | null } }> }> };

export type GetSeriesCountQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetSeriesCountQuery = { __typename?: 'QueryRoot', seriesCount: number };

export type GetSeriesQueryVariables = Exact<{
  seriesId: Scalars['Uuid']['input'];
}>;


export type GetSeriesQuery = { __typename?: 'QueryRoot', series: { __typename?: 'Series', seriesId: any, seriesName: string, seriesType: SeriesType, issnPrint?: string | null, issnDigital?: string | null, updatedAt: any, imprintId: any, seriesUrl?: string | null, seriesCfpUrl?: string | null, seriesDescription?: string | null, imprint: { __typename?: 'Imprint', imprintName: string }, issues: Array<{ __typename?: 'Issue', issueId: any, issueOrdinal: number, work: { __typename?: 'Work', workId: any, title: string, coverUrl?: string | null } }> } };

export type CreateSetMutationVariables = Exact<{
  data: NewWork;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type CreateSetMutation = { __typename?: 'MutationRoot', createWork: (
    { __typename?: 'Work' }
    & { ' $fragmentRefs'?: { 'SetFragmentFragment': SetFragmentFragment } }
  ) };

export type UpdateSetMutationVariables = Exact<{
  data: PatchWork;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type UpdateSetMutation = { __typename?: 'MutationRoot', updateWork: (
    { __typename?: 'Work' }
    & { ' $fragmentRefs'?: { 'SetFragmentFragment': SetFragmentFragment } }
  ) };

export type DeleteWorkMutationVariables = Exact<{
  workId: Scalars['Uuid']['input'];
}>;


export type DeleteWorkMutation = { __typename?: 'MutationRoot', deleteWork: { __typename?: 'Work', workId: any } };

export type MoveWorkRelationMutationVariables = Exact<{
  workRelationId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveWorkRelationMutation = { __typename?: 'MutationRoot', moveWorkRelation: { __typename?: 'WorkRelation', workRelationId: any } };

export type AddBookToSetMutationVariables = Exact<{
  data: NewWorkRelation;
}>;


export type AddBookToSetMutation = { __typename?: 'MutationRoot', createWorkRelation: { __typename?: 'WorkRelation', workRelationId: any } };

export type DeleteBookFromSetMutationVariables = Exact<{
  workRelationId: Scalars['Uuid']['input'];
}>;


export type DeleteBookFromSetMutation = { __typename?: 'MutationRoot', deleteWorkRelation: { __typename?: 'WorkRelation', workRelationId: any } };

export type GetSetsQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  direction?: InputMaybe<Direction>;
  field?: InputMaybe<WorkField>;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetSetsQuery = { __typename?: 'QueryRoot', works: Array<(
    { __typename?: 'Work' }
    & { ' $fragmentRefs'?: { 'SetFragmentFragment': SetFragmentFragment } }
  )> };

export type GetSetQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetSetQuery = { __typename?: 'QueryRoot', work: (
    { __typename?: 'Work' }
    & { ' $fragmentRefs'?: { 'SetFragmentFragment': SetFragmentFragment } }
  ) };

export type GetSetsCountQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
}>;


export type GetSetsCountQuery = { __typename?: 'QueryRoot', workCount: number };

export type GetBookSetWorksQueryVariables = Exact<{
  setId: Scalars['Uuid']['input'];
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetBookSetWorksQuery = { __typename?: 'QueryRoot', work: { __typename?: 'Work', relations: Array<{ __typename?: 'WorkRelation', relationOrdinal: number, workRelationId: any, relatedWorkId: any, relatedWork: { __typename?: 'Work', titles: Array<{ __typename?: 'Title', canonical: boolean, fullTitle: string, localeCode: LocaleCode, subtitle?: string | null, title: string, titleId: any }> } }> } };

export type CreateSubjectMutationVariables = Exact<{
  data: NewSubject;
}>;


export type CreateSubjectMutation = { __typename?: 'MutationRoot', createSubject: (
    { __typename?: 'Subject' }
    & { ' $fragmentRefs'?: { 'SubjectFragmentFragment': SubjectFragmentFragment } }
  ) };

export type UpdateSubjectMutationVariables = Exact<{
  data: PatchSubject;
}>;


export type UpdateSubjectMutation = { __typename?: 'MutationRoot', updateSubject: (
    { __typename?: 'Subject' }
    & { ' $fragmentRefs'?: { 'SubjectFragmentFragment': SubjectFragmentFragment } }
  ) };

export type DeleteSubjectMutationVariables = Exact<{
  subjectId: Scalars['Uuid']['input'];
}>;


export type DeleteSubjectMutation = { __typename?: 'MutationRoot', deleteSubject: (
    { __typename?: 'Subject' }
    & { ' $fragmentRefs'?: { 'SubjectFragmentFragment': SubjectFragmentFragment } }
  ) };

export type MoveSubjectMutationVariables = Exact<{
  subjectId: Scalars['Uuid']['input'];
  newOrdinal: Scalars['Int']['input'];
}>;


export type MoveSubjectMutation = { __typename?: 'MutationRoot', moveSubject: { __typename?: 'Subject', subjectId: any } };

export type CreateTitleMutationVariables = Exact<{
  data: NewTitle;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type CreateTitleMutation = { __typename?: 'MutationRoot', createTitle: (
    { __typename?: 'Title' }
    & { ' $fragmentRefs'?: { 'TitleFragmentFragment': TitleFragmentFragment } }
  ) };

export type UpdateTitleMutationVariables = Exact<{
  data: PatchTitle;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type UpdateTitleMutation = { __typename?: 'MutationRoot', updateTitle: (
    { __typename?: 'Title' }
    & { ' $fragmentRefs'?: { 'TitleFragmentFragment': TitleFragmentFragment } }
  ) };

export type DeleteTitleMutationVariables = Exact<{
  titleId: Scalars['Uuid']['input'];
}>;


export type DeleteTitleMutation = { __typename?: 'MutationRoot', deleteTitle: { __typename?: 'Title', titleId: any } };

export type GetUserQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserQuery = { __typename?: 'QueryRoot', me: { __typename?: 'Me', userId: string, email?: string | null, firstName?: string | null, lastName?: string | null, isSuperuser: boolean, publisherContexts: Array<{ __typename?: 'PublisherContext', publisher: { __typename?: 'Publisher', publisherName: string, publisherId: any, imprints: Array<{ __typename?: 'Imprint', imprintId: any, imprintName: string, imprintUrl?: string | null, updatedAt: any, crossmarkDoi?: any | null, defaultCurrency?: CurrencyCode | null, defaultLocale?: LocaleCode | null, defaultPlace?: string | null }> }, permissions: { __typename?: 'PublisherPermissions', publisherAdmin: boolean, workLifecycle: boolean, cdnWrite: boolean } }> } };

export type GetWorksByIdentifierFilterQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  filter: Scalars['String']['input'];
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetWorksByIdentifierFilterQuery = { __typename?: 'QueryRoot', works: Array<{ __typename?: 'Work', workId: any, doi?: any | null, imprintId: any, titles: Array<{ __typename?: 'Title', titleId: any, canonical: boolean, fullTitle: string, localeCode: LocaleCode, subtitle?: string | null, title: string }>, publications: Array<{ __typename?: 'Publication', isbn?: any | null }> }> };

export type GetPublicationsByIsbnFilterQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  filter: Scalars['String']['input'];
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetPublicationsByIsbnFilterQuery = { __typename?: 'QueryRoot', publications: Array<{ __typename?: 'Publication', publicationId: any, isbn?: any | null, work: { __typename?: 'Work', workId: any, doi?: any | null, imprintId: any, titles: Array<{ __typename?: 'Title', titleId: any, canonical: boolean, fullTitle: string, localeCode: LocaleCode, subtitle?: string | null, title: string }>, publications: Array<{ __typename?: 'Publication', isbn?: any | null }> } }> };

export type GetWorksByDoiGloballyQueryVariables = Exact<{
  filter: Scalars['String']['input'];
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetWorksByDoiGloballyQuery = { __typename?: 'QueryRoot', works: Array<{ __typename?: 'Work', workId: any, doi?: any | null, imprintId: any, languages: Array<{ __typename?: 'Language', languageCode: LanguageCode }> }> };

export type GetPublicationsByIsbnGloballyQueryVariables = Exact<{
  filter: Scalars['String']['input'];
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetPublicationsByIsbnGloballyQuery = { __typename?: 'QueryRoot', publications: Array<{ __typename?: 'Publication', publicationId: any, isbn?: any | null, work: { __typename?: 'Work', workId: any, doi?: any | null, imprintId: any, languages: Array<{ __typename?: 'Language', languageCode: LanguageCode }> } }> };

export type GetWorkRelationsForPreflightQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetWorkRelationsForPreflightQuery = { __typename?: 'QueryRoot', work: { __typename?: 'Work', workId: any, relations: Array<{ __typename?: 'WorkRelation', workRelationId: any, relatedWorkId: any, relationType: RelationType, relationOrdinal: number }> } };

export type GetWorkReferencesForPreflightQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type GetWorkReferencesForPreflightQuery = { __typename?: 'QueryRoot', work: { __typename?: 'Work', workId: any, references: Array<{ __typename?: 'Reference', referenceId: any, referenceOrdinal: number, doi?: any | null, unstructuredCitation?: string | null, isbn?: any | null, issn?: string | null }> } };

export type CreateWorkMutationVariables = Exact<{
  data: NewWork;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type CreateWorkMutation = { __typename?: 'MutationRoot', createWork: (
    { __typename?: 'Work' }
    & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
  ) };

export type DeleteWorkRelationMutationVariables = Exact<{
  workRelationId: Scalars['Uuid']['input'];
}>;


export type DeleteWorkRelationMutation = { __typename?: 'MutationRoot', deleteWorkRelation: { __typename?: 'WorkRelation', workRelationId: any } };

export type GetWorksQueryVariables = Exact<{
  offset: Scalars['Int']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  direction?: InputMaybe<Direction>;
  field?: InputMaybe<WorkField>;
  workStatus?: InputMaybe<WorkStatus>;
  filter?: InputMaybe<Scalars['String']['input']>;
  workTypes?: InputMaybe<Array<WorkType> | WorkType>;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetWorksQuery = { __typename?: 'QueryRoot', works: Array<(
    { __typename?: 'Work' }
    & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
  )> };

export type GetWorkQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetWorkQuery = { __typename?: 'QueryRoot', work: (
    { __typename?: 'Work' }
    & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
  ) };

export type UpdateWorkMutationVariables = Exact<{
  data: PatchWork;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type UpdateWorkMutation = { __typename?: 'MutationRoot', updateWork: (
    { __typename?: 'Work' }
    & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
  ) };

export type GetWorksCountQueryVariables = Exact<{
  publishers: Array<Scalars['Uuid']['input']> | Scalars['Uuid']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  workStatus?: InputMaybe<WorkStatus>;
  workTypes?: InputMaybe<Array<WorkType> | WorkType>;
}>;


export type GetWorksCountQuery = { __typename?: 'QueryRoot', workCount: number };

export type GetWorkChaptersQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetWorkChaptersQuery = { __typename?: 'QueryRoot', work: { __typename?: 'Work', relations: Array<{ __typename?: 'WorkRelation', workRelationId: any, relatedWork: (
        { __typename?: 'Work' }
        & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
      ) }> } };

export type GetWorkTranslationsQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetWorkTranslationsQuery = { __typename?: 'QueryRoot', work: { __typename?: 'Work', relations: Array<{ __typename?: 'WorkRelation', workRelationId: any, relatedWork: (
        { __typename?: 'Work' }
        & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
      ) }> } };

export type GetWorkEditionsQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetWorkEditionsQuery = { __typename?: 'QueryRoot', work: { __typename?: 'Work', relations: Array<{ __typename?: 'WorkRelation', workRelationId: any, relatedWork: (
        { __typename?: 'Work' }
        & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
      ) }> } };

export type GetWorkPrevEditionsQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetWorkPrevEditionsQuery = { __typename?: 'QueryRoot', work: { __typename?: 'Work', relations: Array<{ __typename?: 'WorkRelation', workRelationId: any, relatedWork: (
        { __typename?: 'Work' }
        & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
      ) }> } };

export type GetTranslatedWorksQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
  markupFormat?: InputMaybe<MarkupFormat>;
}>;


export type GetTranslatedWorksQuery = { __typename?: 'QueryRoot', work: { __typename?: 'Work', relations: Array<{ __typename?: 'WorkRelation', workRelationId: any, relatedWork: (
        { __typename?: 'Work' }
        & { ' $fragmentRefs'?: { 'WorkFragmentFragment': WorkFragmentFragment } }
      ) }> } };

export type CreateWorkRelationMutationVariables = Exact<{
  data: NewWorkRelation;
}>;


export type CreateWorkRelationMutation = { __typename?: 'MutationRoot', createWorkRelation: { __typename?: 'WorkRelation', workRelationId: any } };

export type GetWorkSetQueryVariables = Exact<{
  workId: Scalars['Uuid']['input'];
}>;


export type GetWorkSetQuery = { __typename?: 'QueryRoot', work: { __typename?: 'Work', relations: Array<{ __typename?: 'WorkRelation', workRelationId: any, relatedWork: { __typename?: 'Work', titles: Array<(
          { __typename?: 'Title' }
          & { ' $fragmentRefs'?: { 'TitleFragmentFragment': TitleFragmentFragment } }
        )> } }> } };

export type ContributorAdminListQueryVariables = Exact<{
  filter?: InputMaybe<Scalars['String']['input']>;
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type ContributorAdminListQuery = { __typename?: 'QueryRoot', contributors: Array<{ __typename?: 'Contributor', contributorId: any, fullName: string, firstName?: string | null, lastName: string, orcid?: any | null, website?: string | null }> };

export type ContributorAdminCountQueryVariables = Exact<{
  filter?: InputMaybe<Scalars['String']['input']>;
}>;


export type ContributorAdminCountQuery = { __typename?: 'QueryRoot', contributorCount: number };

export type ContributorAdminCreditsQueryVariables = Exact<{
  contributorId: Scalars['Uuid']['input'];
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
}>;


export type ContributorAdminCreditsQuery = { __typename?: 'QueryRoot', contributor: { __typename?: 'Contributor', contributorId: any, contributions: Array<{ __typename?: 'Contribution', contributionId: any, contributorId: any, workId: any, contributionType: ContributionType, mainContribution: boolean, firstName?: string | null, lastName: string, fullName: string, contributionOrdinal: number, work: { __typename?: 'Work', titles: Array<{ __typename?: 'Title', canonical: boolean, title: string }>, imprint: { __typename?: 'Imprint', publisher: { __typename?: 'Publisher', publisherName: string } } } }> } };

export type ContributorAdminRepointCreditMutationVariables = Exact<{
  data: PatchContribution;
}>;


export type ContributorAdminRepointCreditMutation = { __typename?: 'MutationRoot', updateContribution: { __typename?: 'Contribution', contributionId: any, contributorId: any } };

export type ContributorAdminDeleteMutationVariables = Exact<{
  contributorId: Scalars['Uuid']['input'];
}>;


export type ContributorAdminDeleteMutation = { __typename?: 'MutationRoot', deleteContributor: { __typename?: 'Contributor', contributorId: any } };

export type AbstractFragmentFragment = { __typename?: 'Abstract', abstractId: any, abstractType: AbstractType, canonical: boolean, content: string, localeCode: LocaleCode } & { ' $fragmentName'?: 'AbstractFragmentFragment' };

export type WorkResourceFragmentFragment = { __typename?: 'WorkResource', workResourceId: any, workId: any, title: string, description?: string | null, attribution?: string | null, resourceType: string, doi?: any | null, handle?: string | null, url?: string | null, date?: any | null, resourceOrdinal: number, file?: { __typename?: 'File', cdnUrl: string } | null } & { ' $fragmentName'?: 'WorkResourceFragmentFragment' };

export type AffiliationFragmentFragment = { __typename?: 'Affiliation', contributionId: any, affiliationId: any, institutionId: any, affiliationOrdinal: number, position?: string | null, institution: { __typename?: 'Institution', institutionName: string, ror?: any | null } } & { ' $fragmentName'?: 'AffiliationFragmentFragment' };

export type AwardFragmentFragment = { __typename?: 'Award', awardId: any, workId: any, title: string, url?: string | null, category?: string | null, role?: AwardRole | null, prizeStatement?: string | null, awardOrdinal: number, jury?: string | null, year?: string | null, country?: CountryCode | null } & { ' $fragmentName'?: 'AwardFragmentFragment' };

export type BiographyFragmentFragment = { __typename?: 'Biography', biographyId: any, canonical: boolean, content: string, localeCode: LocaleCode, contributionId: any } & { ' $fragmentName'?: 'BiographyFragmentFragment' };

export type BookReviewFragmentFragment = { __typename?: 'BookReview', bookReviewId: any, workId: any, title?: string | null, authorName?: string | null, reviewerOrcid?: any | null, reviewerInstitutionId?: any | null, url?: string | null, doi?: any | null, reviewDate?: any | null, journalName?: string | null, journalVolume?: string | null, journalNumber?: string | null, journalIssn?: string | null, pageRange?: string | null, text?: string | null, reviewOrdinal: number, reviewerInstitution?: { __typename?: 'Institution', institutionId: any, institutionName: string, ror?: any | null } | null } & { ' $fragmentName'?: 'BookReviewFragmentFragment' };

export type ContributionFragmentFragment = { __typename?: 'Contribution', workId: any, contributionId: any, mainContribution: boolean, fullName: string, lastName: string, firstName?: string | null, contributionType: ContributionType, contributionOrdinal: number, contributorId: any, biographies: Array<(
    { __typename?: 'Biography' }
    & { ' $fragmentRefs'?: { 'BiographyFragmentFragment': BiographyFragmentFragment } }
  )>, contributor: (
    { __typename?: 'Contributor' }
    & { ' $fragmentRefs'?: { 'ContributorFragmentFragment': ContributorFragmentFragment } }
  ), affiliations: Array<(
    { __typename?: 'Affiliation' }
    & { ' $fragmentRefs'?: { 'AffiliationFragmentFragment': AffiliationFragmentFragment } }
  )> } & { ' $fragmentName'?: 'ContributionFragmentFragment' };

export type ContributorFragmentFragment = { __typename?: 'Contributor', contributorId: any, firstName?: string | null, fullName: string, lastName: string, updatedAt: any, orcid?: any | null, website?: string | null } & { ' $fragmentName'?: 'ContributorFragmentFragment' };

export type EndorsementFragmentFragment = { __typename?: 'Endorsement', endorsementId: any, workId: any, authorName: string, authorOrcid?: any | null, authorRole?: string | null, authorInstitutionId?: any | null, url?: string | null, text?: string | null, endorsementOrdinal: number, authorInstitution?: { __typename?: 'Institution', institutionId: any, institutionName: string, ror?: any | null } | null } & { ' $fragmentName'?: 'EndorsementFragmentFragment' };

export type WorkFeaturedVideoFragmentFragment = { __typename?: 'WorkFeaturedVideo', workFeaturedVideoId: any, workId: any, title: string, url?: string | null, width: number, height: number, file?: { __typename?: 'File', cdnUrl: string } | null } & { ' $fragmentName'?: 'WorkFeaturedVideoFragmentFragment' };

export type FundingFragmentFragment = { __typename?: 'Funding', fundingId: any, grantNumber?: string | null, institutionId: any, program?: string | null, projectName?: string | null, projectShortname?: string | null, institution: { __typename?: 'Institution', institutionName: string, ror?: any | null } } & { ' $fragmentName'?: 'FundingFragmentFragment' };

export type LanguageFragmentFragment = { __typename?: 'Language', languageId: any, languageCode: LanguageCode, languageRelation: LanguageRelation } & { ' $fragmentName'?: 'LanguageFragmentFragment' };

export type LocationFragmentFragment = { __typename?: 'Location', canonical: boolean, fullTextUrl?: string | null, landingPage?: string | null, locationPlatform: LocationPlatform, locationId: any } & { ' $fragmentName'?: 'LocationFragmentFragment' };

export type PriceFragmentFragment = { __typename?: 'Price', unitPrice: number, priceId: any, currencyCode: CurrencyCode } & { ' $fragmentName'?: 'PriceFragmentFragment' };

export type PublicationFragmentFragment = { __typename?: 'Publication', publicationId: any, isbn?: any | null, publicationType: PublicationType, updatedAt: any, weightG?: number | null, weightOz?: number | null, widthMm?: number | null, widthIn?: number | null, heightMm?: number | null, heightIn?: number | null, depthMm?: number | null, depthIn?: number | null, work: { __typename?: 'Work', doi?: any | null, title: string, imprint: { __typename?: 'Imprint', publisher: { __typename?: 'Publisher', publisherName: string } } }, file?: { __typename?: 'File', cdnUrl: string } | null } & { ' $fragmentName'?: 'PublicationFragmentFragment' };

export type PublisherFragmentFragment = { __typename?: 'Publisher', publisherId: any, publisherName: string, publisherShortname?: string | null, publisherUrl?: string | null, updatedAt: any, accessibilityReportUrl?: string | null, accessibilityStatement?: string | null, contacts: Array<{ __typename?: 'Contact', contactId: any, contactType: ContactType, email: string }> } & { ' $fragmentName'?: 'PublisherFragmentFragment' };

export type ReferenceFragmentFragment = { __typename?: 'Reference', doi?: any | null, referenceId: any, referenceOrdinal: number, unstructuredCitation?: string | null, isbn?: any | null, issn?: string | null, journalTitle?: string | null, articleTitle?: string | null, seriesTitle?: string | null, volumeTitle?: string | null, url?: string | null } & { ' $fragmentName'?: 'ReferenceFragmentFragment' };

export type SetFragmentFragment = { __typename?: 'Work', workId: any, workType: WorkType, workStatus: WorkStatus, updatedAt: any, imprintId: any, edition?: number | null, titles: Array<{ __typename?: 'Title', canonical: boolean, fullTitle: string, localeCode: LocaleCode, subtitle?: string | null, title: string, titleId: any }>, relations: Array<{ __typename?: 'WorkRelation', relationOrdinal: number, relatedWork: { __typename?: 'Work', coverUrl?: string | null } }> } & { ' $fragmentName'?: 'SetFragmentFragment' };

export type SubjectFragmentFragment = { __typename?: 'Subject', subjectId: any, subjectCode: string, subjectType: SubjectType, subjectOrdinal: number } & { ' $fragmentName'?: 'SubjectFragmentFragment' };

export type TitleFragmentFragment = { __typename?: 'Title', canonical: boolean, fullTitle: string, localeCode: LocaleCode, subtitle?: string | null, title: string, titleId: any } & { ' $fragmentName'?: 'TitleFragmentFragment' };

export type WorkFragmentFragment = { __typename?: 'Work', doi?: any | null, lccn?: string | null, oclc?: string | null, workId: any, bibliographyNote?: string | null, generalNote?: string | null, toc?: string | null, workType: WorkType, updatedAt: any, publicationDate?: any | null, withdrawnDate?: any | null, place?: string | null, reference?: string | null, imprintId: any, workStatus: WorkStatus, edition?: number | null, license?: string | null, copyrightHolder?: string | null, landingPage?: string | null, coverUrl?: string | null, coverCaption?: string | null, pageCount?: number | null, pageBreakdown?: string | null, imageCount?: number | null, tableCount?: number | null, audioCount?: number | null, videoCount?: number | null, firstPage?: string | null, lastPage?: string | null, titles: Array<{ __typename?: 'Title', canonical: boolean, fullTitle: string, localeCode: LocaleCode, subtitle?: string | null, title: string, titleId: any }>, abstracts: Array<{ __typename?: 'Abstract', abstractId: any, abstractType: AbstractType, canonical: boolean, content: string, localeCode: LocaleCode }>, imprint: { __typename?: 'Imprint', imprintName: string, publisher: { __typename?: 'Publisher', publisherName: string } }, contributions: Array<{ __typename?: 'Contribution', fullName: string, lastName: string, firstName?: string | null, contributionId: any, contributorId: any, contributionType: ContributionType, mainContribution: boolean, contributionOrdinal: number, biographies: Array<{ __typename?: 'Biography', biographyId: any, canonical: boolean, content: string, localeCode: LocaleCode, contributionId: any }>, contributor: { __typename?: 'Contributor', orcid?: any | null, website?: string | null }, affiliations: Array<{ __typename?: 'Affiliation', position?: string | null, affiliationId: any, affiliationOrdinal: number, institution: { __typename?: 'Institution', ror?: any | null, institutionName: string, institutionId: any } }> }>, languages: Array<{ __typename?: 'Language', languageCode: LanguageCode, languageRelation: LanguageRelation, languageId: any }>, fundings: Array<{ __typename?: 'Funding', fundingId: any, grantNumber?: string | null, institutionId: any, program?: string | null, projectName?: string | null, projectShortname?: string | null, institution: { __typename?: 'Institution', institutionName: string, ror?: any | null } }>, publications: Array<{ __typename?: 'Publication', publicationId: any, isbn?: any | null, publicationType: PublicationType, updatedAt: any, accessibilityAdditionalStandard?: AccessibilityStandard | null, accessibilityException?: AccessibilityException | null, accessibilityReportUrl?: string | null, accessibilityStandard?: AccessibilityStandard | null, weightG?: number | null, weightOz?: number | null, widthMm?: number | null, widthIn?: number | null, heightMm?: number | null, heightIn?: number | null, depthMm?: number | null, depthIn?: number | null, accessibilityReportFile?: { __typename?: 'File', cdnUrl: string } | null, work: { __typename?: 'Work', doi?: any | null, title: string, imprint: { __typename?: 'Imprint', publisher: { __typename?: 'Publisher', publisherName: string } } }, prices: Array<{ __typename?: 'Price', unitPrice: number, priceId: any, currencyCode: CurrencyCode }>, locations: Array<{ __typename?: 'Location', canonical: boolean, fullTextUrl?: string | null, landingPage?: string | null, locationPlatform: LocationPlatform, locationId: any }>, file?: { __typename?: 'File', cdnUrl: string } | null }>, references: Array<{ __typename?: 'Reference', doi?: any | null, referenceId: any, referenceOrdinal: number, journalTitle?: string | null, articleTitle?: string | null, seriesTitle?: string | null, volumeTitle?: string | null, unstructuredCitation?: string | null, isbn?: any | null, issn?: string | null, url?: string | null }>, subjects: Array<{ __typename?: 'Subject', subjectId: any, subjectCode: string, subjectType: SubjectType, subjectOrdinal: number }>, issues: Array<{ __typename?: 'Issue', issueId: any, issueOrdinal: number, series: { __typename?: 'Series', seriesId: any, seriesName: string } }>, awards: Array<{ __typename?: 'Award', awardId: any, workId: any, title: string, url?: string | null, category?: string | null, role?: AwardRole | null, prizeStatement?: string | null, awardOrdinal: number, jury?: string | null, year?: string | null, country?: CountryCode | null }>, additionalResources: Array<{ __typename?: 'WorkResource', workResourceId: any, workId: any, title: string, description?: string | null, attribution?: string | null, resourceType: string, doi?: any | null, handle?: string | null, url?: string | null, date?: any | null, resourceOrdinal: number, file?: { __typename?: 'File', cdnUrl: string } | null }>, bookReviews: Array<{ __typename?: 'BookReview', bookReviewId: any, workId: any, title?: string | null, authorName?: string | null, reviewerOrcid?: any | null, reviewerInstitutionId?: any | null, url?: string | null, doi?: any | null, reviewDate?: any | null, journalName?: string | null, journalVolume?: string | null, journalNumber?: string | null, journalIssn?: string | null, pageRange?: string | null, text?: string | null, reviewOrdinal: number, reviewerInstitution?: { __typename?: 'Institution', institutionId: any, institutionName: string, ror?: any | null } | null }>, endorsements: Array<{ __typename?: 'Endorsement', endorsementId: any, workId: any, authorName: string, authorOrcid?: any | null, authorRole?: string | null, authorInstitutionId?: any | null, url?: string | null, text?: string | null, endorsementOrdinal: number, authorInstitution?: { __typename?: 'Institution', institutionId: any, institutionName: string, ror?: any | null } | null }>, featuredVideo?: { __typename?: 'WorkFeaturedVideo', workFeaturedVideoId: any, workId: any, title: string, url?: string | null, width: number, height: number, file?: { __typename?: 'File', cdnUrl: string } | null } | null } & { ' $fragmentName'?: 'WorkFragmentFragment' };

export type InitFrontcoverFileUploadMutationVariables = Exact<{
  data: NewFrontcoverFileUpload;
}>;


export type InitFrontcoverFileUploadMutation = { __typename?: 'MutationRoot', initFrontcoverFileUpload: { __typename?: 'FileUploadResponse', fileUploadId: any, uploadUrl: string, expiresAt: any, uploadHeaders: Array<{ __typename?: 'UploadRequestHeader', name: string, value: string }> } };

export type InitPublicationFileUploadMutationVariables = Exact<{
  data: NewPublicationFileUpload;
}>;


export type InitPublicationFileUploadMutation = { __typename?: 'MutationRoot', initPublicationFileUpload: { __typename?: 'FileUploadResponse', fileUploadId: any, uploadUrl: string, expiresAt: any, uploadHeaders: Array<{ __typename?: 'UploadRequestHeader', name: string, value: string }> } };

export type InitWorkFeaturedVideoFileUploadMutationVariables = Exact<{
  data: NewWorkFeaturedVideoFileUpload;
}>;


export type InitWorkFeaturedVideoFileUploadMutation = { __typename?: 'MutationRoot', initWorkFeaturedVideoFileUpload: { __typename?: 'FileUploadResponse', fileUploadId: any, uploadUrl: string, expiresAt: any, uploadHeaders: Array<{ __typename?: 'UploadRequestHeader', name: string, value: string }> } };

export type InitAdditionalResourceFileUploadMutationVariables = Exact<{
  data: NewAdditionalResourceFileUpload;
}>;


export type InitAdditionalResourceFileUploadMutation = { __typename?: 'MutationRoot', initAdditionalResourceFileUpload: { __typename?: 'FileUploadResponse', fileUploadId: any, uploadUrl: string, expiresAt: any, uploadHeaders: Array<{ __typename?: 'UploadRequestHeader', name: string, value: string }> } };

export type InitAccessibilityReportFileUploadMutationVariables = Exact<{
  data: NewAccessibilityReportFileUpload;
}>;


export type InitAccessibilityReportFileUploadMutation = { __typename?: 'MutationRoot', initAccessibilityReportFileUpload: { __typename?: 'FileUploadResponse', fileUploadId: any, uploadUrl: string, expiresAt: any, uploadHeaders: Array<{ __typename?: 'UploadRequestHeader', name: string, value: string }> } };

export type DeleteAccessibilityReportFileMutationVariables = Exact<{
  publicationId: Scalars['Uuid']['input'];
}>;


export type DeleteAccessibilityReportFileMutation = { __typename?: 'MutationRoot', deleteAccessibilityReportFile: { __typename?: 'File', fileId: any } };

export type CompleteFileUploadMutationVariables = Exact<{
  data: CompleteFileUpload;
}>;


export type CompleteFileUploadMutation = { __typename?: 'MutationRoot', completeFileUpload: { __typename?: 'File', fileId: any, fileType: FileType, mimeType: string, bytes: number, objectKey: string, cdnUrl: string } };

export const AbstractFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AbstractFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Abstract"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}}]} as unknown as DocumentNode<AbstractFragmentFragment, unknown>;
export const WorkResourceFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkResourceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<WorkResourceFragmentFragment, unknown>;
export const AwardFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AwardFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Award"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}}]} as unknown as DocumentNode<AwardFragmentFragment, unknown>;
export const BookReviewFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BookReviewFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BookReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}}]} as unknown as DocumentNode<BookReviewFragmentFragment, unknown>;
export const BiographyFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BiographyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Biography"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}}]} as unknown as DocumentNode<BiographyFragmentFragment, unknown>;
export const ContributorFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContributorFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contributor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}}]} as unknown as DocumentNode<ContributorFragmentFragment, unknown>;
export const AffiliationFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AffiliationFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Affiliation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"position"}}]}}]} as unknown as DocumentNode<AffiliationFragmentFragment, unknown>;
export const ContributionFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContributionFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contribution"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BiographyFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContributorFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AffiliationFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BiographyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Biography"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContributorFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contributor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AffiliationFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Affiliation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"position"}}]}}]} as unknown as DocumentNode<ContributionFragmentFragment, unknown>;
export const EndorsementFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"EndorsementFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Endorsement"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}}]} as unknown as DocumentNode<EndorsementFragmentFragment, unknown>;
export const WorkFeaturedVideoFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFeaturedVideoFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkFeaturedVideo"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<WorkFeaturedVideoFragmentFragment, unknown>;
export const FundingFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FundingFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Funding"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}}]} as unknown as DocumentNode<FundingFragmentFragment, unknown>;
export const LanguageFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"LanguageFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Language"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageId"}},{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}}]}}]} as unknown as DocumentNode<LanguageFragmentFragment, unknown>;
export const LocationFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"LocationFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Location"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}}]} as unknown as DocumentNode<LocationFragmentFragment, unknown>;
export const PriceFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PriceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Price"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}}]} as unknown as DocumentNode<PriceFragmentFragment, unknown>;
export const PublicationFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublicationFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Publication"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<PublicationFragmentFragment, unknown>;
export const PublisherFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublisherFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Publisher"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}},{"kind":"Field","name":{"kind":"Name","value":"publisherName"}},{"kind":"Field","name":{"kind":"Name","value":"publisherShortname"}},{"kind":"Field","name":{"kind":"Name","value":"publisherUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStatement"}},{"kind":"Field","name":{"kind":"Name","value":"contacts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contactId"}},{"kind":"Field","name":{"kind":"Name","value":"contactType"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}}]}}]} as unknown as DocumentNode<PublisherFragmentFragment, unknown>;
export const ReferenceFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReferenceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Reference"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]} as unknown as DocumentNode<ReferenceFragmentFragment, unknown>;
export const SetFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SetFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"HAS_PART"}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"WORK_RELATION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"DESC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}}]}}]}}]}}]} as unknown as DocumentNode<SetFragmentFragment, unknown>;
export const SubjectFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SubjectFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Subject"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}}]} as unknown as DocumentNode<SubjectFragmentFragment, unknown>;
export const TitleFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TitleFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Title"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}}]} as unknown as DocumentNode<TitleFragmentFragment, unknown>;
export const WorkFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<WorkFragmentFragment, unknown>;
export const CreateAbstractDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateAbstract"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewAbstract"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createAbstract"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AbstractFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AbstractFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Abstract"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}}]} as unknown as DocumentNode<CreateAbstractMutation, CreateAbstractMutationVariables>;
export const UpdateAbstractDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateAbstract"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchAbstract"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateAbstract"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AbstractFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AbstractFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Abstract"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}}]} as unknown as DocumentNode<UpdateAbstractMutation, UpdateAbstractMutationVariables>;
export const DeleteAbstractDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteAbstract"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"abstractId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteAbstract"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"abstractId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"abstractId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}}]}}]}}]} as unknown as DocumentNode<DeleteAbstractMutation, DeleteAbstractMutationVariables>;
export const CreateAdditionalResourceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateAdditionalResource"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewAdditionalResource"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createAdditionalResource"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkResourceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkResourceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<CreateAdditionalResourceMutation, CreateAdditionalResourceMutationVariables>;
export const UpdateAdditionalResourceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateAdditionalResource"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchAdditionalResource"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateAdditionalResource"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkResourceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkResourceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<UpdateAdditionalResourceMutation, UpdateAdditionalResourceMutationVariables>;
export const DeleteAdditionalResourceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteAdditionalResource"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"additionalResourceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteAdditionalResource"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"additionalResourceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"additionalResourceId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkResourceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkResourceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<DeleteAdditionalResourceMutation, DeleteAdditionalResourceMutationVariables>;
export const MoveAdditionalResourceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveAdditionalResource"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"additionalResourceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveAdditionalResource"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"additionalResourceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"additionalResourceId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkResourceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkResourceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkResource"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<MoveAdditionalResourceMutation, MoveAdditionalResourceMutationVariables>;
export const CreateAffiliationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateAffiliation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewAffiliation"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createAffiliation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AffiliationFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AffiliationFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Affiliation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"position"}}]}}]} as unknown as DocumentNode<CreateAffiliationMutation, CreateAffiliationMutationVariables>;
export const UpdateAffiliationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateAffiliation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchAffiliation"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateAffiliation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AffiliationFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AffiliationFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Affiliation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"position"}}]}}]} as unknown as DocumentNode<UpdateAffiliationMutation, UpdateAffiliationMutationVariables>;
export const DeleteAffiliationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteAffiliation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"affiliationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteAffiliation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"affiliationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"affiliationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}}]}}]}}]} as unknown as DocumentNode<DeleteAffiliationMutation, DeleteAffiliationMutationVariables>;
export const MoveAffiliationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveAffiliation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"affiliationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveAffiliation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"affiliationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"affiliationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AffiliationFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AffiliationFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Affiliation"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"position"}}]}}]} as unknown as DocumentNode<MoveAffiliationMutation, MoveAffiliationMutationVariables>;
export const CreateAwardDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateAward"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewAward"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createAward"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AwardFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AwardFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Award"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}}]} as unknown as DocumentNode<CreateAwardMutation, CreateAwardMutationVariables>;
export const UpdateAwardDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateAward"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchAward"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateAward"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AwardFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AwardFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Award"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}}]} as unknown as DocumentNode<UpdateAwardMutation, UpdateAwardMutationVariables>;
export const DeleteAwardDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteAward"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"awardId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteAward"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"awardId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"awardId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AwardFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AwardFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Award"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}}]} as unknown as DocumentNode<DeleteAwardMutation, DeleteAwardMutationVariables>;
export const MoveAwardDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveAward"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"awardId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveAward"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"awardId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"awardId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AwardFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AwardFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Award"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}}]} as unknown as DocumentNode<MoveAwardMutation, MoveAwardMutationVariables>;
export const CreateBookReviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateBookReview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewBookReview"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createBookReview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BookReviewFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BookReviewFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BookReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}}]} as unknown as DocumentNode<CreateBookReviewMutation, CreateBookReviewMutationVariables>;
export const UpdateBookReviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateBookReview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchBookReview"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBookReview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BookReviewFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BookReviewFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BookReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}}]} as unknown as DocumentNode<UpdateBookReviewMutation, UpdateBookReviewMutationVariables>;
export const DeleteBookReviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteBookReview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"bookReviewId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteBookReview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"bookReviewId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"bookReviewId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BookReviewFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BookReviewFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BookReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}}]} as unknown as DocumentNode<DeleteBookReviewMutation, DeleteBookReviewMutationVariables>;
export const MoveBookReviewDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveBookReview"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"bookReviewId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveBookReview"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"bookReviewId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"bookReviewId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BookReviewFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BookReviewFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"BookReview"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}}]} as unknown as DocumentNode<MoveBookReviewMutation, MoveBookReviewMutationVariables>;
export const GetBooksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetBooks"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"direction"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Direction"}},"defaultValue":{"kind":"EnumValue","value":"ASC"}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workStatus"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkStatus"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"field"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkField"}},"defaultValue":{"kind":"EnumValue","value":"UPDATED_AT_WITH_RELATIONS"}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updatedAtWithRelations"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"books"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"Variable","name":{"kind":"Name","value":"direction"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"Variable","name":{"kind":"Name","value":"field"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatus"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatus"}}},{"kind":"Argument","name":{"kind":"Name","value":"updatedAtWithRelations"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updatedAtWithRelations"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetBooksQuery, GetBooksQueryVariables>;
export const GetBooksCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetBooksCount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workStatus"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkStatus"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"updatedAtWithRelations"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publicationDate"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}},"type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkStatus"}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatus"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatus"}}},{"kind":"Argument","name":{"kind":"Name","value":"updatedAtWithRelations"},"value":{"kind":"Variable","name":{"kind":"Name","value":"updatedAtWithRelations"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publicationDate"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}}]}]}}]} as unknown as DocumentNode<GetBooksCountQuery, GetBooksCountQueryVariables>;
export const GetBooksCountsByDatesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetBooksCountsByDates"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}},"type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkStatus"}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d0"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d1"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d2"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d3"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d4"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d5"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d6"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d7"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d8"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d9"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d10"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d11"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"d12"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"TimeExpression"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"m0"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d0"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m1"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d1"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m2"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d2"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m3"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d3"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m4"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d4"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m5"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d5"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m6"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d6"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m7"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d7"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m8"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d8"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m9"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d9"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m10"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d10"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m11"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d11"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"m12"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatuses"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatuses"}}},{"kind":"Argument","name":{"kind":"Name","value":"publicationDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"d12"}}}]}]}}]} as unknown as DocumentNode<GetBooksCountsByDatesQuery, GetBooksCountsByDatesQueryVariables>;
export const GetBooksStatusCountsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetBooksStatusCounts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"total"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}}]},{"kind":"Field","alias":{"kind":"Name","value":"active"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatus"},"value":{"kind":"EnumValue","value":"ACTIVE"}}]},{"kind":"Field","alias":{"kind":"Name","value":"forthcoming"},"name":{"kind":"Name","value":"bookCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatus"},"value":{"kind":"EnumValue","value":"FORTHCOMING"}}]}]}}]} as unknown as DocumentNode<GetBooksStatusCountsQuery, GetBooksStatusCountsQueryVariables>;
export const CreateContributionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateContribution"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewContribution"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createContribution"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}}]}}]} as unknown as DocumentNode<CreateContributionMutation, CreateContributionMutationVariables>;
export const DeleteContributionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteContribution"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contributionId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteContribution"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contributionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contributionId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}}]}}]}}]} as unknown as DocumentNode<DeleteContributionMutation, DeleteContributionMutationVariables>;
export const UpdateContributionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateContribution"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchContribution"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateContribution"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}}]}}]}}]} as unknown as DocumentNode<UpdateContributionMutation, UpdateContributionMutationVariables>;
export const MoveContributionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveContribution"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contributionId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveContribution"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contributionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contributionId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}}]}}]}}]} as unknown as DocumentNode<MoveContributionMutation, MoveContributionMutationVariables>;
export const CreateBiographyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateBiography"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewBiography"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createBiography"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BiographyFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BiographyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Biography"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}}]} as unknown as DocumentNode<CreateBiographyMutation, CreateBiographyMutationVariables>;
export const UpdateBiographyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateBiography"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchBiography"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBiography"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BiographyFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BiographyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Biography"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}}]} as unknown as DocumentNode<UpdateBiographyMutation, UpdateBiographyMutationVariables>;
export const DeleteBiographyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteBiography"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"biographyId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteBiography"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"biographyId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"biographyId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BiographyFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BiographyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Biography"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}}]} as unknown as DocumentNode<DeleteBiographyMutation, DeleteBiographyMutationVariables>;
export const GetContributionBiographiesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetContributionBiographies"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contributionId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contribution"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contributionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contributionId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographies"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BiographyFragment"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BiographyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Biography"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}}]} as unknown as DocumentNode<GetContributionBiographiesQuery, GetContributionBiographiesQueryVariables>;
export const GetContributorsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetContributors"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributors"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"website"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"UPDATED_AT"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"DESC"}}]}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"1"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"titles"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetContributorsQuery, GetContributorsQueryVariables>;
export const GetContributorsByOrcidsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetContributorsByOrcids"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"orcids"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Orcid"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorsByOrcids"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orcids"},"value":{"kind":"Variable","name":{"kind":"Name","value":"orcids"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"website"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"UPDATED_AT"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"DESC"}}]}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"1"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"titles"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetContributorsByOrcidsQuery, GetContributorsByOrcidsQueryVariables>;
export const GetLinkedPublishersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetLinkedPublishers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contributorId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributor"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contributorId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contributorId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetLinkedPublishersQuery, GetLinkedPublishersQueryVariables>;
export const CreateContributorDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateContributor"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewContributor"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createContributor"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContributorFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContributorFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contributor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}}]} as unknown as DocumentNode<CreateContributorMutation, CreateContributorMutationVariables>;
export const UpdateContributorDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateContributor"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchContributor"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateContributor"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContributorFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContributorFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contributor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}}]} as unknown as DocumentNode<UpdateContributorMutation, UpdateContributorMutationVariables>;
export const GetContributorDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetContributor"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contributorId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributor"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contributorId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contributorId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ContributorFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ContributorFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Contributor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}}]} as unknown as DocumentNode<GetContributorQuery, GetContributorQueryVariables>;
export const CreateEndorsementDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateEndorsement"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewEndorsement"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createEndorsement"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}},{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}}]}}]} as unknown as DocumentNode<CreateEndorsementMutation, CreateEndorsementMutationVariables>;
export const UpdateEndorsementDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateEndorsement"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchEndorsement"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateEndorsement"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}},{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}}]}}]} as unknown as DocumentNode<UpdateEndorsementMutation, UpdateEndorsementMutationVariables>;
export const DeleteEndorsementDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteEndorsement"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"endorsementId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteEndorsement"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"endorsementId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"endorsementId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}}]}}]} as unknown as DocumentNode<DeleteEndorsementMutation, DeleteEndorsementMutationVariables>;
export const MoveEndorsementDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveEndorsement"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"endorsementId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveEndorsement"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"endorsementId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"endorsementId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}}]}}]} as unknown as DocumentNode<MoveEndorsementMutation, MoveEndorsementMutationVariables>;
export const CreateWorkFeaturedVideoDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateWorkFeaturedVideo"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewWorkFeaturedVideo"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createWorkFeaturedVideo"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFeaturedVideoFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFeaturedVideoFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkFeaturedVideo"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<CreateWorkFeaturedVideoMutation, CreateWorkFeaturedVideoMutationVariables>;
export const UpdateWorkFeaturedVideoDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateWorkFeaturedVideo"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchWorkFeaturedVideo"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateWorkFeaturedVideo"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFeaturedVideoFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFeaturedVideoFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkFeaturedVideo"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<UpdateWorkFeaturedVideoMutation, UpdateWorkFeaturedVideoMutationVariables>;
export const DeleteWorkFeaturedVideoDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteWorkFeaturedVideo"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workFeaturedVideoId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteWorkFeaturedVideo"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workFeaturedVideoId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workFeaturedVideoId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFeaturedVideoFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFeaturedVideoFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkFeaturedVideo"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<DeleteWorkFeaturedVideoMutation, DeleteWorkFeaturedVideoMutationVariables>;
export const CreateFundingDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateFunding"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewFunding"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createFunding"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FundingFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FundingFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Funding"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}}]} as unknown as DocumentNode<CreateFundingMutation, CreateFundingMutationVariables>;
export const UpdateFundingDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateFunding"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchFunding"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateFunding"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FundingFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FundingFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Funding"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}}]} as unknown as DocumentNode<UpdateFundingMutation, UpdateFundingMutationVariables>;
export const DeleteFundingDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteFunding"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"fundingId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteFunding"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"fundingId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"fundingId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"FundingFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FundingFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Funding"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}}]} as unknown as DocumentNode<DeleteFundingMutation, DeleteFundingMutationVariables>;
export const CreateImprintDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateImprint"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewImprint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createImprint"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintId"}}]}}]}}]} as unknown as DocumentNode<CreateImprintMutation, CreateImprintMutationVariables>;
export const UpdateImprintDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateImprint"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchImprint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateImprint"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"imprintUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"crossmarkDoi"}},{"kind":"Field","name":{"kind":"Name","value":"defaultCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"defaultLocale"}},{"kind":"Field","name":{"kind":"Name","value":"defaultPlace"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateImprintMutation, UpdateImprintMutationVariables>;
export const UpdateImprintAdminDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateImprintAdmin"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchImprint"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateImprint"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"imprintUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"crossmarkDoi"}},{"kind":"Field","name":{"kind":"Name","value":"defaultCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"defaultLocale"}},{"kind":"Field","name":{"kind":"Name","value":"defaultPlace"}},{"kind":"Field","name":{"kind":"Name","value":"s3Bucket"}},{"kind":"Field","name":{"kind":"Name","value":"cdnDomain"}},{"kind":"Field","name":{"kind":"Name","value":"cloudfrontDistId"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateImprintAdminMutation, UpdateImprintAdminMutationVariables>;
export const DeleteImprintDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteImprint"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"imprintId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteImprint"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"imprintId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"imprintId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintId"}}]}}]}}]} as unknown as DocumentNode<DeleteImprintMutation, DeleteImprintMutationVariables>;
export const GetImprintsCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetImprintsCount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}}]}]}}]} as unknown as DocumentNode<GetImprintsCountQuery, GetImprintsCountQueryVariables>;
export const GetImprintsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetImprints"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprints"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"imprintUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"crossmarkDoi"}},{"kind":"Field","name":{"kind":"Name","value":"defaultCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"defaultLocale"}},{"kind":"Field","name":{"kind":"Name","value":"defaultPlace"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}}]} as unknown as DocumentNode<GetImprintsQuery, GetImprintsQueryVariables>;
export const GetImprintsAdminDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetImprintsAdmin"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprints"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"imprintUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"crossmarkDoi"}},{"kind":"Field","name":{"kind":"Name","value":"defaultCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"defaultLocale"}},{"kind":"Field","name":{"kind":"Name","value":"defaultPlace"}},{"kind":"Field","name":{"kind":"Name","value":"s3Bucket"}},{"kind":"Field","name":{"kind":"Name","value":"cdnDomain"}},{"kind":"Field","name":{"kind":"Name","value":"cloudfrontDistId"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}}]} as unknown as DocumentNode<GetImprintsAdminQuery, GetImprintsAdminQueryVariables>;
export const GetInstitutionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetInstitutions"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionDoi"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"countryCode"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<GetInstitutionsQuery, GetInstitutionsQueryVariables>;
export const GetInstitutionsCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetInstitutionsCount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}]}]}}]} as unknown as DocumentNode<GetInstitutionsCountQuery, GetInstitutionsCountQueryVariables>;
export const CreateLanguageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateLanguage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewLanguage"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createLanguage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"LanguageFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"LanguageFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Language"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageId"}},{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}}]}}]} as unknown as DocumentNode<CreateLanguageMutation, CreateLanguageMutationVariables>;
export const UpdateLanguageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateLanguage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchLanguage"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateLanguage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"LanguageFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"LanguageFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Language"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageId"}},{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}}]}}]} as unknown as DocumentNode<UpdateLanguageMutation, UpdateLanguageMutationVariables>;
export const DeleteLanguageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteLanguage"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"languageId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteLanguage"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"languageId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"languageId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}}]}}]} as unknown as DocumentNode<DeleteLanguageMutation, DeleteLanguageMutationVariables>;
export const CreateLocationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateLocation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewLocation"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createLocation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"LocationFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"LocationFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Location"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}}]} as unknown as DocumentNode<CreateLocationMutation, CreateLocationMutationVariables>;
export const UpdateLocationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateLocation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchLocation"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateLocation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"LocationFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"LocationFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Location"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}}]} as unknown as DocumentNode<UpdateLocationMutation, UpdateLocationMutationVariables>;
export const DeleteLocationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteLocation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"locationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteLocation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"locationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"locationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}}]}}]} as unknown as DocumentNode<DeleteLocationMutation, DeleteLocationMutationVariables>;
export const CreatePriceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreatePrice"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewPrice"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createPrice"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PriceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PriceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Price"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}}]} as unknown as DocumentNode<CreatePriceMutation, CreatePriceMutationVariables>;
export const DeletePriceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeletePrice"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"priceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deletePrice"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"priceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"priceId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"priceId"}}]}}]}}]} as unknown as DocumentNode<DeletePriceMutation, DeletePriceMutationVariables>;
export const UpdatePriceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdatePrice"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchPrice"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updatePrice"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PriceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PriceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Price"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}}]} as unknown as DocumentNode<UpdatePriceMutation, UpdatePriceMutationVariables>;
export const GetPublicationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublications"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}}]}}]}}]} as unknown as DocumentNode<GetPublicationsQuery, GetPublicationsQueryVariables>;
export const CreatePublicationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreatePublication"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewPublication"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createPublication"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}}]}}]}}]} as unknown as DocumentNode<CreatePublicationMutation, CreatePublicationMutationVariables>;
export const UpdatePublicationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdatePublication"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchPublication"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updatePublication"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}}]}}]}}]} as unknown as DocumentNode<UpdatePublicationMutation, UpdatePublicationMutationVariables>;
export const DeletePublicationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeletePublication"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publicationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deletePublication"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publicationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publicationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}}]}}]}}]} as unknown as DocumentNode<DeletePublicationMutation, DeletePublicationMutationVariables>;
export const CreateContactDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateContact"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewContact"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createContact"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contactId"}},{"kind":"Field","name":{"kind":"Name","value":"contactType"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}}]}}]} as unknown as DocumentNode<CreateContactMutation, CreateContactMutationVariables>;
export const UpdateContactDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateContact"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchContact"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateContact"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contactId"}},{"kind":"Field","name":{"kind":"Name","value":"contactType"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}}]}}]} as unknown as DocumentNode<UpdateContactMutation, UpdateContactMutationVariables>;
export const DeleteContactDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteContact"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contactId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteContact"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contactId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contactId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contactId"}}]}}]}}]} as unknown as DocumentNode<DeleteContactMutation, DeleteContactMutationVariables>;
export const CreatePublisherDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreatePublisher"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewPublisher"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createPublisher"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}}]}}]}}]} as unknown as DocumentNode<CreatePublisherMutation, CreatePublisherMutationVariables>;
export const SetPublisherMetricsDashboardUrlDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SetPublisherMetricsDashboardUrl"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"metricsDashboardUrl"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"setPublisherMetricsDashboardUrl"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publisherId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}}},{"kind":"Argument","name":{"kind":"Name","value":"metricsDashboardUrl"},"value":{"kind":"Variable","name":{"kind":"Name","value":"metricsDashboardUrl"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}},{"kind":"Field","name":{"kind":"Name","value":"metricsDashboardUrl"}}]}}]}}]} as unknown as DocumentNode<SetPublisherMetricsDashboardUrlMutation, SetPublisherMetricsDashboardUrlMutationVariables>;
export const ReplacePublisherServiceConfigurationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReplacePublisherServiceConfiguration"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ReplacePublisherServiceConfigurationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"replacePublisherServiceConfiguration"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subscriptionPackage"}},{"kind":"Field","name":{"kind":"Name","value":"effectiveCapabilities"}},{"kind":"Field","name":{"kind":"Name","value":"enabledDistributionPlatforms"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"platform"}}]}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<ReplacePublisherServiceConfigurationMutation, ReplacePublisherServiceConfigurationMutationVariables>;
export const GetPublishersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublishers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publishers"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PublisherFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublisherFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Publisher"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}},{"kind":"Field","name":{"kind":"Name","value":"publisherName"}},{"kind":"Field","name":{"kind":"Name","value":"publisherShortname"}},{"kind":"Field","name":{"kind":"Name","value":"publisherUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStatement"}},{"kind":"Field","name":{"kind":"Name","value":"contacts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contactId"}},{"kind":"Field","name":{"kind":"Name","value":"contactType"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}}]}}]} as unknown as DocumentNode<GetPublishersQuery, GetPublishersQueryVariables>;
export const GetPublisherDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublisher"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publisherId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PublisherFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublisherFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Publisher"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}},{"kind":"Field","name":{"kind":"Name","value":"publisherName"}},{"kind":"Field","name":{"kind":"Name","value":"publisherShortname"}},{"kind":"Field","name":{"kind":"Name","value":"publisherUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStatement"}},{"kind":"Field","name":{"kind":"Name","value":"contacts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contactId"}},{"kind":"Field","name":{"kind":"Name","value":"contactType"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}}]}}]} as unknown as DocumentNode<GetPublisherQuery, GetPublisherQueryVariables>;
export const GetPublisherMetricsDashboardUrlDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublisherMetricsDashboardUrl"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publisherId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}},{"kind":"Field","name":{"kind":"Name","value":"metricsDashboardUrl"}}]}}]}}]} as unknown as DocumentNode<GetPublisherMetricsDashboardUrlQuery, GetPublisherMetricsDashboardUrlQueryVariables>;
export const GetPublisherAdminDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublisherAdmin"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publisherId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PublisherFragment"}},{"kind":"Field","name":{"kind":"Name","value":"zitadelId"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublisherFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Publisher"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}},{"kind":"Field","name":{"kind":"Name","value":"publisherName"}},{"kind":"Field","name":{"kind":"Name","value":"publisherShortname"}},{"kind":"Field","name":{"kind":"Name","value":"publisherUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStatement"}},{"kind":"Field","name":{"kind":"Name","value":"contacts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contactId"}},{"kind":"Field","name":{"kind":"Name","value":"contactType"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}}]}}]} as unknown as DocumentNode<GetPublisherAdminQuery, GetPublisherAdminQueryVariables>;
export const UpdatePublisherDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdatePublisher"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchPublisher"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updatePublisher"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PublisherFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublisherFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Publisher"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}},{"kind":"Field","name":{"kind":"Name","value":"publisherName"}},{"kind":"Field","name":{"kind":"Name","value":"publisherShortname"}},{"kind":"Field","name":{"kind":"Name","value":"publisherUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStatement"}},{"kind":"Field","name":{"kind":"Name","value":"contacts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contactId"}},{"kind":"Field","name":{"kind":"Name","value":"contactType"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}}]}}]} as unknown as DocumentNode<UpdatePublisherMutation, UpdatePublisherMutationVariables>;
export const GetPublisherServiceConfigurationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublisherServiceConfiguration"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherServiceConfiguration"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publisherId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publisherId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subscriptionPackage"}},{"kind":"Field","name":{"kind":"Name","value":"effectiveCapabilities"}},{"kind":"Field","name":{"kind":"Name","value":"enabledDistributionPlatforms"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"platform"}}]}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}}]}}]} as unknown as DocumentNode<GetPublisherServiceConfigurationQuery, GetPublisherServiceConfigurationQueryVariables>;
export const GetPublisherServiceConfigurationReportDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublisherServiceConfigurationReport"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"packages"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ThothPackage"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"enabledPlatforms"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DistributionPlatform"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"order"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PublisherOrderBy"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherServiceConfigurations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"packages"},"value":{"kind":"Variable","name":{"kind":"Name","value":"packages"}}},{"kind":"Argument","name":{"kind":"Name","value":"enabledPlatforms"},"value":{"kind":"Variable","name":{"kind":"Name","value":"enabledPlatforms"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"Variable","name":{"kind":"Name","value":"order"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"configuration"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherId"}},{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subscriptionPackage"}},{"kind":"Field","name":{"kind":"Name","value":"enabledDistributionPlatforms"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"platform"}}]}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"lastChange"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"changedAt"}}]}}]}}]}}]} as unknown as DocumentNode<GetPublisherServiceConfigurationReportQuery, GetPublisherServiceConfigurationReportQueryVariables>;
export const GetPublisherServiceConfigurationReportCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublisherServiceConfigurationReportCount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"packages"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ThothPackage"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"enabledPlatforms"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DistributionPlatform"}}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherServiceConfigurationCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"packages"},"value":{"kind":"Variable","name":{"kind":"Name","value":"packages"}}},{"kind":"Argument","name":{"kind":"Name","value":"enabledPlatforms"},"value":{"kind":"Variable","name":{"kind":"Name","value":"enabledPlatforms"}}}]}]}}]} as unknown as DocumentNode<GetPublisherServiceConfigurationReportCountQuery, GetPublisherServiceConfigurationReportCountQueryVariables>;
export const GetDistributionPlatformOptionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetDistributionPlatformOptions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"distributionPlatformOptions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"platform"}},{"kind":"Field","name":{"kind":"Name","value":"displayLabel"}},{"kind":"Field","name":{"kind":"Name","value":"assignable"}},{"kind":"Field","name":{"kind":"Name","value":"linkedGroup"}},{"kind":"Field","name":{"kind":"Name","value":"backCatalogueBehaviour"}}]}}]}}]} as unknown as DocumentNode<GetDistributionPlatformOptionsQuery, GetDistributionPlatformOptionsQueryVariables>;
export const CreateReferenceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateReference"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewReference"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createReference"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReferenceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReferenceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Reference"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]} as unknown as DocumentNode<CreateReferenceMutation, CreateReferenceMutationVariables>;
export const UpdateReferenceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateReference"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchReference"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateReference"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReferenceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReferenceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Reference"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]} as unknown as DocumentNode<UpdateReferenceMutation, UpdateReferenceMutationVariables>;
export const DeleteReferenceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteReference"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"referenceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteReference"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"referenceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"referenceId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReferenceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReferenceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Reference"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]} as unknown as DocumentNode<DeleteReferenceMutation, DeleteReferenceMutationVariables>;
export const MoveReferenceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveReference"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"referenceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveReference"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"referenceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"referenceId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReferenceFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReferenceFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Reference"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]} as unknown as DocumentNode<MoveReferenceMutation, MoveReferenceMutationVariables>;
export const CreateSeriesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateSeries"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewSeries"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createSeries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}}]}}]}}]} as unknown as DocumentNode<CreateSeriesMutation, CreateSeriesMutationVariables>;
export const UpdateSeriesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateSeries"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchSeries"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateSeries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}}]}}]}}]} as unknown as DocumentNode<UpdateSeriesMutation, UpdateSeriesMutationVariables>;
export const DeleteSeriesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteSeries"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"seriesId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteSeries"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"seriesId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"seriesId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}}]}}]}}]} as unknown as DocumentNode<DeleteSeriesMutation, DeleteSeriesMutationVariables>;
export const CreateIssueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateIssue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewIssue"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createIssue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}}]}}]}}]} as unknown as DocumentNode<CreateIssueMutation, CreateIssueMutationVariables>;
export const UpdateIssueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateIssue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchIssue"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateIssue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}}]}}]}}]} as unknown as DocumentNode<UpdateIssueMutation, UpdateIssueMutationVariables>;
export const DeleteIssueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteIssue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"issueId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteIssue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"issueId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"issueId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}}]}}]}}]} as unknown as DocumentNode<DeleteIssueMutation, DeleteIssueMutationVariables>;
export const MoveIssueDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveIssue"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"issueId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveIssue"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"issueId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"issueId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}}]}}]}}]} as unknown as DocumentNode<MoveIssueMutation, MoveIssueMutationVariables>;
export const GetSeriesesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSerieses"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"direction"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Direction"}},"defaultValue":{"kind":"EnumValue","value":"ASC"}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"field"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"SeriesField"}},"defaultValue":{"kind":"EnumValue","value":"UPDATED_AT"}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"seriesTypes"}},"type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SeriesType"}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"serieses"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"Variable","name":{"kind":"Name","value":"direction"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"Variable","name":{"kind":"Name","value":"field"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"seriesTypes"},"value":{"kind":"Variable","name":{"kind":"Name","value":"seriesTypes"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}},{"kind":"Field","name":{"kind":"Name","value":"seriesType"}},{"kind":"Field","name":{"kind":"Name","value":"issnPrint"}},{"kind":"Field","name":{"kind":"Name","value":"issnDigital"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"seriesUrl"}},{"kind":"Field","name":{"kind":"Name","value":"seriesCfpUrl"}},{"kind":"Field","name":{"kind":"Name","value":"seriesDescription"}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetSeriesesQuery, GetSeriesesQueryVariables>;
export const GetSeriesCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSeriesCount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}]}]}}]} as unknown as DocumentNode<GetSeriesCountQuery, GetSeriesCountQueryVariables>;
export const GetSeriesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSeries"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"seriesId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"series"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"seriesId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"seriesId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}},{"kind":"Field","name":{"kind":"Name","value":"seriesType"}},{"kind":"Field","name":{"kind":"Name","value":"issnPrint"}},{"kind":"Field","name":{"kind":"Name","value":"issnDigital"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"seriesUrl"}},{"kind":"Field","name":{"kind":"Name","value":"seriesCfpUrl"}},{"kind":"Field","name":{"kind":"Name","value":"seriesDescription"}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetSeriesQuery, GetSeriesQueryVariables>;
export const CreateSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewWork"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createWork"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SetFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SetFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"HAS_PART"}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"WORK_RELATION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"DESC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}}]}}]}}]}}]} as unknown as DocumentNode<CreateSetMutation, CreateSetMutationVariables>;
export const UpdateSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchWork"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateWork"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SetFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SetFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"HAS_PART"}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"WORK_RELATION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"DESC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateSetMutation, UpdateSetMutationVariables>;
export const DeleteWorkDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteWork"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteWork"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}}]}}]}}]} as unknown as DocumentNode<DeleteWorkMutation, DeleteWorkMutationVariables>;
export const MoveWorkRelationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveWorkRelation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workRelationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveWorkRelation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workRelationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workRelationId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}}]}}]}}]} as unknown as DocumentNode<MoveWorkRelationMutation, MoveWorkRelationMutationVariables>;
export const AddBookToSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AddBookToSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewWorkRelation"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createWorkRelation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}}]}}]}}]} as unknown as DocumentNode<AddBookToSetMutation, AddBookToSetMutationVariables>;
export const DeleteBookFromSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteBookFromSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workRelationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteWorkRelation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workRelationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workRelationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}}]}}]}}]} as unknown as DocumentNode<DeleteBookFromSetMutation, DeleteBookFromSetMutationVariables>;
export const GetSetsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSets"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"direction"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Direction"}},"defaultValue":{"kind":"EnumValue","value":"ASC"}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"field"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkField"}},"defaultValue":{"kind":"EnumValue","value":"UPDATED_AT_WITH_RELATIONS"}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"works"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"Variable","name":{"kind":"Name","value":"direction"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"Variable","name":{"kind":"Name","value":"field"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"workTypes"},"value":{"kind":"ListValue","values":[{"kind":"EnumValue","value":"BOOK_SET"}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SetFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SetFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"HAS_PART"}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"WORK_RELATION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"DESC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetSetsQuery, GetSetsQueryVariables>;
export const GetSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SetFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SetFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"HAS_PART"}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"WORK_RELATION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"DESC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetSetQuery, GetSetQueryVariables>;
export const GetSetsCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSetsCount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"workTypes"},"value":{"kind":"ListValue","values":[{"kind":"EnumValue","value":"BOOK_SET"}]}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}]}]}}]} as unknown as DocumentNode<GetSetsCountQuery, GetSetsCountQueryVariables>;
export const GetBookSetWorksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetBookSetWorks"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"setId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"PLAIN_TEXT"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"setId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"HAS_PART"}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"WORK_RELATION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"DESC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWorkId"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetBookSetWorksQuery, GetBookSetWorksQueryVariables>;
export const CreateSubjectDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateSubject"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewSubject"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createSubject"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SubjectFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SubjectFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Subject"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}}]} as unknown as DocumentNode<CreateSubjectMutation, CreateSubjectMutationVariables>;
export const UpdateSubjectDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateSubject"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchSubject"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateSubject"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SubjectFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SubjectFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Subject"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}}]} as unknown as DocumentNode<UpdateSubjectMutation, UpdateSubjectMutationVariables>;
export const DeleteSubjectDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteSubject"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"subjectId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteSubject"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"subjectId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"subjectId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SubjectFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SubjectFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Subject"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}}]} as unknown as DocumentNode<DeleteSubjectMutation, DeleteSubjectMutationVariables>;
export const MoveSubjectDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MoveSubject"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"subjectId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moveSubject"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"subjectId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"subjectId"}}},{"kind":"Argument","name":{"kind":"Name","value":"newOrdinal"},"value":{"kind":"Variable","name":{"kind":"Name","value":"newOrdinal"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}}]}}]}}]} as unknown as DocumentNode<MoveSubjectMutation, MoveSubjectMutationVariables>;
export const CreateTitleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateTitle"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewTitle"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createTitle"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TitleFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TitleFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Title"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}}]} as unknown as DocumentNode<CreateTitleMutation, CreateTitleMutationVariables>;
export const UpdateTitleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateTitle"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchTitle"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateTitle"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}},{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TitleFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TitleFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Title"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}}]} as unknown as DocumentNode<UpdateTitleMutation, UpdateTitleMutationVariables>;
export const DeleteTitleDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteTitle"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"titleId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteTitle"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"titleId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"titleId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}}]}}]} as unknown as DocumentNode<DeleteTitleMutation, DeleteTitleMutationVariables>;
export const GetUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetUser"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"isSuperuser"}},{"kind":"Field","name":{"kind":"Name","value":"publisherContexts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}},{"kind":"Field","name":{"kind":"Name","value":"publisherId"}},{"kind":"Field","name":{"kind":"Name","value":"imprints"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"imprintUrl"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"crossmarkDoi"}},{"kind":"Field","name":{"kind":"Name","value":"defaultCurrency"}},{"kind":"Field","name":{"kind":"Name","value":"defaultLocale"}},{"kind":"Field","name":{"kind":"Name","value":"defaultPlace"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"permissions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherAdmin"}},{"kind":"Field","name":{"kind":"Name","value":"workLifecycle"}},{"kind":"Field","name":{"kind":"Name","value":"cdnWrite"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetUserQuery, GetUserQueryVariables>;
export const GetWorksByIdentifierFilterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorksByIdentifierFilter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"works"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"WORK_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"titleId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"isbn"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorksByIdentifierFilterQuery, GetWorksByIdentifierFilterQueryVariables>;
export const GetPublicationsByIsbnFilterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublicationsByIsbnFilter"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"PUBLICATION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"titleId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"isbn"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetPublicationsByIsbnFilterQuery, GetPublicationsByIsbnFilterQueryVariables>;
export const GetWorksByDoiGloballyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorksByDoiGlobally"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"works"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"WORK_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorksByDoiGloballyQuery, GetWorksByDoiGloballyQueryVariables>;
export const GetPublicationsByIsbnGloballyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPublicationsByIsbnGlobally"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publications"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"PUBLICATION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetPublicationsByIsbnGloballyQuery, GetPublicationsByIsbnGloballyQueryVariables>;
export const GetWorkRelationsForPreflightDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorkRelationsForPreflight"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"WORK_RELATION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWorkId"}},{"kind":"Field","name":{"kind":"Name","value":"relationType"}},{"kind":"Field","name":{"kind":"Name","value":"relationOrdinal"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorkRelationsForPreflightQuery, GetWorkRelationsForPreflightQueryVariables>;
export const GetWorkReferencesForPreflightDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorkReferencesForPreflight"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"references"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"REFERENCE_ORDINAL"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorkReferencesForPreflightQuery, GetWorkReferencesForPreflightQueryVariables>;
export const CreateWorkDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateWork"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewWork"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createWork"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<CreateWorkMutation, CreateWorkMutationVariables>;
export const DeleteWorkRelationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteWorkRelation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workRelationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteWorkRelation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workRelationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workRelationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}}]}}]}}]} as unknown as DocumentNode<DeleteWorkRelationMutation, DeleteWorkRelationMutationVariables>;
export const GetWorksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorks"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"direction"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Direction"}},"defaultValue":{"kind":"EnumValue","value":"ASC"}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"field"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkField"}},"defaultValue":{"kind":"EnumValue","value":"UPDATED_AT_WITH_RELATIONS"}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workStatus"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkStatus"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workTypes"}},"type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkType"}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"works"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"Variable","name":{"kind":"Name","value":"direction"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"Variable","name":{"kind":"Name","value":"field"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"workStatus"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatus"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"workTypes"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workTypes"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorksQuery, GetWorksQueryVariables>;
export const GetWorkDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWork"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorkQuery, GetWorkQueryVariables>;
export const UpdateWorkDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateWork"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchWork"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateWork"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateWorkMutation, UpdateWorkMutationVariables>;
export const GetWorksCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorksCount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}},"type":{"kind":"NonNullType","type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workStatus"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkStatus"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workTypes"}},"type":{"kind":"ListType","type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"WorkType"}}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publishers"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publishers"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"workStatus"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workStatus"}}},{"kind":"Argument","name":{"kind":"Name","value":"workTypes"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workTypes"}}}]}]}}]} as unknown as DocumentNode<GetWorksCountQuery, GetWorksCountQueryVariables>;
export const GetWorkChaptersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorkChapters"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"HAS_CHILD"}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}},{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"RELATION_ORDINAL"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorkChaptersQuery, GetWorkChaptersQueryVariables>;
export const GetWorkTranslationsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorkTranslations"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"HAS_TRANSLATION"}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}},{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"RELATION_ORDINAL"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorkTranslationsQuery, GetWorkTranslationsQueryVariables>;
export const GetWorkEditionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorkEditions"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"IS_REPLACED_BY"}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}},{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"RELATION_ORDINAL"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorkEditionsQuery, GetWorkEditionsQueryVariables>;
export const GetWorkPrevEditionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorkPrevEditions"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"REPLACES"}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}},{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"RELATION_ORDINAL"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetWorkPrevEditionsQuery, GetWorkPrevEditionsQueryVariables>;
export const GetTranslatedWorksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetTranslatedWorks"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"MarkupFormat"}},"defaultValue":{"kind":"EnumValue","value":"JATS_XML"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"IS_TRANSLATION_OF"}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}},{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"RELATION_ORDINAL"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkFragment"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Work"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"lccn"}},{"kind":"Field","name":{"kind":"Name","value":"oclc"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"abstracts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"abstractId"}},{"kind":"Field","name":{"kind":"Name","value":"abstractType"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"bibliographyNote"}},{"kind":"Field","name":{"kind":"Name","value":"generalNote"}},{"kind":"Field","name":{"kind":"Name","value":"toc"}},{"kind":"Field","name":{"kind":"Name","value":"workType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"publicationDate"}},{"kind":"Field","name":{"kind":"Name","value":"withdrawnDate"}},{"kind":"Field","name":{"kind":"Name","value":"place"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"imprintName"}},{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reference"}},{"kind":"Field","name":{"kind":"Name","value":"imprintId"}},{"kind":"Field","name":{"kind":"Name","value":"workStatus"}},{"kind":"Field","name":{"kind":"Name","value":"edition"}},{"kind":"Field","name":{"kind":"Name","value":"license"}},{"kind":"Field","name":{"kind":"Name","value":"copyrightHolder"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"coverUrl"}},{"kind":"Field","name":{"kind":"Name","value":"coverCaption"}},{"kind":"Field","name":{"kind":"Name","value":"pageCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageBreakdown"}},{"kind":"Field","name":{"kind":"Name","value":"imageCount"}},{"kind":"Field","name":{"kind":"Name","value":"tableCount"}},{"kind":"Field","name":{"kind":"Name","value":"audioCount"}},{"kind":"Field","name":{"kind":"Name","value":"videoCount"}},{"kind":"Field","name":{"kind":"Name","value":"firstPage"}},{"kind":"Field","name":{"kind":"Name","value":"lastPage"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"biographies"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"Variable","name":{"kind":"Name","value":"markupFormat"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"biographyId"}},{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"content"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"contributionId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"contributor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}},{"kind":"Field","name":{"kind":"Name","value":"affiliations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"position"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationId"}},{"kind":"Field","name":{"kind":"Name","value":"affiliationOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ror"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"languages"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"languageCode"}},{"kind":"Field","name":{"kind":"Name","value":"languageRelation"}},{"kind":"Field","name":{"kind":"Name","value":"languageId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"fundings"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fundingId"}},{"kind":"Field","name":{"kind":"Name","value":"grantNumber"}},{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"program"}},{"kind":"Field","name":{"kind":"Name","value":"projectName"}},{"kind":"Field","name":{"kind":"Name","value":"projectShortname"}},{"kind":"Field","name":{"kind":"Name","value":"institution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publications"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publicationId"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"publicationType"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","alias":{"kind":"Name","value":"weightG"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"G"}}]},{"kind":"Field","alias":{"kind":"Name","value":"weightOz"},"name":{"kind":"Name","value":"weight"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"OZ"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthMm"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"widthIn"},"name":{"kind":"Name","value":"width"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightMm"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"heightIn"},"name":{"kind":"Name","value":"height"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthMm"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"MM"}}]},{"kind":"Field","alias":{"kind":"Name","value":"depthIn"},"name":{"kind":"Name","value":"depth"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"units"},"value":{"kind":"EnumValue","value":"IN"}}]},{"kind":"Field","name":{"kind":"Name","value":"accessibilityAdditionalStandard"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityException"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportUrl"}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityReportFile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}},{"kind":"Field","name":{"kind":"Name","value":"accessibilityStandard"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"prices"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"unitPrice"}},{"kind":"Field","name":{"kind":"Name","value":"priceId"}},{"kind":"Field","name":{"kind":"Name","value":"currencyCode"}}]}},{"kind":"Field","name":{"kind":"Name","value":"locations"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTextUrl"}},{"kind":"Field","name":{"kind":"Name","value":"landingPage"}},{"kind":"Field","name":{"kind":"Name","value":"locationPlatform"}},{"kind":"Field","name":{"kind":"Name","value":"locationId"}}]}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"references"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"referenceId"}},{"kind":"Field","name":{"kind":"Name","value":"referenceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"journalTitle"}},{"kind":"Field","name":{"kind":"Name","value":"articleTitle"}},{"kind":"Field","name":{"kind":"Name","value":"seriesTitle"}},{"kind":"Field","name":{"kind":"Name","value":"volumeTitle"}},{"kind":"Field","name":{"kind":"Name","value":"unstructuredCitation"}},{"kind":"Field","name":{"kind":"Name","value":"isbn"}},{"kind":"Field","name":{"kind":"Name","value":"issn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"subjects"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subjectId"}},{"kind":"Field","name":{"kind":"Name","value":"subjectCode"}},{"kind":"Field","name":{"kind":"Name","value":"subjectType"}},{"kind":"Field","name":{"kind":"Name","value":"subjectOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"issues"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issueId"}},{"kind":"Field","name":{"kind":"Name","value":"issueOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"series"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seriesId"}},{"kind":"Field","name":{"kind":"Name","value":"seriesName"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"awards"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"awardId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"prizeStatement"}},{"kind":"Field","name":{"kind":"Name","value":"awardOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"jury"}},{"kind":"Field","name":{"kind":"Name","value":"year"}},{"kind":"Field","name":{"kind":"Name","value":"country"}}]}},{"kind":"Field","name":{"kind":"Name","value":"additionalResources"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workResourceId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"attribution"}},{"kind":"Field","name":{"kind":"Name","value":"resourceType"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"handle"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"date"}},{"kind":"Field","name":{"kind":"Name","value":"resourceOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"bookReviews"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bookReviewId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"reviewerInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"doi"}},{"kind":"Field","name":{"kind":"Name","value":"reviewDate"}},{"kind":"Field","name":{"kind":"Name","value":"journalName"}},{"kind":"Field","name":{"kind":"Name","value":"journalVolume"}},{"kind":"Field","name":{"kind":"Name","value":"journalNumber"}},{"kind":"Field","name":{"kind":"Name","value":"journalIssn"}},{"kind":"Field","name":{"kind":"Name","value":"pageRange"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"reviewOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"endorsements"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endorsementId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"authorName"}},{"kind":"Field","name":{"kind":"Name","value":"authorOrcid"}},{"kind":"Field","name":{"kind":"Name","value":"authorRole"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitutionId"}},{"kind":"Field","name":{"kind":"Name","value":"authorInstitution"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"institutionId"}},{"kind":"Field","name":{"kind":"Name","value":"institutionName"}},{"kind":"Field","name":{"kind":"Name","value":"ror"}}]}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"text"}},{"kind":"Field","name":{"kind":"Name","value":"endorsementOrdinal"}}]}},{"kind":"Field","name":{"kind":"Name","value":"featuredVideo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workFeaturedVideoId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"width"}},{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"file"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]}}]} as unknown as DocumentNode<GetTranslatedWorksQuery, GetTranslatedWorksQueryVariables>;
export const CreateWorkRelationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateWorkRelation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewWorkRelation"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createWorkRelation"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}}]}}]}}]} as unknown as DocumentNode<CreateWorkRelationMutation, CreateWorkRelationMutationVariables>;
export const GetWorkSetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetWorkSet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"workId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"work"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"workId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"workId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"relations"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"relationTypes"},"value":{"kind":"EnumValue","value":"IS_PART_OF"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"workRelationId"}},{"kind":"Field","name":{"kind":"Name","value":"relatedWork"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"titles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"markupFormat"},"value":{"kind":"EnumValue","value":"PLAIN_TEXT"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"TitleFragment"}}]}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"TitleFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Title"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"fullTitle"}},{"kind":"Field","name":{"kind":"Name","value":"localeCode"}},{"kind":"Field","name":{"kind":"Name","value":"subtitle"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"titleId"}}]}}]} as unknown as DocumentNode<GetWorkSetQuery, GetWorkSetQueryVariables>;
export const ContributorAdminListDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ContributorAdminList"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributors"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"FULL_NAME"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"orcid"}},{"kind":"Field","name":{"kind":"Name","value":"website"}}]}}]}}]} as unknown as DocumentNode<ContributorAdminListQuery, ContributorAdminListQueryVariables>;
export const ContributorAdminCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ContributorAdminCount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorCount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}]}]}}]} as unknown as DocumentNode<ContributorAdminCountQuery, ContributorAdminCountQueryVariables>;
export const ContributorAdminCreditsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ContributorAdminCredits"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contributorId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"offset"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributor"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contributorId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contributorId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"contributions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}},{"kind":"Argument","name":{"kind":"Name","value":"offset"},"value":{"kind":"Variable","name":{"kind":"Name","value":"offset"}}},{"kind":"Argument","name":{"kind":"Name","value":"order"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"field"},"value":{"kind":"EnumValue","value":"CONTRIBUTION_ID"}},{"kind":"ObjectField","name":{"kind":"Name","value":"direction"},"value":{"kind":"EnumValue","value":"ASC"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}},{"kind":"Field","name":{"kind":"Name","value":"workId"}},{"kind":"Field","name":{"kind":"Name","value":"contributionType"}},{"kind":"Field","name":{"kind":"Name","value":"mainContribution"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"contributionOrdinal"}},{"kind":"Field","name":{"kind":"Name","value":"work"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"titles"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"canonical"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}},{"kind":"Field","name":{"kind":"Name","value":"imprint"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisher"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"publisherName"}}]}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<ContributorAdminCreditsQuery, ContributorAdminCreditsQueryVariables>;
export const ContributorAdminRepointCreditDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ContributorAdminRepointCredit"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PatchContribution"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateContribution"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributionId"}},{"kind":"Field","name":{"kind":"Name","value":"contributorId"}}]}}]}}]} as unknown as DocumentNode<ContributorAdminRepointCreditMutation, ContributorAdminRepointCreditMutationVariables>;
export const ContributorAdminDeleteDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ContributorAdminDelete"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"contributorId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteContributor"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"contributorId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"contributorId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"contributorId"}}]}}]}}]} as unknown as DocumentNode<ContributorAdminDeleteMutation, ContributorAdminDeleteMutationVariables>;
export const InitFrontcoverFileUploadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InitFrontcoverFileUpload"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewFrontcoverFileUpload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"initFrontcoverFileUpload"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fileUploadId"}},{"kind":"Field","name":{"kind":"Name","value":"uploadUrl"}},{"kind":"Field","name":{"kind":"Name","value":"uploadHeaders"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}}]}}]}}]} as unknown as DocumentNode<InitFrontcoverFileUploadMutation, InitFrontcoverFileUploadMutationVariables>;
export const InitPublicationFileUploadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InitPublicationFileUpload"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewPublicationFileUpload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"initPublicationFileUpload"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fileUploadId"}},{"kind":"Field","name":{"kind":"Name","value":"uploadUrl"}},{"kind":"Field","name":{"kind":"Name","value":"uploadHeaders"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}}]}}]}}]} as unknown as DocumentNode<InitPublicationFileUploadMutation, InitPublicationFileUploadMutationVariables>;
export const InitWorkFeaturedVideoFileUploadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InitWorkFeaturedVideoFileUpload"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewWorkFeaturedVideoFileUpload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"initWorkFeaturedVideoFileUpload"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fileUploadId"}},{"kind":"Field","name":{"kind":"Name","value":"uploadUrl"}},{"kind":"Field","name":{"kind":"Name","value":"uploadHeaders"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}}]}}]}}]} as unknown as DocumentNode<InitWorkFeaturedVideoFileUploadMutation, InitWorkFeaturedVideoFileUploadMutationVariables>;
export const InitAdditionalResourceFileUploadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InitAdditionalResourceFileUpload"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewAdditionalResourceFileUpload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"initAdditionalResourceFileUpload"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fileUploadId"}},{"kind":"Field","name":{"kind":"Name","value":"uploadUrl"}},{"kind":"Field","name":{"kind":"Name","value":"uploadHeaders"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}}]}}]}}]} as unknown as DocumentNode<InitAdditionalResourceFileUploadMutation, InitAdditionalResourceFileUploadMutationVariables>;
export const InitAccessibilityReportFileUploadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InitAccessibilityReportFileUpload"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"NewAccessibilityReportFileUpload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"initAccessibilityReportFileUpload"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fileUploadId"}},{"kind":"Field","name":{"kind":"Name","value":"uploadUrl"}},{"kind":"Field","name":{"kind":"Name","value":"uploadHeaders"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}},{"kind":"Field","name":{"kind":"Name","value":"expiresAt"}}]}}]}}]} as unknown as DocumentNode<InitAccessibilityReportFileUploadMutation, InitAccessibilityReportFileUploadMutationVariables>;
export const DeleteAccessibilityReportFileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteAccessibilityReportFile"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"publicationId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Uuid"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteAccessibilityReportFile"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"publicationId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"publicationId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fileId"}}]}}]}}]} as unknown as DocumentNode<DeleteAccessibilityReportFileMutation, DeleteAccessibilityReportFileMutationVariables>;
export const CompleteFileUploadDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CompleteFileUpload"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CompleteFileUpload"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"completeFileUpload"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fileId"}},{"kind":"Field","name":{"kind":"Name","value":"fileType"}},{"kind":"Field","name":{"kind":"Name","value":"mimeType"}},{"kind":"Field","name":{"kind":"Name","value":"bytes"}},{"kind":"Field","name":{"kind":"Name","value":"objectKey"}},{"kind":"Field","name":{"kind":"Name","value":"cdnUrl"}}]}}]}}]} as unknown as DocumentNode<CompleteFileUploadMutation, CompleteFileUploadMutationVariables>;