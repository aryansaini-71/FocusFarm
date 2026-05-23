import { Pressable, View } from "react-native";
import { colors } from "@/constants/theme";
import { PlantIcon, PlantType } from "@/constants/plants";

export type PlantTileState = "soil" | "planted" | "dead";

type PlantTileProps = {
  state: PlantTileState;
  plantType?: PlantType | null;
  onPress?: () => void;
};

export function PlantTile({ state, plantType, onPress }: PlantTileProps) {
  const bg =
    state === "soil"
      ? colors.bark
      : state === "dead"
        ? colors.soil
        : colors.sky;

  return (
    <Pressable
      onPress={onPress}
      className="aspect-square items-center justify-center rounded-lg"
      style={{
        backgroundColor: bg,
        borderWidth: 0.5,
        borderColor: colors.border,
        flex: 1,
        margin: 3,
      }}
    >
      {state === "planted" && plantType ? (
        <PlantIcon type={plantType} size={32} />
      ) : state === "dead" ? (
        <View
          className="h-3 w-3 rounded-full"
          style={{ backgroundColor: "#5C4030" }}
        />
      ) : null}
    </Pressable>
  );
}
