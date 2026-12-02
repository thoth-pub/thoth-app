'use client';

import { useEffect } from 'react';

import { trackEvent } from '@/src/shared/analytics';
import { Typography } from '@/src/shared/ui';

export default function NotFound() {
  useEffect(() => {
    // No path: an unknown route can hold anything.
    trackEvent('Error', 'not_found');
  }, []);

  return (
    <div className="flex h-full w-full items-center justify-center">
      <Typography variant="h1">404 - Page Not Found</Typography>
    </div>
  );
}
