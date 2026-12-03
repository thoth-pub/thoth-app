import type { DocumentNode } from 'graphql';
import { ClientError } from 'graphql-request';

import { trackEvent } from './matomo';

/** The name of the first operation in a GraphQL document, such as `CreateWork`, or `unknown`. */
export const getOperationName = (document: unknown): string => {
  const definitions = (document as Partial<DocumentNode> | null)?.definitions ?? [];

  for (const definition of definitions) {
    if (definition.kind === 'OperationDefinition' && definition.name) {
      return definition.name.value;
    }
  }

  return 'unknown';
};

/**
 * A short class for a failed request: the API's own `extensions.type` when it sent one, else the HTTP status or
 * `network`. The error message is never sent, because it can quote user input.
 */
export const getErrorClass = (error: unknown): string => {
  if (error instanceof ClientError) {
    const type = error.response.errors?.[0]?.extensions?.type;

    if (typeof type === 'string' && /^[A-Za-z0-9_.-]{1,64}$/.test(type)) return type;

    return `http_${error.response.status}`;
  }

  const extensionsType = (error as { extensions?: { type?: unknown } } | null)?.extensions?.type;

  if (typeof extensionsType === 'string' && /^[A-Za-z0-9_.-]{1,64}$/.test(extensionsType)) return extensionsType;

  return 'network';
};

/** A request slower than this is reported, as a duration and nothing else. */
export const SLOW_REQUEST_MS = 3000;

/** Reports a GraphQL request (query or mutation) that took `SLOW_REQUEST_MS` or longer: operation name and duration. */
export const trackRequestDuration = (document: unknown, startedAt: number) => {
  try {
    const duration = Math.round(Date.now() - startedAt);

    if (duration >= SLOW_REQUEST_MS) {
      trackEvent('Performance', 'slow_request', getOperationName(document), duration);
    }
  } catch {
    // Ignored.
  }
};

/**
 * Reports one GraphQL mutation: category `Mutation`, action the operation name (`CreateWork`, `DeleteSeries`, ...),
 * name `success` or `error:<class>`. Variables and responses are never read.
 */
export const trackMutation = (document: unknown, error: unknown) => {
  // Analytics must never change the outcome of a mutation, so nothing here may throw.
  try {
    trackEvent('Mutation', getOperationName(document), error === null ? 'success' : `error:${getErrorClass(error)}`);
  } catch {
    // Ignored.
  }
};
