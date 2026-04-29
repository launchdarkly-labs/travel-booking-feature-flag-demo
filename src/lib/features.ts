import type { FeatureFlags } from "./types";

// Feature flag defaults — swap this module with LaunchDarkly SDK later.
// All flags default to false (off). When integrating LaunchDarkly:
// 1. Install @launchdarkly/node-server-sdk and @launchdarkly/react-client-sdk
// 2. Replace defaultFlags with ldClient.variation() calls
// 3. Wrap app in <LDProvider> in layout.tsx
const defaultFlags: FeatureFlags = {
  enhancedSearch: false,
  showPriceAlerts: false,
  newBookingCard: false,
  showMapView: false,
  darkMode: false,
  instantBook: false,
  showReviewSummary: false,
  newCategoryBar: false,
};

export function getFeatureFlag(flag: keyof FeatureFlags): boolean {
  return defaultFlags[flag];
}
