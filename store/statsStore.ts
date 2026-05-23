import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

const STORAGE_KEY = "@focusfarm/stats";

type StatsState = {
  plantsEarnedThisWeek: number;
  interceptionsTotal: number;
  interceptionsPassed: number;
  weekStartKey: string;
  hydrated: boolean;
  recordPass: () => void;
  recordFail: () => void;
  getResistanceRate: () => number;
  hydrate: () => Promise<void>;
};

function getWeekStartKey() {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(now.setDate(diff));
  return monday.toISOString().split("T")[0];
}

async function persist(state: Omit<StatsState, "hydrated" | "recordPass" | "recordFail" | "getResistanceRate" | "hydrate">) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export const useStatsStore = create<StatsState>((set, get) => ({
  plantsEarnedThisWeek: 0,
  interceptionsTotal: 0,
  interceptionsPassed: 0,
  weekStartKey: getWeekStartKey(),
  hydrated: false,

  recordPass: () => {
    const weekStartKey = getWeekStartKey();
    const reset = weekStartKey !== get().weekStartKey;
    const plantsEarnedThisWeek = reset ? 1 : get().plantsEarnedThisWeek + 1;
    const interceptionsTotal = reset ? 1 : get().interceptionsTotal + 1;
    const interceptionsPassed = reset ? 1 : get().interceptionsPassed + 1;

    set({ plantsEarnedThisWeek, interceptionsTotal, interceptionsPassed, weekStartKey });
    void persist({ plantsEarnedThisWeek, interceptionsTotal, interceptionsPassed, weekStartKey });
  },

  recordFail: () => {
    const weekStartKey = getWeekStartKey();
    const reset = weekStartKey !== get().weekStartKey;
    const interceptionsTotal = reset ? 1 : get().interceptionsTotal + 1;

    set({
      interceptionsTotal,
      weekStartKey,
      plantsEarnedThisWeek: reset ? 0 : get().plantsEarnedThisWeek,
      interceptionsPassed: reset ? 0 : get().interceptionsPassed,
    });
    void persist({
      plantsEarnedThisWeek: reset ? 0 : get().plantsEarnedThisWeek,
      interceptionsTotal,
      interceptionsPassed: reset ? 0 : get().interceptionsPassed,
      weekStartKey,
    });
  },

  getResistanceRate: () => {
    const { interceptionsTotal, interceptionsPassed } = get();
    if (interceptionsTotal === 0) return 0;
    return Math.round((interceptionsPassed / interceptionsTotal) * 100);
  },

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        const currentWeek = getWeekStartKey();
        if (data.weekStartKey !== currentWeek) {
          set({
            plantsEarnedThisWeek: 0,
            interceptionsTotal: 0,
            interceptionsPassed: 0,
            weekStartKey: currentWeek,
            hydrated: true,
          });
        } else {
          set({ ...data, hydrated: true });
        }
      } else {
        set({ hydrated: true });
      }
    } catch {
      set({ hydrated: true });
    }
  },
}));
