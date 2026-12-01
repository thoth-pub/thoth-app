'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { useSession } from 'next-auth/react';
import { useEffect, useRef } from 'react';

import { usePublisherStateMachine } from '@/src/entities/publisher';
import { useUser } from '@/src/entities/user';
import {
  isMatomoEnabled,
  matomoConfig,
  resetUserId,
  setPublisher,
  setUserId,
  trackPageView,
} from '@/src/shared/analytics/matomo';
import { matomoScript } from '@/src/shared/analytics/matomoScript';

const script = matomoScript(matomoConfig.url);

/**
 * Reports the app's page views (thoth-app#336). The app is a single-page application, so a page view is sent on the
 * first render and on every route change, not by the tracker script.
 *
 * A page view waits until the identity has settled (a signed-out visitor, a settled `me`, or a failed `me`). The
 * settled identity is the one `useUser` latches, so a background refetch or a token rotation does not move it and
 * does not send a second view. The user ID is the Thoth user id from `me`, and the "Publisher" dimension is the active
 * publisher's name.
 */
const MatomoPageViews = () => {
  const pathname = usePathname();
  const { status } = useSession();
  const { settledUser, identitySettled, error } = useUser();
  const { activePublisher } = usePublisherStateMachine();

  const identified = useRef(false);

  const ready = status === 'unauthenticated' || (status === 'authenticated' && (identitySettled || Boolean(error)));

  const userId = status === 'authenticated' ? (settledUser?.id ?? '') : '';
  const publisherName = userId === '' ? null : (activePublisher?.name ?? null);

  useEffect(() => {
    if (userId !== '') {
      setUserId(userId);
      identified.current = true;
    } else if (status === 'unauthenticated' && identified.current) {
      resetUserId();
      identified.current = false;
    }
  }, [userId, status]);

  useEffect(() => {
    setPublisher(publisherName);
  }, [publisherName]);

  useEffect(() => {
    if (!ready) return;

    trackPageView(pathname, document.title);
  }, [pathname, ready]);

  return null;
};

/** Renders nothing, and runs none of its hooks, when Matomo is not configured. */
const MatomoTracker = () => {
  if (!isMatomoEnabled() || script === null) return null;

  return (
    <>
      <Script id="matomo" strategy="afterInteractive">
        {script}
      </Script>
      <MatomoPageViews />
    </>
  );
};

export default MatomoTracker;
