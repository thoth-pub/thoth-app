import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';

const mocks = vi.hoisted(() => ({ trackEvent: vi.fn() }));

vi.mock('@/src/shared/analytics', () => ({ trackEvent: mocks.trackEvent }));
/* eslint-disable @eslint-react/hooks-extra/no-unnecessary-use-prefix -- the mocks stand in for hooks */
vi.mock('@/src/shared/hooks', () => ({ useEscapeKey: vi.fn(), useIsDesktop: () => true }));
vi.mock('@/src/shared/store/forms/ActiveFormNavigation', () => ({
  useActiveFormNavigationTarget: () => ({ current: null }),
}));
/* eslint-enable @eslint-react/hooks-extra/no-unnecessary-use-prefix */
vi.mock('../../forms/FormControlGroup/FormControlGroup', () => ({
  default: ({ onClose }: { onClose: () => void }) => (
    <button type="button" onClick={onClose}>
      close
    </button>
  ),
}));
vi.mock('../../core/ModalWrapper/ModalWrapper', () => ({ default: () => null }));
vi.mock('./FormAttentionCue', () => ({ default: () => null }));

import { Controller } from 'react-hook-form';

import { FormWrapper } from './FormWrapper';

const schema = z.object({ name: z.string().min(3), other: z.string().min(3) });

const renderForm = (onSubmit = vi.fn().mockResolvedValue(undefined), onClose = vi.fn()) =>
  render(
    <FormWrapper
      formId="test-form"
      validationSchema={schema as never}
      defaultValues={{ name: '', other: '' }}
      validationMode="onChange"
      onSubmit={onSubmit}
      onClose={onClose}
    >
      {({ control }) => (
        <>
          <Controller control={control} name="name" render={({ field }) => <input aria-label="name" {...field} />} />
          <Controller control={control} name="other" render={({ field }) => <input aria-label="other" {...field} />} />
          <button type="submit">save</button>
        </>
      )}
    </FormWrapper>,
  );

const events = (action: string) => mocks.trackEvent.mock.calls.filter((c) => c[1] === action);

describe('FormWrapper tracking', () => {
  afterEach(() => {
    cleanup();
    mocks.trackEvent.mockClear();
  });

  it('reports open once and cancel when closed without saving', async () => {
    const onClose = vi.fn();
    renderForm(undefined, onClose);

    expect(events('open')).toHaveLength(1);
    await userEvent.click(screen.getByText('close'));
    expect(events('cancel')).toHaveLength(1);
    expect(onClose).toHaveBeenCalled();
  });

  it('reports each field error once, by name only', async () => {
    renderForm();
    await userEvent.type(screen.getByLabelText('name'), 'a');
    await userEvent.type(screen.getByLabelText('name'), 'b');

    await waitFor(() => expect(events('field_error')).toHaveLength(1));
    expect(events('field_error')[0][2]).toBe('test-form.name');
  });

  it('reports submit, and no cancel when closed after a successful save', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    renderForm(onSubmit);
    await userEvent.type(screen.getByLabelText('name'), 'abc');
    await userEvent.type(screen.getByLabelText('other'), 'def');
    await userEvent.click(screen.getByText('save'));

    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    await waitFor(() => expect(events('submit')).toHaveLength(1));
    await userEvent.click(screen.getByText('close'));
    expect(events('cancel')).toHaveLength(0);
  });
});
