import { Slot } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNav } from "@/components/BottomNav";
import { colors } from "@/constants/theme";

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1"
      style={{ backgroundColor: colors.sky, paddingTop: insets.top }}
    >
      <View className="flex-1">
        <Slot />
      </View>
      <BottomNav />
    </View>
  );
}
