// dsh-session-click-delay host half (dsh-session-click-delay.js), VENDORED by tools/vendor.mjs - DO NOT EDIT.
//
// Source: ../dsh-better-sidebar-left-src/components/dsh-session-click-delay/index.js  (v0.0.1, sha256 308243c3cd04e512)
// Regenerate with npm run vendor; test/sync.test.js fails when this is stale.
//
// src/shell.js mounts the copy named after the component, which is why this
// package installs with no runtime dependency on the component package.
// dsh-session-click-delay — host half.
//
// Nothing to serve. The gate is entirely a browser concern: it holds the first click
// on a sidebar session row so the product's own double-click rename can open, and
// every decision it makes is about DOM events.
//
// There is deliberately no HTTP route here. The rename dialog this plugin makes
// room for belongs to DSH; serving a rename endpoint would be the other plugin's
// job (dsh-session-inline-rename), and having two would mean two truths about the
// same title.
export const name = 'dsh-session-click-delay'

export function apply() {
  // The row exists so the profile roster can enable and disable the client half.
}
