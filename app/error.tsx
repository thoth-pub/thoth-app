'use client';

import { useEffect } from 'react';

import { trackEvent } from '@/src/shared/analytics';
import { Button, Typography } from '@/src/shared/ui';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
    // Only the error's class name: its message can quote user input.
    trackEvent('Error', 'route_error', /^[A-Za-z0-9_]{1,40}$/.test(error.name) ? error.name : 'Error');
  }, [error]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4">
      <Typography variant="h1">Something went wrong!</Typography>
      <Button variant="contained" onClick={() => reset()}>
        Try again
      </Button>
    </div>
  );
}
