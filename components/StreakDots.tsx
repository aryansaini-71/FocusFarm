import { View } from "react-native";
import { colors } from "@/constants/theme";

type StreakDotsProps = {
  total: number;
  filled: number;
};

export function StreakDots({ total, filled }: StreakDotsProps) {
  return (
    <View className="flex-row gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          className="h-2.5 w-2.5 rounded-full"
          style={{
            backgroundColor: i < filled ? colors.amber : colors.border,
          }}
        />
      ))}
    </View>
  );
}
