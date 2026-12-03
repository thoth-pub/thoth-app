'use client';

import { SessionProvider } from 'next-auth/react';
import { I18nextProvider } from 'react-i18next';

import SessionWatch from '@/src/features/auth/ui/SessionWatch/SessionWatch';
import { i18nConfig } from '@/src/shared/i18n';
import { LocalizationProvider, NotificationProvider, StylesCacheProvider, ThemeProvider } from '@/src/shared/providers';
import { QueryProvider } from '@/src/shared/providers/QueryProvider';

import MatomoTracker from './MatomoTracker';
import StoreProvider from './store';

// APP-AUTH-SESSION-EXPIRY-01 (thoth-app#285): an open page re-checks its
// session on this bounded interval, as well as whenever the window regains
// focus (NextAuth's default), so that an expired session is noticed by the page
// that is still showing rather than only by the next page request. It does not
// poll while offline: NextAuth reads a session fetch that fails for want of a
// network as no session, which would send a page with work in progress to
// sign in although nothing has expired.
const SESSION_REFETCH_INTERVAL_SECONDS = 5 * 60;

type ProvidersProps = {
  children: Readonly<React.ReactNode>;
};

const Providers = ({ children }: Readonly<ProvidersProps>) => {
  return (
    <SessionProvider refetchInterval={SESSION_REFETCH_INTERVAL_SECONDS} refetchOnWindowFocus refetchWhenOffline={false}>
      <I18nextProvider i18n={i18nConfig}>
        <QueryProvider>
          <StoreProvider>
            <StylesCacheProvider>
              <ThemeProvider>
                <LocalizationProvider>
                  {/* Inside the translation and theme providers, because it can render a notice. */}
                  <SessionWatch />
                  <MatomoTracker />
                  {children}
                </LocalizationProvider>
              </ThemeProvider>
            </StylesCacheProvider>
          </StoreProvider>
        </QueryProvider>
        <NotificationProvider />
      </I18nextProvider>
    </SessionProvider>
  );
};

export default Providers;
