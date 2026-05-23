/**
 * Android usage-stats interception (native module placeholder).
 *
 * Production flow:
 * 1. Request PACKAGE_USAGE_STATS permission
 * 2. Poll UsageStatsManager for foreground app changes
 * 3. If foreground app is in blocklistStore → show InterceptionModal
 * 4. After exercise/skip → allow app (no hard block)
 *
 * Wire this from a headless task or native module; the UI layer is ready
 * via InterceptionModal + farmStore.addPlant/removePlant.
 */

import { useBlocklistStore } from "@/store/blocklistStore";

export function shouldIntercept(appPackageOrName: string): boolean {
  return useBlocklistStore.getState().isBlocked(appPackageOrName);
}

export const KNOWN_APP_PACKAGES: Record<string, string> = {
  TikTok: "com.zhiliaoapp.musically",
  Instagram: "com.instagram.android",
  YouTube: "com.google.android.youtube",
  Snapchat: "com.snapchat.android",
  Twitter: "com.twitter.android",
};
