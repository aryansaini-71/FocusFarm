import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { AppHeader } from "@/components/AppHeader";
import { SleepCard } from "@/components/sleep/SleepCard";
import { colors, typography } from "@/constants/theme";
import { useFarmStore } from "@/store/farmStore";
import { useSleepStore } from "@/store/sleepStore";

function formatTime(iso: string | null) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function SleepScreen() {
  const coins = useFarmStore((s) => s.coins);
  const lastScreenOff = useSleepStore((s) => s.lastScreenOff);
  const lastScreenOn = useSleepStore((s) => s.lastScreenOn);
  const sleepStreak = useSleepStore((s) => s.sleepStreak);
  const sleepHistory = useSleepStore((s) => s.sleepHistory);
  const logScreenOff = useSleepStore((s) => s.logScreenOff);
  const logScreenOn = useSleepStore((s) => s.logScreenOn);
  const checkStreakReward = useSleepStore((s) => s.checkStreakReward);

  const [bonusMessage, setBonusMessage] = useState<string | undefined>();

  const lastNight = useMemo(() => {
    if (!lastScreenOff || !lastScreenOn) return null;
    const off = new Date(lastScreenOff);
    const on = new Date(lastScreenOn);
    const durationMinutes = Math.max(
      0,
      Math.round((on.getTime() - off.getTime()) / 60000)
    );
    return {
      hours: Math.floor(durationMinutes / 60),
      minutes: durationMinutes % 60,
      sleepTime: formatTime(lastScreenOff),
      wakeTime: formatTime(lastScreenOn),
    };
  }, [lastScreenOff, lastScreenOn]);

  useEffect(() => {
    if (checkStreakReward()) {
      setBonusMessage("🌙 3-day streak! Bonus plant earned.");
    }
  }, [sleepStreak, checkStreakReward]);

  const demoSleep = () => {
    const now = new Date();
    const off = new Date(now);
    off.setHours(23, 0, 0, 0);
    const on = new Date(now);
    on.setHours(7, 30, 0, 0);
    logScreenOff(off);
    logScreenOn(on);
  };

  const recentHistory = sleepHistory
    .slice()
    .reverse()
    .slice(0, 7);

  return (
    <View className="flex-1" style={{ backgroundColor: colors.sky }}>
      <AppHeader coins={coins} />
      <ScrollView className="flex-1">
        <Text
          className="px-4 pb-4"
          style={{ ...typography.heading, color: colors.moss }}
        >
          Sleep Tracker
        </Text>

        {lastNight ? (
          <SleepCard
            hours={lastNight.hours}
            minutes={lastNight.minutes}
            sleepTime={lastNight.sleepTime}
            wakeTime={lastNight.wakeTime}
            streak={sleepStreak}
            bonusMessage={bonusMessage}
          />
        ) : (
          <View
            className="mx-4 rounded-xl p-4"
            style={{
              backgroundColor: colors.surface,
              borderWidth: 0.5,
              borderColor: colors.border,
            }}
          >
            <Text style={{ ...typography.body, color: colors.textSecondary }}>
              No sleep logged yet. Log screen-off and screen-on times to track
              your rest.
            </Text>
          </View>
        )}

        <Pressable
          onPress={demoSleep}
          className="mx-4 mt-6 items-center rounded-lg py-3"
          style={{ backgroundColor: colors.amber }}
        >
          <Text
            style={{
              ...typography.body,
              fontWeight: "500",
              color: colors.surface,
            }}
          >
            Log demo sleep (7.5h)
          </Text>
        </Pressable>

        {recentHistory.length > 0 ? (
          <View className="mx-4 mt-6">
            <Text style={{ ...typography.heading, color: colors.moss }}>
              Last 7 days
            </Text>
            {recentHistory.map((entry) => (
              <View
                key={entry.date}
                className="mt-2 rounded-lg px-3 py-2"
                style={{
                  backgroundColor: colors.surface,
                  borderWidth: 0.5,
                  borderColor: colors.border,
                }}
              >
                <View className="flex-row justify-between">
                  <Text
                    style={{ ...typography.caption, color: colors.textPrimary }}
                  >
                    {entry.date}
                  </Text>
                  <Text style={{ ...typography.caption, color: colors.amber }}>
                    {Math.floor(entry.durationMinutes / 60)}h{" "}
                    {entry.durationMinutes % 60}m
                  </Text>
                </View>
                <Text
                  className="mt-1"
                  style={{ ...typography.caption, color: colors.textSecondary }}
                >
                  {entry.sleepTime} → {entry.wakeTime}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}
