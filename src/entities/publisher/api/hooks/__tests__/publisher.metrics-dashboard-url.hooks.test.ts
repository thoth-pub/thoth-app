import { beforeEach, describe, expect, it, vi } from 'vitest';

// The options given to useQuery and useMutation are captured, so that the query identity, the
// mutation function and the mutation's lifecycle can be checked without rendering (as in
// publisher.service-configuration.hooks.test.ts).
const useQueryMock = vi.fn();
const useMutationMock = vi.fn();
const setQueryDataMock = vi.fn();
const cancelQueriesMock = vi.fn();
const invalidateQueriesMock = vi.fn();
const sendErrorNotificationMock = vi.fn();
const useQueryClientMock = vi.fn(() => ({
  setQueryData: setQueryDataMock,
  cancelQueries: cancelQueriesMock,
  invalidateQueries: invalidateQueriesMock,
}));

vi.mock('@tanstack/react-query', () => ({
  useQuery: (options: unknown) => useQueryMock(options),
  useMutation: (options: unknown) => useMutationMock(options),
  useQueryClient: () => useQueryClientMock(),
}));

const mockServices = {
  publisherService: {
    getPublisherMetricsDashboardUrl: vi.fn(),
    setPublisherMetricsDashboardUrl: vi.fn(),
  },
};

vi.mock('@/src/shared/context', () => ({
  useServices: vi.fn(() => mockServices),
}));

vi.mock('@/src/shared/hooks', () => ({
  useNotifications: vi.fn(() => ({ sendErrorNotification: sendErrorNotificationMock })),
}));

import usePublisherMetricsDashboardUrl, {
  PUBLISHER_METRICS_DASHBOARD_URL_QUERY_KEY,
} from '../usePublisherMetricsDashboardUrl';
import useSetPublisherMetricsDashboardUrl from '../useSetPublisherMetricsDashboardUrl';

type UseQueryOptions = {
  queryKey: unknown[];
  queryFn: () => unknown;
  enabled?: boolean;
};

type UseMutationOptions = {
  retry?: boolean | number;
  mutationFn: (input: unknown) => unknown;
  onSuccess: (data: unknown, input: unknown) => unknown;
  onError: (error: unknown, input: unknown) => unknown;
};

const lastQueryOptions = (): UseQueryOptions => useQueryMock.mock.calls.at(-1)?.[0] as UseQueryOptions;

const lastMutationOptions = (): UseMutationOptions => useMutationMock.mock.calls.at(-1)?.[0] as UseMutationOptions;

const ADDRESS = 'https://metrics.example.org:8443/press';

beforeEach(() => {
  vi.clearAllMocks();
  useQueryMock.mockReturnValue({ data: undefined, isLoading: false, error: null });
  useMutationMock.mockReturnValue({ mutateAsync: vi.fn(), isPending: false });
  cancelQueriesMock.mockResolvedValue(undefined);
  invalidateQueriesMock.mockResolvedValue(undefined);
});

