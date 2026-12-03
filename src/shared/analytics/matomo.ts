import { normalizePath } from './normalizePath';

// Matomo tracking for the admin app (thoth-app#336). Every function here is a no-op on the server and when Matomo is
// not configured, so call sites never check. Nothing a user typed and no record name or title is ever sent: only
// operation names, entity types, counts, error classes and normalised routes.

type MatomoCommand = unknown[];

declare global {
  interface Window {
    _paq?: MatomoCommand[];
  }
}

/** The visit-scope "Publisher" custom dimension created on the Matomo site. */
export const PUBLISHER_DIMENSION_ID = 1;
/** The visit-scope "Role" custom dimension (superuser, publisher_admin, editor). */
export const ROLE_DIMENSION_ID = 2;
/** The visit-scope "Release" custom dimension: the short commit SHA the app was built from. */
export const RELEASE_DIMENSION_ID = 3;

const HOST = /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?(:\d{1,5})?(\/[A-Za-z0-9._~/-]*)?$/i;

/**
 * The Matomo host as the tracker script needs it: no scheme and no trailing slash. A value that is not a plain host
 * (and optional path) reads as "not configured", so a mistyped variable renders no tracker instead of a broken one.
 */
export const parseMatomoUrl = (value: string | undefined): string => {
  const host = (value ?? '')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '');

  return HOST.test(host) ? host : '';
};

export const parseSiteId = (value: string | undefined): string => {
  const siteId = (value ?? '').trim();

  return /^\d+$/.test(siteId) ? siteId : '';
};

export const matomoConfig = {
  url: parseMatomoUrl(process.env.NEXT_PUBLIC_MATOMO_URL),
  siteId: parseSiteId(process.env.NEXT_PUBLIC_MATOMO_SITE_ID),
};

export const isMatomoEnabled = () => matomoConfig.url !== '' && matomoConfig.siteId !== '';

let configured = false;

const push = (...command: MatomoCommand) => {
  if (typeof window === 'undefined' || !isMatomoEnabled()) return;

  try {
    window._paq = window._paq ?? [];

    // The configuration goes first, once, so it precedes every other command whatever the order the script loads in.
    // Cookieless: nothing is stored on the device.
    if (!configured) {
      configured = true;
      window._paq.push(
        ['disableCookies'],
        ['enableHeartBeatTimer'],
        ['setTrackerUrl', `//${matomoConfig.url}/matomo.php`],
        ['setSiteId', matomoConfig.siteId],
      );
    }

    window._paq.push(command);
  } catch {
    // Analytics never breaks the app.
  }
};

/** Sends one event. `name` and `value` are left out of the request when they are not given. */
export const trackEvent = (category: string, action: string, name?: string, value?: number) => {
  const command: MatomoCommand = ['trackEvent', category, action];

  // Matomo reads an empty name as "not set", so a value can be sent without one.
  if (name !== undefined || value !== undefined) command.push(name ?? '');
  if (value !== undefined) command.push(value);

  push(...command);
};

let previousUrl = '';

/** Sends a page view for a route change, with record ids and the query string removed from the URL. */
export const trackPageView = (pathname: string, title: string) => {
  if (typeof window === 'undefined') return;

  const url = `${window.location.origin}${normalizePath(pathname)}`;

  if (previousUrl !== '') push('setReferrerUrl', previousUrl);
  push('setCustomUrl', url);
  push('setDocumentTitle', title);
  push('trackPageView');

  previousUrl = url;
};

/** Identifies the signed-in user. The Thoth user id is used as it is: Matomo is self-hosted. */
export const setUserId = (userId: string) => {
  if (userId === '') return;

  push('setUserId', userId);
};

export const resetUserId = () => {
  push('resetUserId');
};

const setDimension = (id: number, value: string | null | undefined) => {
  if (value) {
    push('setCustomDimension', id, value);
  } else {
    push('deleteCustomDimension', id);
  }
};

export const setPublisher = (publisherName: string | null | undefined) =>
  setDimension(PUBLISHER_DIMENSION_ID, publisherName);

export const setRole = (role: string | null | undefined) => setDimension(ROLE_DIMENSION_ID, role);

/** The release the running app was built from, or an empty string when the build did not record one. */
export const appRelease = /^[0-9a-f]{7,40}$/i.test(process.env.NEXT_PUBLIC_APP_RELEASE ?? '')
  ? (process.env.NEXT_PUBLIC_APP_RELEASE as string)
  : '';

export const setRelease = () => setDimension(RELEASE_DIMENSION_ID, appRelease);

/** Test hook: forgets the previous URL kept for the referrer. */
export const resetAnalyticsStateForTests = () => {
  previousUrl = '';
  configured = false;
};
