"use client";

import { useFlags } from "launchdarkly-react-client-sdk";
import { defaultFlags, LD_FLAG_KEYS } from "@/lib/features";
import type { FeatureFlags } from "@/lib/types";

export function useFeatureFlag(flag: keyof FeatureFlags): boolean {
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const flags = useFlags();
    const ldKey = LD_FLAG_KEYS[flag];
    return flags[ldKey] ?? defaultFlags[flag];
  } catch {
    // Falls back to default when LDProvider is not available
    return defaultFlags[flag];
  }
}
