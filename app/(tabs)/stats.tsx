import { View, Text, ScrollView } from "react-native";
import { AppHeader } from "@/components/AppHeader";
import { colors, typography } from "@/constants/theme";
import { useFarmStore } from "@/store/farmStore";
import { useStatsStore } from "@/store/statsStore";

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <View
      className="flex-1 rounded-xl p-4"
      style={{
        backgroundColor: colors.surface,
        borderWidth: 0.5,
        borderColor: colors.border,
      }}
    >
      <Text style={{ ...typography.caption, color: colors.textSecondary }}>
        {label}
      </Text>
      <Text
        className="mt-1"
        style={{
          ...typography.display,
          color: accent ?? colors.moss,
        }}
      >
        {value}
      </Text>
    </View>
  );
}

export default function StatsScreen() {
  const coins = useFarmStore((s) => s.coins);
  const plantsEarnedThisWeek = useStatsStore((s) => s.plantsEarnedThisWeek);
  const getResistanceRate = useStatsStore((s) => s.getResistanceRate);
  const interceptionsTotal = useStatsStore((s) => s.interceptionsTotal);
  const interceptionsPassed = useStatsStore((s) => s.interceptionsPassed);

  const resistanceRate = getResistanceRate();

  return (
    <View className="flex-1" style={{ backgroundColor: colors.sky }}>
      <AppHeader coins={coins} />
      <ScrollView className="flex-1 px-4">
        <Text className="pb-4" style={{ ...typography.heading, color: colors.moss }}>
          Your Stats
        </Text>

        <View className="flex-row gap-3">
          <StatCard
            label="Plants this week"
            value={String(plantsEarnedThisWeek)}
            accent={colors.leaf}
          />
          <StatCard
            label="Resistance rate"
            value={`${resistanceRate}%`}
            accent={colors.amber}
          />
        </View>

        <View
          className="mt-4 rounded-xl p-4"
          style={{
            backgroundColor: colors.surface,
            borderWidth: 0.5,
            borderColor: colors.border,
          }}
        >
          <Text style={{ ...typography.heading, color: colors.moss }}>
            Interceptions
          </Text>
          <View className="mt-3 flex-row justify-between">
            <View>
              <Text style={{ ...typography.label, color: colors.textSecondary }}>
                Total
              </Text>
              <Text style={{ ...typography.heading, color: colors.textPrimary }}>
                {interceptionsTotal}
              </Text>
            </View>
            <View className="items-center">
              <Text style={{ ...typography.label, color: colors.textSecondary }}>
                Passed
              </Text>
              <Text style={{ ...typography.heading, color: colors.leaf }}>
                {interceptionsPassed}
              </Text>
            </View>
            <View className="items-end">
              <Text style={{ ...typography.label, color: colors.textSecondary }}>
                Skipped
              </Text>
              <Text style={{ ...typography.heading, color: colors.danger }}>
                {interceptionsTotal - interceptionsPassed}
              </Text>
            </View>
          </View>
        </View>

        <Text
          className="mt-6"
          style={{ ...typography.body, color: colors.textSecondary }}
        >
          Resistance rate is the percentage of interceptions where you completed
          an exercise instead of skipping. Keep growing your farm!
        </Text>
      </ScrollView>
    </View>
  );
}
