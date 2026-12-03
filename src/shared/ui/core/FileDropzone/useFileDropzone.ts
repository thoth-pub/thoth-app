'use client';

import { useRef, useState } from 'react';

import { trackEvent } from '@/src/shared/analytics';

export type UseFileDropzoneOptions = {
  // busy locks selection while a surrounding request is in flight: unlike
  // disabled it never triggers onDisabledAction, and unlike loading it carries
  // no upload presentation.
  busy?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onDisabledAction?: () => void;
  onFileSelect: (file: File) => void | Promise<void>;
};

const TRACKED_EXTENSIONS = new Set([
  'csv',
  'tsv',
  'xml',
  'json',
  'txt',
  'onix',
  'xlsx',
  'xls',
  'pdf',
  'epub',
  'jpg',
  'jpeg',
  'png',
  'gif',
  'webp',
  'svg',
  'zip',
]);

/** Only a known file extension is reported; anything else is `other`, and no dot is `none`. Never a name fragment. */
export const trackedExtension = (fileName: string): string => {
  if (!fileName.includes('.')) return 'none';

  const extension = (fileName.split('.').pop() ?? '').toLowerCase();

  return TRACKED_EXTENSIONS.has(extension) ? extension : 'other';
};

const useFileDropzone = ({
  busy = false,
  disabled = false,
  loading = false,
  onDisabledAction,
  onFileSelect,
}: UseFileDropzoneOptions) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const [isDragActive, setIsDragActive] = useState(false);

  const unavailable = disabled || loading || busy;

  const clearInput = () => {
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleUnavailableAction = () => {
    if (disabled && !loading && !busy) onDisabledAction?.();
  };

  const processFile = (file?: File) => {
    if (unavailable) {
      handleUnavailableAction();
      clearInput();
      return;
    }

    if (!file) {
      clearInput();
      return;
    }

    try {
      // The file's extension and size in KB: never its name (thoth-app#339).
      const extension = trackedExtension(file.name);

      trackEvent('Upload', 'file_selected', extension, Math.round(file.size / 1024));

      // Selection is an event boundary: consumers handle domain failures in
      // their callback, while this catch prevents a rejected callback from
      // becoming an unhandled promise.
      void Promise.resolve(onFileSelect(file)).catch(() => undefined);
    } finally {
      clearInput();
    }
  };

  const browse = () => {
    if (unavailable) {
      handleUnavailableAction();
      return;
    }

    inputRef.current?.click();
  };

  const onInputClick = (event: React.MouseEvent<HTMLInputElement>) => {
    if (!unavailable) return;

    event.preventDefault();
    event.stopPropagation();
    handleUnavailableAction();
  };

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    processFile(event.currentTarget.files?.[0]);
  };

  const onDragEnter = (event: React.DragEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (unavailable) return;

    dragDepth.current += 1;
    if (dragDepth.current === 1) setIsDragActive(true);
  };

  const onDragOver = (event: React.DragEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const onDragLeave = (event: React.DragEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();

    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) setIsDragActive(false);
  };

  const onDrop = (event: React.DragEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();

    dragDepth.current = 0;
    setIsDragActive(false);
    processFile(event.dataTransfer.files?.[0]);
  };

  return {
    inputRef,
    isDragActive,
    unavailable,
    clearInput,
    browse,
    onInputClick,
    onInputChange,
    onDragEnter,
    onDragOver,
    onDragLeave,
    onDrop,
  };
};

export default useFileDropzone;
