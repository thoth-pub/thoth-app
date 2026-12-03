import { ClientError } from 'graphql-request';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const trackEvent = vi.hoisted(() => vi.fn());

vi.mock('./matomo', () => ({ trackEvent }));

import { getErrorClass, getOperationName, SLOW_REQUEST_MS, trackMutation, trackRequestDuration } from './trackMutation';

const document = (name: string | null) => ({
  kind: 'Document',
  definitions: [
    { kind: 'OperationDefinition', operation: 'mutation', name: name ? { kind: 'Name', value: name } : undefined },
  ],
});

describe('trackMutation', () => {
  beforeEach(() => trackEvent.mockClear());

  it('reads the operation name', () => {
    expect(getOperationName(document('CreateWork'))).toBe('CreateWork');
    expect(getOperationName(document(null))).toBe('unknown');
    expect(getOperationName(undefined)).toBe('unknown');
  });

  it('reports a success', () => {
    trackMutation(document('DeleteSeries'), null);

    expect(trackEvent).toHaveBeenCalledWith('Mutation', 'DeleteSeries', 'success');
  });

  it('reports the error class and never the message', () => {
    const error = new ClientError(
      { status: 200, errors: [{ message: 'secret title', extensions: { type: 'NO_ACCESS' } }] } as never,
      { query: '' },
    );

    trackMutation(document('UpdateWork'), error);

    expect(trackEvent).toHaveBeenCalledWith('Mutation', 'UpdateWork', 'error:NO_ACCESS');
    expect(JSON.stringify(trackEvent.mock.calls)).not.toContain('secret');
  });

  it('falls back to the http status, then network', () => {
    const http = new ClientError({ status: 500, errors: [{ message: 'x' }] } as never, { query: '' });

    expect(getErrorClass(http)).toBe('http_500');
    expect(getErrorClass(new TypeError('fetch failed'))).toBe('network');
  });
});

describe('trackMutation safety', () => {
  it('never throws, even when the tracker does', () => {
    trackEvent.mockImplementationOnce(() => {
      throw new Error('tracker down');
    });

    expect(() => trackMutation(document('CreateWork'), null)).not.toThrow();
  });
});

describe('trackRequestDuration', () => {
  beforeEach(() => trackEvent.mockClear());

  it('reports only slow requests, with the operation name and the duration', () => {
    trackRequestDuration(document('GetWorks'), Date.now() - 100);
    expect(trackEvent).not.toHaveBeenCalled();

    trackRequestDuration(document('GetWorks'), Date.now() - SLOW_REQUEST_MS - 500);
    expect(trackEvent).toHaveBeenCalledTimes(1);

    const [category, action, name, duration] = trackEvent.mock.calls[0];

    expect([category, action, name]).toEqual(['Performance', 'slow_request', 'GetWorks']);
    expect(duration).toBeGreaterThanOrEqual(SLOW_REQUEST_MS);
  });
});
