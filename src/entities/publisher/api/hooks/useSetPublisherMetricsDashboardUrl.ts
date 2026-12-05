'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { NOTIFICATIONS } from '@/src/shared/constants';
import { useServices } from '@/src/shared/context';
import { useNotifications } from '@/src/shared/hooks';

import type { PublisherId } from '../../model/publisher.types';
import { PUBLISHER_METRICS_DASHBOARD_URL_QUERY_KEY } from './usePublisherMetricsDashboardUrl';

const { PUBLISHER_UPDATE_FAILED } = NOTIFICATIONS;

export type SetPublisherMetricsDashboardUrlInput = {
  publisherId: PublisherId;
  // The address to store, or null to clear it.
  metricsDashboardUrl: string | null;
};

// thoth-app#355: sets or clears one publisher's metrics dashboard URL.
//
// The cache entry that is written or read again is always the one of the publisher named in the
// request, never of whichever publisher is active when the request settles, so a change of active
// publisher while a save is in flight cannot put one publisher's address under another's key. That
// entry is the same one the Metrics page reads.
//
// On success the API's answer, not the submitted value, replaces the entry. A read of that entry
// that is still in flight is cancelled first: it may have left before the save was applied, and its
// older answer would otherwise land on top of the API's.
//
// On failure nothing is written: the error is shown, and the entry is read again, because a request
// that failed in transit may still have been applied by the API. That re-read is started and not
// waited for, so the form can be used again at once, however long the read takes. There is no retry:
// every failure needs a deliberate new attempt. The promise rejects on failure, which is what keeps
// the form open.
const useSetPublisherMetricsDashboardUrl = () => {
  const { publisherService } = useServices();
  const { sendErrorNotification } = useNotifications();
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    retry: false,
    mutationFn: ({ publisherId, metricsDashboardUrl }: SetPublisherMetricsDashboardUrlInput) =>
      publisherService.setPublisherMetricsDashboardUrl(publisherId, metricsDashboardUrl),
    onSuccess: async (storedUrl, { publisherId }) => {
      const queryKey = [PUBLISHER_METRICS_DASHBOARD_URL_QUERY_KEY, publisherId];

      // The cancellation is awaited: the answer is written only once the read is out of the way.
      await queryClient.cancelQueries({ queryKey });
      queryClient.setQueryData(queryKey, storedUrl);
    },
    onError: (error: Error, { publisherId }) => {
      sendErrorNotification(error?.message ?? PUBLISHER_UPDATE_FAILED);

      void queryClient.invalidateQueries({ queryKey: [PUBLISHER_METRICS_DASHBOARD_URL_QUERY_KEY, publisherId] });
    },
  });

  return {
    setMetricsDashboardUrl: mutateAsync,
    loading: isPending,
  };
};

export default useSetPublisherMetricsDashboardUrl;
