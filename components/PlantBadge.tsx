import { Text, View } from "react-native";
import { colors, typography } from "@/constants/theme";

type PlantBadgeProps = {
  variant: "earn" | "lose" | "sleep";
  label?: string;
};

const VARIANTS = {
  earn: { bg: colors.sprout, text: colors.moss, default: "+1 Plant" },
  lose: { bg: "#F5D5C8", text: colors.danger, default: "-1 Plant" },
  sleep: { bg: "#F5E6C8", text: colors.amber, default: "Sleep Bonus" },
};

export function PlantBadge({ variant, label }: PlantBadgeProps) {
  const v = VARIANTS[variant];
  return (
    <View
      className="rounded-full px-3 py-1"
      style={{ backgroundColor: v.bg }}
    >
      <Text style={{ ...typography.caption, fontWeight: "500", color: v.text }}>
        {label ?? v.default}
      </Text>
    </View>
  );
}
