import { Activity } from 'react';

import { AccessibilityExceptionType, AccessibilityStandardType } from '@/src/shared/types';
import { TableFormsHeader, TableFormsWrapper } from '@/src/shared/ui';
import {
  isAccessibilityStandardAvailable,
  isDimensionsAvailable,
  isFileAvailable,
  isFullTextUrlAvailable,
} from '@/src/shared/utils';

import type {
  PublicationAccessibilityForm,
  PublicationDimensionsForm,
  PublicationType,
} from '../../model/publication.types';
import { EditAccessibility } from './components/EditAccessibility';
import EditAccessibilityReportFile from './components/EditAccessibilityReportFile';
import { EditDimensions } from './components/EditDimensions';
import EditFile from './components/EditFile';
import EditIsbn from './components/EditIsbn';
import EditPublicationType from './components/EditPublicationType';

type EditPublicationProps = {
  publicationType: PublicationType;
  isbn: string;
  width: number;
  widthIn: number;
  height: number;
  heightIn: number;
  depth: number;
  depthIn: number;
  weight: number;
  weightOz: number;
  fileUrl: string;
  loading: boolean;
  fileUploadLoading?: boolean;
  // Locks file selection without upload presentation while a surrounding
  // request (e.g. the create mutation) is in flight.
  fileUploadBusy?: boolean;
  pendingFileName?: string;
  accessibilityStandards: AccessibilityStandardType[];
  accessibilityException: AccessibilityExceptionType | null;
  accessibilityReportUrl: string;
  // Hosted accessibility report: the control shows only when an upload handler is given
  // (the publication must already exist).
  accessibilityReportFileUrl?: string | null;
  accessibilityReportFileLoading?: boolean;
  accessibilityReportFileDeleting?: boolean;
  accessibilityReportFileProgress?: number | null;
  isDimensionFormHidden: boolean;
  isUploadFileFormDisabled: boolean;
  uploadProgress?: number | null;
  children?: (isFullTextUrlHidden: boolean, publicationFileField: React.ReactNode) => Readonly<React.ReactNode>;
  onDone?: () => void;
  onClose?: () => void;
  onUpdateType?: (type: PublicationType) => void | Promise<void>;
  onUpdateIsbn?: (isbn: string) => void | Promise<void>;
  onUpdateDimensions?: (dimensions: PublicationDimensionsForm) => void | Promise<void>;
  onUpdateAccessibility?: (data: PublicationAccessibilityForm) => void | Promise<void>;
  onDeleteAccessibility?: () => void | Promise<void>;
  onUpdateFile?: (file: File) => void | Promise<void>;
  onUpdateAccessibilityReportFile?: (file: File) => void | Promise<void>;
  onDeleteAccessibilityReportFile?: () => void | Promise<void>;
};

const emptyAccessibilityStandards: EditPublicationProps['accessibilityStandards'] = [];

const EditPublication = (props: EditPublicationProps) => {
  const {
    publicationType,
    isbn,
    width,
    widthIn,
    height,
    heightIn,
    depth,
    depthIn,
    weight,
    weightOz,
    loading,
    fileUploadLoading = false,
    fileUploadBusy = false,
    pendingFileName,
    isDimensionFormHidden,
    accessibilityStandards = emptyAccessibilityStandards,
    accessibilityException,
    accessibilityReportUrl,
    accessibilityReportFileUrl,
    accessibilityReportFileLoading = false,
    accessibilityReportFileDeleting = false,
    accessibilityReportFileProgress,
    fileUrl,
    isUploadFileFormDisabled,
    children,
    onDone,
    onClose,
    onUpdateType,
    onUpdateIsbn,
    onUpdateDimensions,
    onUpdateAccessibility,
    onDeleteAccessibility,
    onUpdateFile,
    onUpdateAccessibilityReportFile,
    onDeleteAccessibilityReportFile,
    uploadProgress,
  } = props;

  const isDimensionsHidden = isDimensionFormHidden || !isDimensionsAvailable(publicationType);
  const isFullTextUrlHidden = !isFullTextUrlAvailable(publicationType);
  const isAccessabilitySectionAvailable = isAccessibilityStandardAvailable(publicationType);
  const isUploadFileFormHidden = !isFileAvailable(publicationType);

  const publicationFileField = !isUploadFileFormHidden ? (
    <EditFile
      publicationType={publicationType}
      busy={fileUploadBusy}
      disabled={isUploadFileFormDisabled}
      fileUrl={fileUrl}
      loading={fileUploadLoading}
      pendingFileName={pendingFileName}
      progress={uploadProgress}
      onSubmit={onUpdateFile}
    />
  ) : null;

  return (
    <TableFormsWrapper>
      <TableFormsHeader title={publicationType} onDone={onDone} onClose={onClose} isCloseDisabled={loading} />
      <EditPublicationType publicationType={publicationType} onSubmit={onUpdateType} />
      <EditIsbn isbn={isbn} onSubmit={onUpdateIsbn} />
      {!isDimensionsHidden && (
        <EditDimensions
          width={width}
          widthIn={widthIn}
          height={height}
          heightIn={heightIn}
          depth={depth}
          depthIn={depthIn}
          weight={weight}
          weightOz={weightOz}
          onSubmit={onUpdateDimensions}
        />
      )}

      {children?.(isFullTextUrlHidden, publicationFileField)}

      <Activity mode={isAccessabilitySectionAvailable ? 'visible' : 'hidden'}>
        <EditAccessibility
          publicationType={publicationType}
          standards={accessibilityStandards}
          exception={accessibilityException}
          reportUrl={accessibilityReportUrl}
          onSubmit={onUpdateAccessibility}
          onDelete={onDeleteAccessibility}
        />
        {onUpdateAccessibilityReportFile && (
          <EditAccessibilityReportFile
            busy={fileUploadBusy}
            disabled={isUploadFileFormDisabled}
            loading={accessibilityReportFileLoading}
            deleting={accessibilityReportFileDeleting}
            fileUrl={accessibilityReportFileUrl}
            progress={accessibilityReportFileProgress}
            onSubmit={onUpdateAccessibilityReportFile}
            onRemove={onDeleteAccessibilityReportFile}
          />
        )}
      </Activity>
    </TableFormsWrapper>
  );
};

export default EditPublication;
