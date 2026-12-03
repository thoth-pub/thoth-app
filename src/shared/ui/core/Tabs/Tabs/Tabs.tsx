'use client';

import Tabs, { type TabsProps } from '@mui/material/Tabs';

import { trackEvent } from '@/src/shared/analytics';
import { sanitizeLabel } from '@/src/shared/analytics/label';
import { normalizePath } from '@/src/shared/analytics/normalizePath';

const TabsComponent = (props: TabsProps) => {
  const { onChange } = props;

  // Which tab was chosen, named by the page and the tab's value (thoth-app#339).
  const handleChange: TabsProps['onChange'] = (event, value) => {
    trackEvent('Tab', 'select', sanitizeLabel(`${normalizePath(window.location.pathname)}#${String(value)}`));
    onChange?.(event, value);
  };

  return <Tabs {...props} onChange={handleChange} />;
};

export default TabsComponent;
