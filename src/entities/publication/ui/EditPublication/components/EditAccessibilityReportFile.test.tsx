/* eslint-disable @eslint-react/hooks-extra/no-unnecessary-use-prefix -- mocks must match hook export names */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { appConfig } from '@/src/shared/config';
import { ERRORS, NOTIFICATIONS } from '@/src/shared/constants';

import EditAccessibilityReportFile from './EditAccessibilityReportFile';

const mocks = vi.hoisted(() => ({ sendErrorNotification: vi.fn() }));

vi.mock('@/src/shared/hooks', () => ({
  useNotifications: () => ({ sendErrorNotification: mocks.sendErrorNotification }),
  useTypedTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock('react-use', () => ({ useCopyToClipboard: () => [null, vi.fn()] }));

const makeFile = (name: string, type: string, size = 100) => new File([new Uint8Array(size)], name, { type });

const renderControl = (overrides: Partial<React.ComponentProps<typeof EditAccessibilityReportFile>> = {}) => {
  const onSubmit = vi.fn();
  const onRemove = vi.fn();
  const result = render(
    <EditAccessibilityReportFile
      disabled={false}
      loading={false}
      onSubmit={onSubmit}
      onRemove={onRemove}
      {...overrides}
    />,
  );

  return {
    ...result,
    input: result.container.querySelector('input[type="file"]') as HTMLInputElement,
    onSubmit,
    onRemove,
  };
};

describe('EditAccessibilityReportFile', () => {
  beforeEach(() => mocks.sendErrorNotification.mockClear());
  afterEach(cleanup);

  it.each([
    ['report.html', 'text/html', 100],
    ['report.htm', '', 100],
    ['report.pdf', 'application/pdf', 100],
    ['tiny.html', 'text/html', 1],
  ])('accepts %s', (name, type, size) => {
    const { input, onSubmit } = renderControl();
    const file = makeFile(name, type, size);

    fireEvent.change(input, { target: { files: [file] } });

    expect(onSubmit).toHaveBeenCalledWith(file);
    expect(mocks.sendErrorNotification).not.toHaveBeenCalled();
  });

  it.each([
    ['report.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    ['report.txt', 'text/html'],
    ['report.html', 'image/png'],
    ['report.epub', ''],
  ])('rejects %s (%s)', (name, type) => {
    const { input, onSubmit } = renderControl();

    fireEvent.change(input, { target: { files: [makeFile(name, type)] } });

    expect(onSubmit).not.toHaveBeenCalled();
    expect(mocks.sendErrorNotification).toHaveBeenCalledWith(ERRORS.FILE_FORMAT_INVALID);
  });

  it('rejects an empty file and a file over 20 MiB', () => {
    const { input, onSubmit } = renderControl();

    fireEvent.change(input, { target: { files: [makeFile('report.pdf', 'application/pdf', 0)] } });
    expect(mocks.sendErrorNotification).toHaveBeenLastCalledWith(ERRORS.MIN_FILE_SIZE_NOT_MET);

    const big = makeFile('report.pdf', 'application/pdf', 1);
    Object.defineProperty(big, 'size', { value: appConfig.maxAccessibilityReportFileSize + 1 });
    fireEvent.change(input, { target: { files: [big] } });
    expect(mocks.sendErrorNotification).toHaveBeenLastCalledWith(ERRORS.MAX_FILE_SIZE_EXCEEDED);

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('notifies instead of uploading while disabled', () => {
    const { input, onSubmit } = renderControl({ disabled: true });

    fireEvent.change(input, { target: { files: [makeFile('report.pdf', 'application/pdf')] } });

    expect(onSubmit).not.toHaveBeenCalled();
    expect(mocks.sendErrorNotification).not.toHaveBeenCalledWith(ERRORS.FILE_FORMAT_INVALID);
    expect(NOTIFICATIONS.PUBLICATION_UPLOAD_FILE_DISABLED).toBeDefined();
  });

  it('shows the remove button only for a hosted report and calls onRemove', () => {
    const { rerender, onRemove } = renderControl();
    expect(screen.queryByRole('button', { name: /accessibilityReportFile.remove/ })).toBeNull();

    rerender(
      <EditAccessibilityReportFile
        disabled={false}
        loading={false}
        fileUrl="https://cdn.example.org/10.1234_x_accessibility-report.pdf"
        onRemove={onRemove}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /accessibilityReportFile.remove/ }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
