import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { AppHeader } from "@/components/AppHeader";
import { FarmGrid } from "@/components/FarmGrid";
import { InterceptionModal } from "@/components/InterceptionModal";
import { PlantBadge } from "@/components/PlantBadge";
import { colors, typography } from "@/constants/theme";
import { useFarmStore } from "@/store/farmStore";
import { useStatsStore } from "@/store/statsStore";

export default function FarmScreen() {
  const grid = useFarmStore((s) => s.grid);
  const coins = useFarmStore((s) => s.coins);
  const addPlant = useFarmStore((s) => s.addPlant);
  const removePlant = useFarmStore((s) => s.removePlant);
  const recordPass = useStatsStore((s) => s.recordPass);
  const recordFail = useStatsStore((s) => s.recordFail);

  const [modalVisible, setModalVisible] = useState(false);
  const [lastResult, setLastResult] = useState<"earn" | "lose" | null>(null);

  const plantedCount = grid.filter((t) => t.state === "planted").length;

  const simulateInterception = () => {
    setModalVisible(true);
  };

  const handleComplete = () => {
    const added = addPlant();
    if (added) {
      recordPass();
      setLastResult("earn");
    }
    setModalVisible(false);
  };

  const handleSkip = () => {
    removePlant();
    recordFail();
    setLastResult("lose");
    setModalVisible(false);
  };

  return (
    <View className="flex-1" style={{ backgroundColor: colors.sky }}>
      <AppHeader coins={coins} />
      <ScrollView className="flex-1">
        <View className="flex-row items-center justify-between px-4 pb-2">
          <Text style={{ ...typography.heading, color: colors.moss }}>
            Your Farm
          </Text>
          <Text style={{ ...typography.caption, color: colors.textSecondary }}>
            {plantedCount}/16 plants
          </Text>
        </View>

        {lastResult ? (
          <View className="items-center pb-2">
            <PlantBadge variant={lastResult} />
          </View>
        ) : null}

        <FarmGrid grid={grid} />

        <Pressable
          onPress={simulateInterception}
          className="mx-4 mt-6 items-center rounded-lg py-3"
          style={{ backgroundColor: colors.moss }}
        >
          <Text
            style={{
              ...typography.body,
              fontWeight: "500",
              color: colors.surface,
            }}
          >
            Simulate app interception
          </Text>
        </Pressable>

        <Text
          className="mx-4 mt-2 text-center"
          style={{ ...typography.caption, color: colors.textSecondary }}
        >
          On Android, usage stats detect blocked apps automatically.
        </Text>
      </ScrollView>

      <InterceptionModal
        visible={modalVisible}
        appName="TikTok"
        onComplete={handleComplete}
        onSkip={handleSkip}
      />
    </View>
  );
}
