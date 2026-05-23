import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { useFarmStore } from "./farmStore";

const STORAGE_KEY = "@focusfarm/sleep";
const MIN_SLEEP_HOURS = 7;
const STREAK_REWARD_DAYS = 3;

type SleepLog = {
  screenOff: string | null;
  screenOn: string | null;
  durationMinutes: number | null;
  date: string;
};

type SleepState = {
  lastLog: SleepLog | null;
  sleepStreak: number;
  history: SleepLog[];
  lastRewardStreak: number;
  hydrated: boolean;
  logScreenOff: (time: Date) => void;
  logScreenOn: (time: Date) => void;
  getSleepDuration: () => { hours: number; minutes: number } | null;
  checkStreakReward: () => boolean;
  hydrate: () => Promise<void>;
};

function dateKey(d: Date) {
  return d.toISOString().split("T")[0];
}

async function persist(state: Pick<SleepState, "lastLog" | "sleepStreak" | "history" | "lastRewardStreak">) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export const useSleepStore = create<SleepState>((set, get) => ({
  lastLog: null,
  sleepStreak: 0,
  history: [],
  lastRewardStreak: 0,
  hydrated: false,

  logScreenOff: (time) => {
    const lastLog: SleepLog = {
      screenOff: time.toISOString(),
      screenOn: null,
      durationMinutes: null,
      date: dateKey(time),
    };
    set({ lastLog });
    void persist({
      lastLog,
      sleepStreak: get().sleepStreak,
      history: get().history,
      lastRewardStreak: get().lastRewardStreak,
    });
  },

  logScreenOn: (time) => {
    const prev = get().lastLog;
    if (!prev?.screenOff) return;

    const off = new Date(prev.screenOff);
    const durationMinutes = Math.max(
      0,
      Math.round((time.getTime() - off.getTime()) / 60000)
    );
    const hours = durationMinutes / 60;

    const lastLog: SleepLog = {
      ...prev,
      screenOn: time.toISOString(),
      durationMinutes,
    };

    let sleepStreak = get().sleepStreak;
    const history = [...get().history.filter((h) => h.date !== lastLog.date), lastLog];

    if (hours >= MIN_SLEEP_HOURS) {
      const yesterday = new Date(time);
      yesterday.setDate(yesterday.getDate() - 1);
      const hadYesterday = history.some(
        (h) =>
          h.date === dateKey(yesterday) &&
          h.durationMinutes !== null &&
          h.durationMinutes / 60 >= MIN_SLEEP_HOURS
      );
      sleepStreak = hadYesterday || sleepStreak === 0 ? sleepStreak + 1 : 1;
    } else {
      sleepStreak = 0;
    }

    set({ lastLog, history, sleepStreak });
    void persist({
      lastLog,
      sleepStreak,
      history,
      lastRewardStreak: get().lastRewardStreak,
    });
  },

  getSleepDuration: () => {
    const { lastLog } = get();
    if (!lastLog?.durationMinutes) return null;
    const hours = Math.floor(lastLog.durationMinutes / 60);
    const minutes = lastLog.durationMinutes % 60;
    return { hours, minutes };
  },

  checkStreakReward: () => {
    const { sleepStreak, lastRewardStreak } = get();
    if (
      sleepStreak >= STREAK_REWARD_DAYS &&
      sleepStreak > lastRewardStreak &&
      sleepStreak % STREAK_REWARD_DAYS === 0
    ) {
      useFarmStore.getState().addPlant();
      useFarmStore.getState().addCoins(2);
      set({ lastRewardStreak: sleepStreak });
      void persist({
        lastLog: get().lastLog,
        sleepStreak,
        history: get().history,
        lastRewardStreak: sleepStreak,
      });
      return true;
    }
    return false;
  },

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as Partial<SleepState>;
        set({
          lastLog: data.lastLog ?? null,
          sleepStreak: data.sleepStreak ?? 0,
          history: data.history ?? [],
          lastRewardStreak: data.lastRewardStreak ?? 0,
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
