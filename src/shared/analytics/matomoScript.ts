// The inline Matomo tracker bootstrap (thoth-app#336). A plain module with no Next.js or configuration import, so the
// tests can check its text.

/**
 * A JavaScript string literal for a value placed in the inline script below. `JSON.stringify` quotes and escapes it,
 * and every `<` becomes its JSON Unicode escape, so no value can close the script element.
 */
const scriptLiteral = (value: string) =>
  JSON.stringify(value).replace(/</g, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`);

/**
 * The tracker script for a Matomo host (and optional path) and a site ID, or `null` when either is empty, so an
 * environment without a Matomo site renders no tracker.
 *
 * Cookieless: `disableCookies` is queued first, so Matomo stores nothing on the device. The script sends no page view:
 * the app is a single-page application, so `MatomoTracker` sends one on the first render and on every route change.
 */
export const matomoScript = (url: string, siteId: string): string | null => {
  if (url === '' || siteId === '') {
    return null;
  }

  return `var _paq = window._paq = window._paq || [];
_paq.push(['disableCookies']);
_paq.push(['enableLinkTracking']);
_paq.push(['enableHeartBeatTimer']);
(function() {
var u=${scriptLiteral(`//${url}/`)};
_paq.push(['setTrackerUrl', u+'matomo.php']);
_paq.push(['setSiteId', ${scriptLiteral(siteId)}]);
var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
})();`;
};
