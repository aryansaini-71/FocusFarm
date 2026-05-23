import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { randomPlantType } from "@/constants/plants";

export type TileState = "soil" | "planted" | "dead";

export type FarmTile = {
  state: TileState;
  plantType: string;
};

const GRID_SIZE = 16;
const STORAGE_KEY = "farm_state";

function createEmptyGrid(): FarmTile[] {
  return Array.from({ length: GRID_SIZE }, () => ({
    state: "soil",
    plantType: "",
  }));
}

type FarmState = {
  grid: FarmTile[];
  coins: number;
  activeTheme: string;
  hydrated: boolean;
  addPlant: () => boolean;
  removePlant: () => boolean;
  unlockTheme: (id: string) => void;
  hydrate: () => Promise<void>;
};

async function persist(
  state: Pick<FarmState, "grid" | "coins" | "activeTheme">
) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export const useFarmStore = create<FarmState>((set, get) => ({
  grid: createEmptyGrid(),
  coins: 0,
  activeTheme: "meadow",
  hydrated: false,

  addPlant: () => {
    const { grid } = get();
    const index = grid.findIndex((t) => t.state === "soil");
    if (index === -1) return false;

    const plantType = randomPlantType();
    const newGrid = grid.map((tile, i) =>
      i === index ? { state: "planted" as const, plantType } : tile
    );

    set({ grid: newGrid });
    void persist({
      grid: newGrid,
      coins: get().coins,
      activeTheme: get().activeTheme,
    });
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
      i === index
        ? { state: "dead" as const, plantType: tile.plantType }
        : tile
    );

    set({ grid: newGrid });
    void persist({
      grid: newGrid,
      coins: get().coins,
      activeTheme: get().activeTheme,
    });
    return true;
  },

  unlockTheme: (id) => {
    set({ activeTheme: id });
    void persist({
      grid: get().grid,
      coins: get().coins,
      activeTheme: id,
    });
  },

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as {
          grid?: FarmTile[];
          coins?: number;
          activeTheme?: string;
          themeId?: string;
        };
        set({
          grid: data.grid?.length === GRID_SIZE ? data.grid : createEmptyGrid(),
          coins: data.coins ?? 0,
          activeTheme: data.activeTheme ?? data.themeId ?? "meadow",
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
