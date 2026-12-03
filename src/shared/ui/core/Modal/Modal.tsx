'use client';

import Modal, { type ModalProps } from '@mui/material/Modal';
import { useEffect, useRef } from 'react';

import { trackEvent } from '@/src/shared/analytics';
import { normalizePath } from '@/src/shared/analytics/normalizePath';

const ModalComponent = (props: ModalProps) => {
  const { open } = props;
  const openedAt = useRef(0);

  // A modal opened and closed (thoth-app#339), named by the page it is on and with how long it stayed open. Together
  // with the mutation events this shows modals that were opened and dropped.
  useEffect(() => {
    if (!open) return;

    openedAt.current = Date.now();
    const route = normalizePath(window.location.pathname);

    trackEvent('Modal', 'open', route);

    return () => {
      trackEvent('Modal', 'close', route, Math.round((Date.now() - openedAt.current) / 1000));
    };
  }, [open]);

  return <Modal {...props} />;
};

export default ModalComponent;
