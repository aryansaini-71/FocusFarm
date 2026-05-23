import { Text, View } from "react-native";
import { colors, typography } from "@/constants/theme";
import { CoinPill } from "./CoinPill";

type AppHeaderProps = {
  coins: number;
};

export function AppHeader({ coins }: AppHeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-4 py-3">
      <Text style={{ ...typography.heading, color: colors.moss }}>
        🌿 Focus Farm
      </Text>
      <CoinPill count={coins} />
    </View>
  );
}
