import { usePathname, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { colors, typography } from "@/constants/theme";

const TABS = [
  { href: "/", label: "Farm", icon: "🌱" },
  { href: "/blocklist", label: "Block", icon: "🛡️" },
  { href: "/sleep", label: "Sleep", icon: "🌙" },
  { href: "/stats", label: "Stats", icon: "📊" },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "/index";
    return pathname.includes(href.replace("/", ""));
  };

  return (
    <View
      className="flex-row border-t px-2 pb-2 pt-2"
      style={{ backgroundColor: colors.surface, borderTopColor: colors.border }}
    >
      {TABS.map((tab) => {
        const active = isActive(tab.href);
        return (
          <Pressable
            key={tab.href}
            onPress={() => router.push(tab.href as "/")}
            className="flex-1 items-center py-2"
          >
            <Text style={{ fontSize: 20 }}>{tab.icon}</Text>
            <Text
              style={{
                ...typography.label,
                color: active ? colors.moss : colors.textSecondary,
                fontWeight: active ? "500" : "400",
                marginTop: 2,
              }}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
