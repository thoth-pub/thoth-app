// Switches for features that are in the code but can be turned off as a whole.
//
// A switch is a constant in the code, not an environment variable: no hosting
// setting takes part, so every build of a commit behaves the same, and turning
// a feature on or off is a reviewed change to this file.
//
// Each switch is typed as `boolean`, not as its literal value, so that the code
// on both sides of it stays type-checked and linted.

// APP-METRICS-HOLD-01 (thoth-app#350): the Metrics destination of the publisher
// menu and the Metrics page behind it (thoth-app#342). While this is off, the
// menu has no Metrics item and `/metrics` leads to the dashboard. The issue
// says why it is off and what turning it on waits for.
export const IS_METRICS_PAGE_ENABLED: boolean = false;
