import { Text, View } from "react-native";
import { colors, typography } from "@/constants/theme";
import { StreakDots } from "@/components/StreakDots";

type SleepCardProps = {
  hours: number;
  minutes: number;
  sleepTime: string;
  wakeTime: string;
  streak: number;
  bonusMessage?: string;
};

export function SleepCard({
  hours,
  minutes,
  sleepTime,
  wakeTime,
  streak,
  bonusMessage,
}: SleepCardProps) {
  const streakFilled = Math.min(streak, 3);

  return (
    <View
      className="mx-4 rounded-xl p-4"
      style={{
        backgroundColor: colors.surface,
        borderWidth: 0.5,
        borderColor: colors.border,
      }}
    >
      <Text style={{ ...typography.caption, color: colors.textSecondary }}>
        Last night
      </Text>
      <Text
        className="mt-1"
        style={{ ...typography.display, color: colors.moss }}
      >
        {hours}h {minutes}m
      </Text>
      <View className="mt-3 flex-row justify-between">
        <View>
          <Text style={{ ...typography.label, color: colors.textSecondary }}>
            Sleep
          </Text>
          <Text style={{ ...typography.body, color: colors.textPrimary }}>
            {sleepTime}
          </Text>
        </View>
        <View className="items-end">
          <Text style={{ ...typography.label, color: colors.textSecondary }}>
            Wake
          </Text>
          <Text style={{ ...typography.body, color: colors.textPrimary }}>
            {wakeTime}
          </Text>
        </View>
      </View>
      <View className="mt-4 flex-row items-center justify-between">
        <Text style={{ ...typography.caption, color: colors.amber }}>
          {streak} day streak
        </Text>
        <StreakDots total={3} filled={streakFilled} />
      </View>
      {bonusMessage ? (
        <Text
          className="mt-3"
          style={{
            ...typography.caption,
            color: colors.amber,
            fontWeight: "500",
          }}
        >
          {bonusMessage}
        </Text>
      ) : null}
    </View>
  );
}
