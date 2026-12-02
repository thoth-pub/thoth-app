// The inline Matomo loader (thoth-app#336). A plain module with no Next.js or configuration import, so the tests can
// check its text.

/**
 * A JavaScript string literal for a value placed in the inline script below. `JSON.stringify` quotes and escapes it,
 * and every `<` becomes its JSON Unicode escape, so no value can close the script element.
 */
const scriptLiteral = (value: string) =>
  JSON.stringify(value).replace(/</g, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`);

/**
 * The script that loads `matomo.js` from a Matomo host (and optional path), or `null` when the host is empty, so an
 * environment without a Matomo site renders no tracker.
 *
 * It queues nothing itself: the tracker's configuration (cookieless, tracker URL, site ID) is queued by `matomo.ts`
 * before any other command, so the order never depends on when this script runs. No link tracking is enabled, because
 * it would send the full destination URL of every external or download link.
 */
export const matomoScript = (url: string): string | null => {
  if (url === '') {
    return null;
  }

  return `var _paq = window._paq = window._paq || [];
(function() {
var u=${scriptLiteral(`//${url}/`)};
var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
})();`;
};
