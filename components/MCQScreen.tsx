import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { colors, typography } from "@/constants/theme";
import type { Book } from "@/mock/books";

type MCQScreenProps = {
  book: Book;
  onPass: () => void;
  onFail: () => void;
};

export function MCQScreen({ book, onPass, onFail }: MCQScreenProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (selected === book.correctIndex) {
      setTimeout(onPass, 600);
    } else {
      setTimeout(onFail, 600);
    }
  };

  return (
    <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingBottom: 32 }}>
      <Text style={{ ...typography.heading, color: colors.moss }}>
        {book.title}
      </Text>
      <Text
        className="mt-3"
        style={{ ...typography.body, color: colors.textSecondary }}
      >
        {book.summary}
      </Text>

      <Text
        className="mt-6"
        style={{ ...typography.heading, color: colors.textPrimary }}
      >
        {book.question}
      </Text>

      <View className="mt-4 gap-2">
        {book.options.map((option, index) => {
          const isSelected = selected === index;
          const isCorrect = submitted && index === book.correctIndex;
          const isWrong = submitted && isSelected && index !== book.correctIndex;

          let borderColor: string = colors.border;
          let bg: string = colors.surface;
          if (isSelected && !submitted) {
            borderColor = colors.moss;
            bg = colors.sky;
          }
          if (isCorrect) {
            borderColor = colors.moss;
            bg = colors.sky;
          }
          if (isWrong) {
            borderColor = colors.danger;
            bg = "#F5D5C8";
          }

          return (
            <Pressable
              key={index}
              onPress={() => !submitted && setSelected(index)}
              className="rounded-lg p-3"
              style={{
                backgroundColor: bg,
                borderWidth: 0.5,
                borderColor,
              }}
            >
              <Text style={{ ...typography.body, color: colors.textPrimary }}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        onPress={handleSubmit}
        disabled={selected === null || submitted}
        className="mt-6 items-center rounded-lg py-3"
        style={{
          backgroundColor:
            selected === null || submitted ? colors.border : colors.moss,
        }}
      >
        <Text
          style={{
            ...typography.body,
            fontWeight: "500",
            color: colors.surface,
          }}
        >
          Submit answer
        </Text>
      </Pressable>
    </ScrollView>
  );
}
