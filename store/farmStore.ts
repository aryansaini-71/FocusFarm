import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { PlantType, randomPlantType } from "@/constants/plants";

export type TileState = "soil" | "planted" | "dead";

export type FarmTile = {
  state: TileState;
  plantType: PlantType | null;
};

const GRID_SIZE = 16;
const STORAGE_KEY = "@focusfarm/farm";

function createEmptyGrid(): FarmTile[] {
  return Array.from({ length: GRID_SIZE }, () => ({
    state: "soil",
    plantType: null,
  }));
}

type FarmState = {
  grid: FarmTile[];
  coins: number;
  themeId: string;
  hydrated: boolean;
  addPlant: () => boolean;
  removePlant: () => boolean;
  addCoins: (amount: number) => void;
  unlockTheme: (id: string) => void;
  hydrate: () => Promise<void>;
};

async function persist(state: Pick<FarmState, "grid" | "coins" | "themeId">) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      grid: state.grid,
      coins: state.coins,
      themeId: state.themeId,
    })
  );
}

export const useFarmStore = create<FarmState>((set, get) => ({
  grid: createEmptyGrid(),
  coins: 0,
  themeId: "default",
  hydrated: false,

  addPlant: () => {
    const { grid } = get();
    const index = grid.findIndex((t) => t.state === "soil");
    if (index === -1) return false;

    const plantType = randomPlantType();
    const newGrid = grid.map((tile, i) =>
      i === index ? { state: "planted" as const, plantType } : tile
    );

    const coins = get().coins + 1;
    set({ grid: newGrid, coins });
    void persist({ grid: newGrid, coins, themeId: get().themeId });
    return true;
  },

  removePlant: () => {
    const { grid } = get();
    let index = -1;
    for (let i = grid.length - 1; i >= 0; i--) {
      if (grid[i].state === "planted") {
        index = i;
        break;
      }
    }
    if (index === -1) return false;

    const newGrid = grid.map((tile, i) =>
      i === index ? { state: "dead" as const, plantType: tile.plantType } : tile
    );

    set({ grid: newGrid });
    void persist({ grid: newGrid, coins: get().coins, themeId: get().themeId });
    return true;
  },

  addCoins: (amount) => {
    const coins = get().coins + amount;
    set({ coins });
    void persist({ grid: get().grid, coins, themeId: get().themeId });
  },

  unlockTheme: (id) => {
    set({ themeId: id });
    void persist({ grid: get().grid, coins: get().coins, themeId: id });
  },

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as {
          grid?: FarmTile[];
          coins?: number;
          themeId?: string;
        };
        set({
          grid: data.grid?.length === GRID_SIZE ? data.grid : createEmptyGrid(),
          coins: data.coins ?? 0,
          themeId: data.themeId ?? "default",
          hydrated: true,
        });
      } else {
        set({ hydrated: true });
      }
    } catch {
      set({ hydrated: true });
    }
  },
}));
