import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { useFarmStore } from "./farmStore";

const STORAGE_KEY = "sleep_state";
const MIN_SLEEP_HOURS = 7;
const STREAK_REWARD_DAYS = 3;

export type SleepHistoryEntry = {
  date: string;
  durationMinutes: number;
  sleepTime: string;
  wakeTime: string;
};

type SleepState = {
  lastScreenOff: string | null;
  lastScreenOn: string | null;
  sleepHistory: SleepHistoryEntry[];
  sleepStreak: number;
  hydrated: boolean;
  logScreenOff: (time: Date) => void;
  logScreenOn: (time: Date) => void;
  checkStreakReward: () => boolean;
  hydrate: () => Promise<void>;
};

function dateKey(d: Date) {
  return d.toISOString().split("T")[0];
}

function formatTime(d: Date) {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

async function persist(
  state: Pick<
    SleepState,
    "lastScreenOff" | "lastScreenOn" | "sleepHistory" | "sleepStreak"
  >
) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export const useSleepStore = create<SleepState>((set, get) => ({
  lastScreenOff: null,
  lastScreenOn: null,
  sleepHistory: [],
  sleepStreak: 0,
  hydrated: false,

  logScreenOff: (time) => {
    const lastScreenOff = time.toISOString();
    set({ lastScreenOff, lastScreenOn: null });
    void persist({
      lastScreenOff,
      lastScreenOn: null,
      sleepHistory: get().sleepHistory,
      sleepStreak: get().sleepStreak,
    });
  },

  logScreenOn: (time) => {
    const offIso = get().lastScreenOff;
    if (!offIso) return;

    const off = new Date(offIso);
    const durationMinutes = Math.max(
      0,
      Math.round((time.getTime() - off.getTime()) / 60000)
    );
    const hours = durationMinutes / 60;
    const lastScreenOn = time.toISOString();
    const entry: SleepHistoryEntry = {
      date: dateKey(time),
      durationMinutes,
      sleepTime: formatTime(off),
      wakeTime: formatTime(time),
    };

    const sleepHistory = [
      ...get().sleepHistory.filter((h) => h.date !== entry.date),
      entry,
    ];

    let sleepStreak = get().sleepStreak;
    if (hours >= MIN_SLEEP_HOURS) {
      const yesterday = new Date(time);
      yesterday.setDate(yesterday.getDate() - 1);
      const hadYesterday = sleepHistory.some(
        (h) =>
          h.date === dateKey(yesterday) && h.durationMinutes / 60 >= MIN_SLEEP_HOURS
      );
      sleepStreak = hadYesterday || sleepStreak === 0 ? sleepStreak + 1 : 1;
    } else {
      sleepStreak = 0;
    }

    set({ lastScreenOn, sleepHistory, sleepStreak });
    void persist({
      lastScreenOff: offIso,
      lastScreenOn,
      sleepHistory,
      sleepStreak,
    });
  },

  checkStreakReward: () => {
    const { sleepStreak } = get();
    if (sleepStreak < STREAK_REWARD_DAYS) return false;

    useFarmStore.getState().addPlant();
    set({ sleepStreak: 0 });
    void persist({
      lastScreenOff: get().lastScreenOff,
      lastScreenOn: get().lastScreenOn,
      sleepHistory: get().sleepHistory,
      sleepStreak: 0,
    });
    return true;
  },

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as Partial<{
          lastScreenOff: string | null;
          lastScreenOn: string | null;
          sleepHistory: SleepHistoryEntry[];
          sleepStreak: number;
          lastLog?: { screenOff?: string; screenOn?: string };
          history?: SleepHistoryEntry[];
        }>;

        const sleepHistory = data.sleepHistory ?? [];

        set({
          lastScreenOff:
            data.lastScreenOff ?? data.lastLog?.screenOff ?? null,
          lastScreenOn: data.lastScreenOn ?? data.lastLog?.screenOn ?? null,
          sleepHistory,
          sleepStreak: data.sleepStreak ?? 0,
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
