'use client';

import SpeedDialAction, { SpeedDialActionProps } from '@mui/material/SpeedDialAction';

import { trackEvent } from '@/src/shared/analytics';
import { sanitizeLabel } from '@/src/shared/analytics/label';
import { normalizePath } from '@/src/shared/analytics/normalizePath';

const SpeedDialActions = (props: SpeedDialActionProps) => {
  const { onClick, slotProps } = props;

  const handleClick: SpeedDialActionProps['onClick'] = (event) => {
    // The action's label when it has a plain one, else the page: a speed dial action is a constant, never user input.
    const title = (slotProps?.tooltip as { title?: unknown } | undefined)?.title;
    const label = typeof title === 'string' ? title : normalizePath(window.location.pathname);

    trackEvent('SpeedDial', 'action', sanitizeLabel(label));
    onClick?.(event);
  };

  return <SpeedDialAction {...props} onClick={handleClick} />;
};

export default SpeedDialActions;
