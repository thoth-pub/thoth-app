import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from '@mui/material';
import { useCallback, useEffect, useRef } from 'react';
import {
  type Control,
  type DefaultValues,
  type FieldValues,
  SubmitHandler,
  useForm,
  type UseFormReset,
  type UseFormSetValue,
  type ValidationMode,
} from 'react-hook-form';
import type { ZodType } from 'zod';

import { trackEvent } from '@/src/shared/analytics';
import { sanitizeLabel } from '@/src/shared/analytics/label';
import { useEscapeKey, useIsDesktop } from '@/src/shared/hooks';
import type { Id } from '@/src/shared/interfaces';
import { useActiveFormNavigationTarget } from '@/src/shared/store/forms/ActiveFormNavigation';
import { mergeStyles } from '@/src/shared/utils';

import ModalWrapper from '../../core/ModalWrapper/ModalWrapper';
import FormControlGroup from '../../forms/FormControlGroup/FormControlGroup';
import FormAttentionCue from './FormAttentionCue';

export type FormProps<T extends FieldValues> = {
  validationSchema: ZodType<unknown, FieldValues>;
  defaultValues?: DefaultValues<T>;
  className?: string;
  controlsClassName?: string;
  isTableVariant?: boolean;
  validationMode?: keyof ValidationMode;
  borderTransparent?: boolean;
  showFaqButton?: boolean;
  attentionRequest?: number;
  formId: Id;
  formLabel?: string;
  children: (props: {
    control: Control<FieldValues>;
    reset: UseFormReset<FieldValues>;
    setValue: UseFormSetValue<FieldValues>;
  }) => Readonly<React.ReactNode>;
  onSubmit: SubmitHandler<T>;
  onClose: () => void;
  onInfo?: () => void;
};

export const FormWrapper = <T extends FieldValues>(props: FormProps<T>) => {
  const {
    validationSchema,
    defaultValues,
    isTableVariant = false,
    borderTransparent = false,
    validationMode = 'onChange',
    controlsClassName,
    className,
    showFaqButton,
    attentionRequest,
    formId,
    formLabel,
    children,
    onSubmit,
    onClose,
    onInfo,
  } = props;

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { isValid, isDirty, isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(validationSchema),
    mode: validationMode,
    defaultValues,
  });

  const isDesktop = useIsDesktop(980);
  const formRef = useActiveFormNavigationTarget(formId, formLabel);

  const isSubmitDisabled = !isValid || !isDirty || isSubmitting;

  // Funnel events (thoth-app#339): a form opened, then submitted or cancelled, with how long it was open. Only the
  // form's constant id is sent, never a value.
  const formName = sanitizeLabel(formId);
  const openedAt = useRef(0);
  const wasSubmitted = useRef(false);
  const reportedFields = useRef(new Set<string>());

  useEffect(() => {
    openedAt.current = Date.now();
    trackEvent('Form', 'open', formName);
  }, [formName]);

  // Each field is reported the first time it shows an error in this form: the field's name, never what was typed.
  useEffect(() => {
    Object.keys(errors).forEach((field) => {
      if (reportedFields.current.has(field)) return;

      reportedFields.current.add(field);
      trackEvent('Validation', 'field_error', sanitizeLabel(`${formName}.${field}`));
    });
  }, [errors, formName]);

  const secondsOpen = () => Math.round((Date.now() - openedAt.current) / 1000);

  const handleClose = useCallback(() => {
    if (!wasSubmitted.current)
      trackEvent('Form', 'cancel', formName, Math.round((Date.now() - openedAt.current) / 1000));

    onClose();
  }, [formName, onClose]);

  useEscapeKey(handleClose, !isDesktop);

  const handleSubmitForm = (event?: React.BaseSyntheticEvent) =>
    handleSubmit(async (data) => {
      trackEvent('Form', 'submit', formName, secondsOpen());
      await onSubmit(data as T);
      wasSubmitted.current = true;
    })(event);

  return (
    <>
      {isDesktop || (!isDesktop && isTableVariant) ? (
        <form
          ref={formRef}
          onSubmit={handleSubmitForm}
          className={mergeStyles(
            `relative flex gap-1 ${borderTransparent ? '' : 'border border-(--color-hover-border)'} bg-(--color-form-background) ${isTableVariant ? '' : 'rounded-xl p-4'} `,
            className,
          )}
        >
          <div className="grow">{children({ control: control as Control<FieldValues>, reset, setValue })}</div>
          <FormControlGroup
            isDisabled={isSubmitDisabled}
            loading={isSubmitting}
            onClose={handleClose}
            onInfo={onInfo}
            showFaqButton={showFaqButton}
            className={controlsClassName}
          />
          <FormAttentionCue attentionRequest={attentionRequest} />
        </form>
      ) : (
        <Modal open onClose={handleClose}>
          <ModalWrapper>
            <form
              ref={formRef}
              onSubmit={handleSubmitForm}
              className={mergeStyles('relative flex gap-1 rounded-xl bg-(--color-form-background) p-4', className)}
            >
              <div className="grow">{children({ control: control as Control<FieldValues>, reset, setValue })}</div>
              <FormControlGroup
                isDisabled={isSubmitDisabled}
                loading={isSubmitting}
                onClose={handleClose}
                onInfo={onInfo}
                showFaqButton={showFaqButton}
                className={controlsClassName}
              />
              <FormAttentionCue attentionRequest={attentionRequest} />
            </form>
          </ModalWrapper>
        </Modal>
      )}
    </>
  );
};
