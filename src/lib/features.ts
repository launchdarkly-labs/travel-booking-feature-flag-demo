import type { FeatureFlags } from "./types";

// Default flag values used when LaunchDarkly is not initialized
// or as fallbacks for ldClient.variation() calls.
export const defaultFlags: FeatureFlags = {
  enhancedSearch: false,
  showPriceAlerts: false,
  newBookingCard: false,
  showMapView: false,
  darkMode: false,
  instantBook: false,
  showReviewSummary: false,
  newCategoryBar: false,
};

// LaunchDarkly flag keys mapped to camelCase names used in the app.
// These must match the flag keys created in the LaunchDarkly dashboard.
export const LD_FLAG_KEYS: Record<keyof FeatureFlags, string> = {
  enhancedSearch: "enhanced-search",
  showPriceAlerts: "show-price-alerts",
  newBookingCard: "new-booking-card",
  showMapView: "show-map-view",
  darkMode: "dark-mode",
  instantBook: "instant-book",
  showReviewSummary: "show-review-summary",
  newCategoryBar: "new-category-bar",
};
