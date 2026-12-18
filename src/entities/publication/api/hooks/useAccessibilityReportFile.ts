import { useMutation, useQueryClient } from '@tanstack/react-query';

import { NOTIFICATIONS, QueryKeys } from '@/src/shared/constants';
import { useServices } from '@/src/shared/context';
import { useNotifications, usePreventInteraction, usePreventNavigation, useProgress } from '@/src/shared/hooks';

import { PublicationId } from '../../model/publication.types';

const { UPLOAD_FILE_FAILED, ACCESSIBILITY_REPORT_DELETE_FAILED } = NOTIFICATIONS;

const useAccessibilityReportFile = (workId: string) => {
  const { publicationService } = useServices();
  const queryClient = useQueryClient();
  const { sendErrorNotification } = useNotifications();
  const { progress, setProgress, startProgress, resetProgress } = useProgress();

  // Hosting or removing a report also sets or clears the publication's
  // accessibilityReportUrl on the API side, so the whole work is refetched.
  const refreshWork = () => queryClient.invalidateQueries({ queryKey: [QueryKeys.work, workId] });

  const { mutateAsync: uploadMutation, isPending: isUploading } = useMutation({
    mutationFn: async ({ publicationId, file }: { publicationId: PublicationId; file: File }) => {
      startProgress();
      return publicationService.uploadAccessibilityReportFile(publicationId, file, setProgress);
    },
    onSettled: resetProgress,
    onSuccess: refreshWork,
    onError: (error) => {
      sendErrorNotification(error?.message ?? UPLOAD_FILE_FAILED);
    },
  });

  const { mutateAsync: deleteMutation, isPending: isDeleting } = useMutation({
    mutationFn: async (publicationId: PublicationId) => publicationService.deleteAccessibilityReportFile(publicationId),
    onSuccess: refreshWork,
    onError: (error) => {
      sendErrorNotification(error?.message ?? ACCESSIBILITY_REPORT_DELETE_FAILED);
    },
  });

  usePreventNavigation(isUploading);
  usePreventInteraction(isUploading || isDeleting);

  return {
    uploadAccessibilityReportFile: (publicationId: PublicationId, file: File) =>
      uploadMutation({ publicationId, file }),
    deleteAccessibilityReportFile: deleteMutation,
    uploadLoading: isUploading,
    deleteLoading: isDeleting,
    progress,
  };
};

export default useAccessibilityReportFile;
