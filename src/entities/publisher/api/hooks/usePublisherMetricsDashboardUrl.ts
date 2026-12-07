'use client';

import { useQuery } from '@tanstack/react-query';

import { useServices } from '@/src/shared/context';

import type { PublisherId } from '../../model/publisher.types';

// Query-key base, scoped per publisher so a change of active publisher never
// shows another publisher's URL. Kept local, like the service-configuration key.
export const PUBLISHER_METRICS_DASHBOARD_URL_QUERY_KEY = 'publisherMetricsDashboardUrl';

const usePublisherMetricsDashboardUrl = (publisherId: PublisherId) => {
  const { publisherService } = useServices();

  const { data, isLoading, error } = useQuery({
    queryKey: [PUBLISHER_METRICS_DASHBOARD_URL_QUERY_KEY, publisherId],
    queryFn: () => publisherService.getPublisherMetricsDashboardUrl(publisherId),
    enabled: publisherId.length > 0,
  });

  return {
    metricsDashboardUrl: data ?? null,
    // Whether the address has been read at least once: true for a publisher with no address, and
    // still true when a later re-read fails. False while the first read runs or after it failed.
    isKnown: data !== undefined,
    isLoading,
    error,
  };
};

export default usePublisherMetricsDashboardUrl;
