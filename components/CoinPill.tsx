import { Text, View } from "react-native";
import { colors, typography } from "@/constants/theme";

type CoinPillProps = {
  count: number;
};

export function CoinPill({ count }: CoinPillProps) {
  return (
    <View
      className="flex-row items-center rounded-full px-3 py-1.5"
      style={{ backgroundColor: colors.sky }}
    >
      <Text style={{ fontSize: 14 }}>🪙</Text>
      <Text
        className="ml-1"
        style={{
          ...typography.body,
          fontWeight: "500",
          color: colors.coinText,
        }}
      >
        {count}
      </Text>
    </View>
  );
}