describe('usePublisherMetricsDashboardUrl', () => {
  it('keys the read by publisher, so one publisher never shows the address of another', () => {
    usePublisherMetricsDashboardUrl('pub-A');
    const keyA = lastQueryOptions().queryKey;

    usePublisherMetricsDashboardUrl('pub-B');
    const keyB = lastQueryOptions().queryKey;

    expect(keyA).toEqual(['publisherMetricsDashboardUrl', 'pub-A']);
    expect(keyB).toEqual(['publisherMetricsDashboardUrl', 'pub-B']);
    expect(PUBLISHER_METRICS_DASHBOARD_URL_QUERY_KEY).toBe('publisherMetricsDashboardUrl');
  });

  it('reads the address of the given publisher through the service', async () => {
    usePublisherMetricsDashboardUrl('pub-A');

    await lastQueryOptions().queryFn();

    expect(mockServices.publisherService.getPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1);
    expect(mockServices.publisherService.getPublisherMetricsDashboardUrl).toHaveBeenCalledWith('pub-A');
  });

  it('does not read at all without a publisher id', () => {
    usePublisherMetricsDashboardUrl('');

    expect(lastQueryOptions().enabled).toBe(false);
  });

  it('reads when there is a publisher id', () => {
    usePublisherMetricsDashboardUrl('pub-A');

    expect(lastQueryOptions().enabled).toBe(true);
  });

  it('reports an address that has not been read as not known, and gives no address', () => {
    useQueryMock.mockReturnValue({ data: undefined, isLoading: true, error: null });

    const result = usePublisherMetricsDashboardUrl('pub-A');

    expect(result.isKnown).toBe(false);
    expect(result.metricsDashboardUrl).toBeNull();
    expect(result.isLoading).toBe(true);
  });

  it('reports a read that failed before any address was read as not known', () => {
    const failure = new Error('Network error');
    useQueryMock.mockReturnValue({ data: undefined, isLoading: false, error: failure });

    const result = usePublisherMetricsDashboardUrl('pub-A');

    expect(result.isKnown).toBe(false);
    expect(result.metricsDashboardUrl).toBeNull();
    expect(result.error).toBe(failure);
  });

  it('reports a publisher that has no address as known, with no address', () => {
    useQueryMock.mockReturnValue({ data: null, isLoading: false, error: null });

    const result = usePublisherMetricsDashboardUrl('pub-A');

    expect(result.isKnown).toBe(true);
    expect(result.metricsDashboardUrl).toBeNull();
  });

  it('reports a stored address as known and returns it unchanged', () => {
    useQueryMock.mockReturnValue({ data: ADDRESS, isLoading: false, error: null });

    const result = usePublisherMetricsDashboardUrl('pub-A');

    expect(result.isKnown).toBe(true);
    expect(result.metricsDashboardUrl).toBe(ADDRESS);
  });

  it('keeps an address that was read as known when a later re-read fails', () => {
    // TanStack Query keeps the last data it read when a refetch fails.
    useQueryMock.mockReturnValue({ data: ADDRESS, isLoading: false, error: new Error('Network error') });

    const result = usePublisherMetricsDashboardUrl('pub-A');

    expect(result.isKnown).toBe(true);
    expect(result.metricsDashboardUrl).toBe(ADDRESS);
  });
});

