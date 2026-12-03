// Public thoth.pub destinations the app links to (APP-PKG-MENU-01, thoth-app#346).
//
// `src/widgets/Metrics/Metrics.tsx` has its own copies of the pricing link and
// the contact address (thoth-app#342). That file is outside this task's write
// budget, so pointing it at these is a separate change.
export const THOTH_WEBSITE_URL = 'https://thoth.pub';
export const THOTH_PRICING_URL = `${THOTH_WEBSITE_URL}/pricing`;
export const THOTH_BESPOKE_SERVICES_URL = `${THOTH_WEBSITE_URL}/services/bespoke`;
export const THOTH_CONTACT_EMAIL = 'info@thoth.pub';
