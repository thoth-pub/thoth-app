'use client';

import { useUser } from '@/src/entities/user';
import { FORM_FIELDS, HELPER_TEXT, IDs } from '@/src/shared/constants';
import { ContentWrapper, FormFieldLabel, FormTextField, Preview, Typography } from '@/src/shared/ui';
import { EditableContent } from '@/src/shared/ui/layout/EditableContent/EditableContent';

import usePublisherMetricsDashboardUrl from '../../api/hooks/usePublisherMetricsDashboardUrl';
import useSetPublisherMetricsDashboardUrl from '../../api/hooks/useSetPublisherMetricsDashboardUrl';
import type { PublisherMetricsDashboardUrlForm } from '../../model/publisher.types';
import { publisherMetricsDashboardUrlValidationSchema } from '../../model/publisher.validation';
import usePublisherStateMachine from '../../store/hooks/usePublisherStateMachine';

const { PUBLISHER_METRICS_DASHBOARD_URL } = FORM_FIELDS;

const { PUBLISHER_METRICS_DASHBOARD_URL: PUBLISHER_METRICS_DASHBOARD_URL_HELPER_TEXT } = HELPER_TEXT;

// thoth-app#355: where Thoth staff set, change and clear the active publisher's metrics dashboard URL.
//
// The row is for superusers only, because the API lets only a superuser write this field. For any other
// user this renders nothing and does not read the address, wherever it is mounted. That is a display
// rule and not secrecy: the API serves the address publicly, and it decides on every save who may write.
//
// The row is shown once the address has been read, so that the "Add" button never stands for an address
// that could not be read. An empty field clears the address: the API then gets null, never an empty
// string, which it would refuse. A save is awaited, so a failed one rejects and the form stays open
// with what was typed; the hook shows the error and reads the stored address again.
//
// The row is keyed by the publisher, so a form opened for one publisher is never carried over to
// another: a change of active publisher mounts a fresh row, closed, with that publisher's address.
const EditMetricsDashboardUrl = () => {
  const { user } = useUser();
  const { activePublisher } = usePublisherStateMachine();
  const publisherId = activePublisher?.id ?? '';
  const { metricsDashboardUrl, isKnown } = usePublisherMetricsDashboardUrl(user.isSuperuser ? publisherId : '');
  const { setMetricsDashboardUrl } = useSetPublisherMetricsDashboardUrl();

  if (!user.isSuperuser || !activePublisher || !isKnown) return null;

  const handleSubmit = async (data: PublisherMetricsDashboardUrlForm) => {
    const address = data[PUBLISHER_METRICS_DASHBOARD_URL.name];

    await setMetricsDashboardUrl({ publisherId, metricsDashboardUrl: address === '' ? null : address });
  };

  return (
    <EditableContent
      key={publisherId}
      formId={IDs.PUBLISHER_METRICS_DASHBOARD_URL}
      defaultValues={{ [PUBLISHER_METRICS_DASHBOARD_URL.name]: metricsDashboardUrl ?? '' }}
      onSubmit={handleSubmit}
      validationSchema={publisherMetricsDashboardUrlValidationSchema}
      faq={PUBLISHER_METRICS_DASHBOARD_URL_HELPER_TEXT}
      formFields={({ control }) => (
        <ContentWrapper>
          <FormFieldLabel label={PUBLISHER_METRICS_DASHBOARD_URL.label} id={PUBLISHER_METRICS_DASHBOARD_URL.name} />
          <FormTextField
            control={control}
            name={PUBLISHER_METRICS_DASHBOARD_URL.name}
            id={PUBLISHER_METRICS_DASHBOARD_URL.name}
            isUrlField
          />
        </ContentWrapper>
      )}
      preview={({ data, disabled, onEdit }) => {
        const address = data?.[PUBLISHER_METRICS_DASHBOARD_URL.name] ?? '';

        // The address is given as a child and not as the preview's own text: that text goes through
        // the translation lookup, which reads a colon (a port, for one) as a namespace separator and
        // would show only part of the address.
        return (
          <Preview label={PUBLISHER_METRICS_DASHBOARD_URL.label} value={address} disabled={disabled} onEdit={onEdit}>
            {address.length > 0 && <Typography className="break-all">{address}</Typography>}
          </Preview>
        );
      }}
    />
  );
};

export default EditMetricsDashboardUrl;
