import "../global.css";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useBlocklistStore } from "@/store/blocklistStore";
import { useFarmStore } from "@/store/farmStore";
import { useSleepStore } from "@/store/sleepStore";
import { useStatsStore } from "@/store/statsStore";

export default function RootLayout() {
  const hydrateFarm = useFarmStore((s) => s.hydrate);
  const hydrateBlocklist = useBlocklistStore((s) => s.hydrate);
  const hydrateSleep = useSleepStore((s) => s.hydrate);
  const hydrateStats = useStatsStore((s) => s.hydrate);

  useEffect(() => {
    void Promise.all([
      hydrateFarm(),
      hydrateBlocklist(),
      hydrateSleep(),
      hydrateStats(),
    ]);
  }, [hydrateFarm, hydrateBlocklist, hydrateSleep, hydrateStats]);

  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#EAF3DE" },
        }}
      />
    </SafeAreaProvider>
  );
}
