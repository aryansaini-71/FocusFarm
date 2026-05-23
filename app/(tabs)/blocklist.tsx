import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { AppHeader } from "@/components/AppHeader";
import { BlocklistRow } from "@/components/BlocklistRow";
import { colors, typography } from "@/constants/theme";
import { useBlocklistStore } from "@/store/blocklistStore";
import { useFarmStore } from "@/store/farmStore";

export default function BlocklistScreen() {
  const coins = useFarmStore((s) => s.coins);
  const blockedApps = useBlocklistStore((s) => s.blockedApps);
  const enabledApps = useBlocklistStore((s) => s.enabledApps);
  const toggleBlock = useBlocklistStore((s) => s.toggleBlock);
  const addCustomApp = useBlocklistStore((s) => s.addCustomApp);

  const [customName, setCustomName] = useState("");

  const handleAdd = () => {
    if (!customName.trim()) return;
    addCustomApp(customName.trim());
    setCustomName("");
    Alert.alert("Added", `${customName.trim()} added to blocklist.`);
  };

  return (
    <View className="flex-1" style={{ backgroundColor: colors.sky }}>
      <AppHeader coins={coins} />
      <Text className="px-4 pb-2" style={{ ...typography.heading, color: colors.moss }}>
        Blocked Apps
      </Text>
      <Text
        className="px-4 pb-4"
        style={{ ...typography.caption, color: colors.textSecondary }}
      >
        Toggle apps to intercept when opened. Requires usage access on Android.
      </Text>

      <ScrollView className="flex-1">
        <View
          style={{
            backgroundColor: colors.surface,
            borderTopWidth: 0.5,
            borderBottomWidth: 0.5,
            borderColor: colors.border,
          }}
        >
          {blockedApps.map((app) => (
            <BlocklistRow
              key={app}
              appName={app}
              enabled={enabledApps[app] !== false}
              onToggle={() => toggleBlock(app)}
            />
          ))}
        </View>

        <View className="mx-4 mt-6">
          <Text style={{ ...typography.body, color: colors.textPrimary }}>
            Add custom app
          </Text>
          <View className="mt-2 flex-row gap-2">
            <TextInput
              value={customName}
              onChangeText={setCustomName}
              placeholder="App name"
              placeholderTextColor={colors.textSecondary}
              className="flex-1 rounded-lg px-3 py-2"
              style={{
                backgroundColor: colors.surface,
                borderWidth: 0.5,
                borderColor: colors.border,
                ...typography.body,
                color: colors.textPrimary,
              }}
            />
            <Pressable
              onPress={handleAdd}
              className="justify-center rounded-lg px-4"
              style={{ backgroundColor: colors.moss }}
            >
              <Text
                style={{
                  ...typography.body,
                  fontWeight: "500",
                  color: colors.surface,
                }}
              >
                Add
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
