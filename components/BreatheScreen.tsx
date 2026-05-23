import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { colors, typography } from "@/constants/theme";

const CYCLES = 4;
const INHALE_MS = 4000;
const EXHALE_MS = 4000;

type BreatheScreenProps = {
  onComplete: () => void;
  onCancel?: () => void;
};

export function BreatheScreen({ onComplete, onCancel }: BreatheScreenProps) {
  const [cycle, setCycle] = useState(1);
  const [phase, setPhase] = useState<"inhale" | "exhale">("inhale");
  const scale = useSharedValue(0.6);

  useEffect(() => {
    const runBreath = () => {
      setPhase("inhale");
      scale.value = withTiming(1, { duration: INHALE_MS, easing: Easing.inOut(Easing.ease) });

      const inhaleTimer = setTimeout(() => {
        setPhase("exhale");
        scale.value = withTiming(0.6, { duration: EXHALE_MS, easing: Easing.inOut(Easing.ease) });
      }, INHALE_MS);

      const cycleTimer = setTimeout(() => {
        setCycle((c) => {
          if (c >= CYCLES) {
            onComplete();
            return c;
          }
          return c + 1;
        });
      }, INHALE_MS + EXHALE_MS);

      return () => {
        clearTimeout(inhaleTimer);
        clearTimeout(cycleTimer);
      };
    };

    if (cycle <= CYCLES) {
      return runBreath();
    }
  }, [cycle, onComplete, scale]);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View className="flex-1 items-center justify-center px-6">
      <Text style={{ ...typography.heading, color: colors.moss }}>
        Breathe
      </Text>
      <Text
        className="mt-2"
        style={{ ...typography.caption, color: colors.textSecondary }}
      >
        Cycle {Math.min(cycle, CYCLES)} of {CYCLES}
      </Text>

      <Animated.View
        style={[
          circleStyle,
          {
            width: 160,
            height: 160,
            borderRadius: 80,
            backgroundColor: colors.sprout,
            marginTop: 48,
            marginBottom: 48,
            borderWidth: 2,
            borderColor: colors.leaf,
          },
        ]}
      />

      <Text style={{ ...typography.display, color: colors.leaf }}>
        {phase === "inhale" ? "Breathe in…" : "Breathe out…"}
      </Text>

      {onCancel ? (
        <Pressable onPress={onCancel} className="mt-12">
          <Text style={{ ...typography.body, color: colors.danger }}>Cancel</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
