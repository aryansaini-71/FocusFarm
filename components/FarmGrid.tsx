import { View } from "react-native";
import { FarmTile } from "@/store/farmStore";
import { PlantTile } from "./PlantTile";

type FarmGridProps = {
  grid: FarmTile[];
  onTilePress?: (index: number) => void;
};

export function FarmGrid({ grid, onTilePress }: FarmGridProps) {
  const rows = [0, 1, 2, 3];

  return (
    <View className="px-3">
      {rows.map((row) => (
        <View key={row} className="flex-row">
          {rows.map((col) => {
            const index = row * 4 + col;
            const tile = grid[index];
            return (
              <PlantTile
                key={index}
                state={tile.state}
                plantType={tile.plantType}
                onPress={() => onTilePress?.(index)}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}
