'use client';

import { EditLocations } from '@/src/entities/locations';
import { EditPrice } from '@/src/entities/price';
import { EditPublication as EditPublicationForm } from '@/src/entities/publication';
import { useUser } from '@/src/entities/user';
import type { BaseEditSectionProps } from '@/src/shared/types';

import { useEditPublication } from './useEditPublication';

type EditPublicationProps = BaseEditSectionProps & {
  isDimensionFormHidden: boolean;
  isUploadFileFormDisabled: boolean;
};

const EditPublication = (props: EditPublicationProps) => {
  const { workId, isDimensionFormHidden = false, isUploadFileFormDisabled = true } = props;

  const {
    activePublication,
    priceFormVersion,
    loading,
    fileUploadLoading,
    uploadProgress,
    defaultCurrencyOption,
    deleteLocationLoading,
    finishEditing,
    updateSizes,
    updateIsbn,
    updateType,
    updatePrices,
    updateLocations,
    deleteLocation,
    updateAccessibility,
    deleteAccessibility,
    updateFile,
    updateAccessibilityReportFile,
    removeAccessibilityReportFile,
    accessibilityReportFileUploading,
    accessibilityReportFileDeleting,
    accessibilityReportUploadProgress,
  } = useEditPublication({
    workId,
  });

  const { user } = useUser();

  if (!activePublication) return null;

  const accessibilityStandards = [
    activePublication.accessibilityStandard,
    activePublication.accessibilityAdditionalStandard,
  ].filter((standard) => !!standard);

  return (
    <EditPublicationForm
      isDimensionFormHidden={isDimensionFormHidden}
      publicationType={activePublication.type}
      isbn={activePublication.isbn}
      width={activePublication.width}
      widthIn={activePublication.widthIn}
      height={activePublication.height}
      heightIn={activePublication.heightIn}
      depth={activePublication.depth}
      depthIn={activePublication.depthIn}
      weight={activePublication.weight}
      weightOz={activePublication.weightOz}
      accessibilityStandards={accessibilityStandards}
      accessibilityException={activePublication.accessibilityException}
      accessibilityReportUrl={activePublication.accessibilityReportUrl}
      accessibilityReportFileUrl={activePublication.accessibilityReportFileUrl}
      accessibilityReportFileLoading={accessibilityReportFileUploading}
      accessibilityReportFileDeleting={accessibilityReportFileDeleting}
      accessibilityReportFileProgress={accessibilityReportUploadProgress}
      fileUrl={activePublication.fileUrl ?? ''}
      isUploadFileFormDisabled={isUploadFileFormDisabled}
      loading={loading}
      // Any in-flight publication mutation locks file selection: those setters stage a
      // snapshot taken before their mutation, so a concurrent upload's fileUrl would be
      // overwritten when the older mutation resolves.
      fileUploadBusy={loading}
      fileUploadLoading={fileUploadLoading}
      uploadProgress={uploadProgress}
      onUpdateIsbn={updateIsbn}
      onUpdateType={updateType}
      onDone={finishEditing}
      onClose={finishEditing}
      onUpdateDimensions={updateSizes}
      onUpdateAccessibility={updateAccessibility}
      onDeleteAccessibility={deleteAccessibility}
      onUpdateFile={updateFile}
      onUpdateAccessibilityReportFile={updateAccessibilityReportFile}
      onDeleteAccessibilityReportFile={removeAccessibilityReportFile}
    >
      {(isFullTextUrlHidden, publicationFileField) => (
        <>
          <EditPrice
            key={priceFormVersion}
            defaultCurrencyOption={defaultCurrencyOption}
            prices={activePublication.prices}
            onUpdate={updatePrices}
          />
          {publicationFileField}
          <EditLocations
            locations={activePublication.locations}
            isFullTextUrlHidden={isFullTextUrlHidden}
            deleteLoading={deleteLocationLoading}
            canDelete={user.isSuperuser}
            onUpdate={updateLocations}
            onDelete={deleteLocation}
          />
        </>
      )}
    </EditPublicationForm>
  );
};

export default EditPublication;
