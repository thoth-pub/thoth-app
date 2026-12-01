'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { trackEvent } from '@/src/shared/analytics';
import { normalizePath } from '@/src/shared/analytics/normalizePath';
import { Typography } from '@/src/shared/ui';

export default function NotFound() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent('Error', 'not_found', normalizePath(pathname));
  }, [pathname]);

  return (
    <div className="flex h-full w-full items-center justify-center">
      <Typography variant="h1">404 - Page Not Found</Typography>
    </div>
  );
}
