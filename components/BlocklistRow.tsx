import { Switch, Text, View } from "react-native";
import { colors, typography } from "@/constants/theme";

type BlocklistRowProps = {
  appName: string;
  enabled: boolean;
  onToggle: () => void;
};

export function BlocklistRow({ appName, enabled, onToggle }: BlocklistRowProps) {
  return (
    <View
      className="flex-row items-center justify-between px-4 py-3"
      style={{
        backgroundColor: colors.surface,
        borderBottomWidth: 0.5,
        borderBottomColor: colors.border,
      }}
    >
      <Text style={{ ...typography.body, color: colors.textPrimary }}>
        {appName}
      </Text>
      <Switch
        value={enabled}
        onValueChange={onToggle}
        trackColor={{ false: colors.border, true: colors.sprout }}
        thumbColor={enabled ? colors.moss : colors.surface}
      />
    </View>
  );
}
