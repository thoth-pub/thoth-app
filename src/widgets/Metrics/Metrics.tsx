'use client';

import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { Button, Typography } from '@mui/material';

import { PublisherCapability } from '@/gql/graphql';
import { usePublisherStateMachine } from '@/src/entities/publisher';
import usePublisherMetricsDashboardUrl from '@/src/entities/publisher/api/hooks/usePublisherMetricsDashboardUrl';
import usePublisherServiceConfiguration from '@/src/entities/publisher/api/hooks/usePublisherServiceConfiguration';
import { useOpenPackagePanel } from '@/src/features/publisher/ui/PublisherPackage/packagePanel';
import { NAMESPACES } from '@/src/shared/i18n/model/i18n.types';
import { ContentSection, Skeleton, TranslatedContent } from '@/src/shared/ui';

import MetricsPreview from './MetricsPreview';

export const PRICING_URL = 'https://thoth.pub/pricing';
export const CONTACT_EMAIL = 'info@thoth.pub';

// The first of the two packages that the upsell names as including Metrics. The
// package panel shows it open when the upsell's button opens the panel.
const UPSELL_PACKAGE = 'sphinx';

// Only an https URL is ever linked; anything else is treated as "no URL".
export const toSafeDashboardUrl = (value: string | null) => {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
};

// The package is never inspected here: the backend's effective capabilities
// decide whether this publisher has metrics. A failed read shows the neutral
// "not available" message rather than an upsell a subscriber might wrongly see.
//
// APP-PKG-MENU-02 (thoth-app#352): while the menu shows the publisher's package,
// the upsell's button opens the package panel that belongs to it, and no longer
// leaves the app for the pricing page. The panel has its own way to that page.
// The button asks for the panel with one package shown open and still reads
// nothing about the publisher's own: what the panel shows is the panel's to
// decide. While the menu shows no package, the button is the pricing link.
const Metrics = () => {
  const openPackagePanel = useOpenPackagePanel();
  const { activePublisher } = usePublisherStateMachine();
  const { serviceConfiguration, isLoading, error } = usePublisherServiceConfiguration(activePublisher?.id ?? '');

  const hasMetrics = serviceConfiguration?.effectiveCapabilities.includes(PublisherCapability.MetricsDashboard);
  const { metricsDashboardUrl, isLoading: isUrlLoading } = usePublisherMetricsDashboardUrl(
    hasMetrics ? (activePublisher?.id ?? '') : '',
  );
  const dashboardUrl = toSafeDashboardUrl(metricsDashboardUrl);

  return (
    <>
      <ContentSection>
        <Typography component="h1" variant="h1" className="pl-4">
          <TranslatedContent content="title" namespace={NAMESPACES.enum.metrics} />
        </Typography>
      </ContentSection>
      <ContentSection>
        {isLoading || (hasMetrics && isUrlLoading) ? (
          <Skeleton variant="rounded" height={160} />
        ) : hasMetrics && dashboardUrl ? (
          <div className="flex flex-col items-start gap-3 pl-4">
            <Typography>
              <TranslatedContent content="dashboardBody" namespace={NAMESPACES.enum.metrics} />
            </Typography>
            <Button
              variant="contained"
              href={dashboardUrl}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<OpenInNewRoundedIcon aria-hidden />}
            >
              <TranslatedContent content="openDashboard" namespace={NAMESPACES.enum.metrics} />
              <span className="sr-only">
                {' ('}
                <TranslatedContent content="openDashboardNewTab" namespace={NAMESPACES.enum.metrics} />
                {')'}
              </span>
            </Button>
          </div>
        ) : hasMetrics || error || !serviceConfiguration ? (
          <Typography className="pl-4">
            <TranslatedContent content="unavailable" namespace={NAMESPACES.enum.metrics} />
          </Typography>
        ) : (
          <div className="relative min-h-[28rem] overflow-hidden rounded-md border border-gray-300">
            <MetricsPreview />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="flex max-w-sm flex-col items-start gap-3 rounded-md border border-gray-300 bg-white p-5 shadow-lg">
                <Typography component="h2" variant="h2">
                  <TranslatedContent content="upsellTitle" namespace={NAMESPACES.enum.metrics} />
                </Typography>
                <Typography>
                  <TranslatedContent content="upsellBody" namespace={NAMESPACES.enum.metrics} />
                </Typography>
                {openPackagePanel ? (
                  <Button
                    variant="contained"
                    aria-haspopup="dialog"
                    onClick={() => openPackagePanel({ source: 'metrics', expandedPackage: UPSELL_PACKAGE })}
                  >
                    <TranslatedContent content="plans" namespace={NAMESPACES.enum.metrics} />
                  </Button>
                ) : (
                  <Button variant="contained" href={PRICING_URL} target="_blank" rel="noopener noreferrer">
                    <TranslatedContent content="plans" namespace={NAMESPACES.enum.metrics} />
                  </Button>
                )}
                <Typography variant="body2">
                  <TranslatedContent content="contact" namespace={NAMESPACES.enum.metrics} />{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </Typography>
              </div>
            </div>
          </div>
        )}
      </ContentSection>
    </>
  );
};

export default Metrics;
