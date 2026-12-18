import { appConfig } from '@/src/shared/config';
import { ERRORS, FORM_FIELDS, NOTIFICATIONS } from '@/src/shared/constants';
import { useNotifications } from '@/src/shared/hooks';
import { NAMESPACES } from '@/src/shared/i18n/model/i18n.types';
import { Button, HostedFileField, TranslatedContent } from '@/src/shared/ui';

import { getAccessibilityReportFileValidationSchema } from '../../../model/publication.validation';

type EditAccessibilityReportFileProps = {
  busy?: boolean;
  disabled: boolean;
  loading: boolean;
  deleting?: boolean;
  fileUrl?: string | null;
  progress?: number | null;
  onSubmit?: (file: File) => void | Promise<void>;
  onRemove?: () => void | Promise<void>;
};

const { PUBLICATION_UPLOAD_FILE_DISABLED } = NOTIFICATIONS;
const { PUBLICATION_ACCESSIBILITY_REPORT_FILE } = FORM_FIELDS;

// Extensions accompany the MIME types so pickers keep offering files the
// browser reports with an empty or unknown MIME type.
const acceptedFileTypes = [
  ...appConfig.supportedAccessibilityReportFileTypes,
  ...appConfig.supportedAccessibilityReportFileExtensions,
];

const EditAccessibilityReportFile = ({
  busy = false,
  disabled,
  loading,
  deleting = false,
  fileUrl,
  progress,
  onSubmit,
  onRemove,
}: EditAccessibilityReportFileProps) => {
  const { sendErrorNotification } = useNotifications();

  const onDisabledClick = () => {
    sendErrorNotification(PUBLICATION_UPLOAD_FILE_DISABLED);
  };

  const onFileSelect = (file: File) => {
    const result = getAccessibilityReportFileValidationSchema().safeParse({
      [PUBLICATION_ACCESSIBILITY_REPORT_FILE.name]: [file],
    });

    if (!result.success) {
      sendErrorNotification(result.error.issues[0]?.message ?? ERRORS.FILE_FORMAT_INVALID);
      return;
    }

    const submission = onSubmit?.(file);
    if (submission) void submission.catch(() => undefined);
  };

  const onRemoveClick = () => {
    const removal = onRemove?.();
    if (removal) void removal.catch(() => undefined);
  };

  return (
    <div className="flex flex-col gap-2">
      <HostedFileField
        accept={acceptedFileTypes}
        busy={busy || deleting}
        disabled={disabled}
        fileUrl={fileUrl ?? ''}
        label={<TranslatedContent content="accessibilityReportFile.label" namespace={NAMESPACES.enum.forms} />}
        loading={loading}
        progress={progress}
        testId="accessibility-report-file-field"
        onFileSelect={onFileSelect}
        onDisabledAction={onDisabledClick}
      />
      {!!fileUrl && !loading && (
        <div className="flex justify-end">
          <Button type="button" disabled={busy || deleting} onClick={onRemoveClick}>
            <TranslatedContent content="accessibilityReportFile.remove" namespace={NAMESPACES.enum.forms} />
          </Button>
        </div>
      )}
    </div>
  );
};

export default EditAccessibilityReportFile;