describe('useSetPublisherMetricsDashboardUrl', () => {
  it('exposes the awaitable mutation and its pending state', () => {
    const mutateAsync = vi.fn();
    useMutationMock.mockReturnValue({ mutateAsync, isPending: true });

    const result = useSetPublisherMetricsDashboardUrl();

    expect(result.setMetricsDashboardUrl).toBe(mutateAsync);
    expect(result.loading).toBe(true);
  });

  it('sends the publisher and the address of the request to the service', async () => {
    useSetPublisherMetricsDashboardUrl();

    await lastMutationOptions().mutationFn({ publisherId: 'pub-A', metricsDashboardUrl: ADDRESS });

    expect(mockServices.publisherService.setPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1);
    expect(mockServices.publisherService.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith('pub-A', ADDRESS);
  });

  it('sends a clear as null', async () => {
    useSetPublisherMetricsDashboardUrl();

    await lastMutationOptions().mutationFn({ publisherId: 'pub-A', metricsDashboardUrl: null });

    expect(mockServices.publisherService.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith('pub-A', null);
  });

  it('never retries a failed save by itself', () => {
    useSetPublisherMetricsDashboardUrl();

    expect(lastMutationOptions().retry).toBe(false);
  });

  it("replaces the publisher's cached address with the API's answer, under the key the read uses", async () => {
    usePublisherMetricsDashboardUrl('pub-A');
    const readKey = lastQueryOptions().queryKey;
    useSetPublisherMetricsDashboardUrl();

    // The answer differs from what was submitted, to show that the answer is what is cached.
    await lastMutationOptions().onSuccess('https://stored.example.org/', {
      publisherId: 'pub-A',
      metricsDashboardUrl: ADDRESS,
    });

    expect(setQueryDataMock).toHaveBeenCalledTimes(1);
    expect(setQueryDataMock).toHaveBeenCalledWith(readKey, 'https://stored.example.org/');
    expect(invalidateQueriesMock).not.toHaveBeenCalled();
    expect(sendErrorNotificationMock).not.toHaveBeenCalled();
  });

  it("takes a read of that address that is still in flight out of the way before it writes the API's answer", async () => {
    // Such a read may have left before the save was applied. Its older answer must not land on top
    // of the API's, so it is cancelled, and the answer is written only once that is done.
    let finishCancelling: () => void = () => {};
    cancelQueriesMock.mockReturnValue(
      new Promise<void>((resolve) => {
        finishCancelling = resolve;
      }),
    );
    usePublisherMetricsDashboardUrl('pub-A');
    const readKey = lastQueryOptions().queryKey;
    useSetPublisherMetricsDashboardUrl();

    const written = lastMutationOptions().onSuccess(ADDRESS, { publisherId: 'pub-A', metricsDashboardUrl: ADDRESS });

    expect(cancelQueriesMock).toHaveBeenCalledTimes(1);
    expect(cancelQueriesMock).toHaveBeenCalledWith({ queryKey: readKey });
    expect(setQueryDataMock).not.toHaveBeenCalled();

    finishCancelling();
    await written;

    expect(setQueryDataMock).toHaveBeenCalledTimes(1);
    expect(setQueryDataMock).toHaveBeenCalledWith(readKey, ADDRESS);
  });

  it('caches a cleared address as null, which the read reports as known and empty', async () => {
    useSetPublisherMetricsDashboardUrl();

    await lastMutationOptions().onSuccess(null, { publisherId: 'pub-A', metricsDashboardUrl: null });

    expect(setQueryDataMock).toHaveBeenCalledWith(['publisherMetricsDashboardUrl', 'pub-A'], null);
  });

  it('writes the cache of the publisher in the request, whichever publisher is active when it settles', async () => {
    // The hook takes no publisher of its own: the only publisher its lifecycle can see is the one in
    // the request, so a change of active publisher while a save is in flight cannot redirect the write.
    useSetPublisherMetricsDashboardUrl();

    await lastMutationOptions().onSuccess(ADDRESS, { publisherId: 'pub-B', metricsDashboardUrl: ADDRESS });

    expect(cancelQueriesMock).toHaveBeenCalledWith({ queryKey: ['publisherMetricsDashboardUrl', 'pub-B'] });
    expect(cancelQueriesMock).not.toHaveBeenCalledWith({ queryKey: ['publisherMetricsDashboardUrl', 'pub-A'] });
    expect(setQueryDataMock).toHaveBeenCalledWith(['publisherMetricsDashboardUrl', 'pub-B'], ADDRESS);
    expect(setQueryDataMock).not.toHaveBeenCalledWith(['publisherMetricsDashboardUrl', 'pub-A'], ADDRESS);
  });

  it("shows the error's own message when a save fails", () => {
    useSetPublisherMetricsDashboardUrl();

    lastMutationOptions().onError(new Error('Invalid credentials.'), {
      publisherId: 'pub-A',
      metricsDashboardUrl: ADDRESS,
    });

    expect(sendErrorNotificationMock).toHaveBeenCalledTimes(1);
    expect(sendErrorNotificationMock).toHaveBeenCalledWith('Invalid credentials.');
  });

  it('writes nothing to the cache when a save fails, and reads that publisher’s address again', () => {
    // A request that failed in transit may still have been applied, so nothing is assumed either way.
    useSetPublisherMetricsDashboardUrl();

    lastMutationOptions().onError(new Error('Network error'), {
      publisherId: 'pub-B',
      metricsDashboardUrl: ADDRESS,
    });

    expect(setQueryDataMock).not.toHaveBeenCalled();
    expect(cancelQueriesMock).not.toHaveBeenCalled();
    expect(invalidateQueriesMock).toHaveBeenCalledTimes(1);
    expect(invalidateQueriesMock).toHaveBeenCalledWith({ queryKey: ['publisherMetricsDashboardUrl', 'pub-B'] });
  });

  it('starts that re-read and does not wait for it, so the form is not held busy by a slow read', () => {
    // The mutation waits for whatever its error handler returns before it rejects, and the form stays
    // busy until it does. A read that never answers stands for a slow one.
    invalidateQueriesMock.mockReturnValue(new Promise<void>(() => {}));
    useSetPublisherMetricsDashboardUrl();

    const waitedFor = lastMutationOptions().onError(new Error('Network error'), {
      publisherId: 'pub-A',
      metricsDashboardUrl: ADDRESS,
    });

    expect(invalidateQueriesMock).toHaveBeenCalledTimes(1);
    expect(waitedFor).toBeUndefined();
  });
});
