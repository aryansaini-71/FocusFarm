import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { colors, modalShadow, typography } from "@/constants/theme";
import { getRandomBook } from "@/mock/books";
import { BreatheScreen } from "./BreatheScreen";
import { MCQScreen } from "./MCQScreen";

type InterceptionModalProps = {
  visible: boolean;
  appName: string;
  onComplete: () => void;
  onSkip: () => void;
};

type ExerciseMode = "choose" | "breathe" | "mcq";

export function InterceptionModal({
  visible,
  appName,
  onComplete,
  onSkip,
}: InterceptionModalProps) {
  const [mode, setMode] = useState<ExerciseMode>("choose");
  const [book] = useState(() => getRandomBook());

  const handleClose = () => {
    setMode("choose");
    onSkip();
  };

  const handleComplete = () => {
    setMode("choose");
    onComplete();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen">
      <View className="flex-1" style={{ backgroundColor: colors.sky }}>
        {mode === "choose" ? (
          <View className="flex-1 justify-center px-6">
            <View
              className="rounded-xl p-6"
              style={{
                backgroundColor: colors.surface,
                borderWidth: 0.5,
                borderColor: colors.border,
                ...modalShadow,
              }}
            >
              <Text style={{ ...typography.caption, color: colors.danger }}>
                App intercepted
              </Text>
              <Text
                className="mt-2"
                style={{ ...typography.display, color: colors.moss }}
              >
                Opening {appName}?
              </Text>
              <Text
                className="mt-2"
                style={{ ...typography.body, color: colors.textSecondary }}
              >
                Complete a mindfulness exercise to earn a plant — or skip and
                lose one.
              </Text>

              <Pressable
                onPress={() => setMode("breathe")}
                className="mt-6 items-center rounded-lg py-3"
                style={{ backgroundColor: colors.moss }}
              >
                <Text
                  style={{
                    ...typography.body,
                    fontWeight: "500",
                    color: colors.surface,
                  }}
                >
                  🌬️ Breathe exercise
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setMode("mcq")}
                className="mt-3 items-center rounded-lg py-3"
                style={{
                  backgroundColor: colors.surface,
                  borderWidth: 0.5,
                  borderColor: colors.moss,
                }}
              >
                <Text
                  style={{
                    ...typography.body,
                    fontWeight: "500",
                    color: colors.moss,
                  }}
                >
                  📖 Book quiz
                </Text>
              </Pressable>

              <Pressable onPress={handleClose} className="mt-4 items-center py-2">
                <Text style={{ ...typography.body, color: colors.danger }}>
                  Skip — lose a plant
                </Text>
              </Pressable>
            </View>
          </View>
        ) : null}

        {mode === "breathe" ? (
          <BreatheScreen onComplete={handleComplete} onCancel={handleClose} />
        ) : null}

        {mode === "mcq" ? (
          <View className="flex-1 pt-12">
            <MCQScreen
              book={book}
              onPass={handleComplete}
              onFail={handleClose}
            />
          </View>
        ) : null}
      </View>
    </Modal>
  );
}
