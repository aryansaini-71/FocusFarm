import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

const STORAGE_KEY = "blocklist";
const DEFAULT_APPS = [
  "TikTok",
  "Instagram",
  "YouTube",
  "Snapchat",
  "Twitter",
];

type BlocklistState = {
  blockedApps: string[];
  hydrated: boolean;
  toggleBlock: (name: string) => void;
  addCustomApp: (name: string) => void;
  isBlocked: (name: string) => boolean;
  hydrate: () => Promise<void>;
};

async function persist(blockedApps: string[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ blockedApps }));
}

export const useBlocklistStore = create<BlocklistState>((set, get) => ({
  blockedApps: [...DEFAULT_APPS],
  hydrated: false,

  toggleBlock: (name) => {
    const { blockedApps } = get();
    const blockedAppsNext = blockedApps.includes(name)
      ? blockedApps.filter((app) => app !== name)
      : [...blockedApps, name];
    set({ blockedApps: blockedAppsNext });
    void persist(blockedAppsNext);
  },

  addCustomApp: (name) => {
    const trimmed = name.trim();
    if (!trimmed || get().blockedApps.includes(trimmed)) return;

    const blockedApps = [...get().blockedApps, trimmed];
    set({ blockedApps });
    void persist(blockedApps);
  },

  isBlocked: (name) => get().blockedApps.includes(name),

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as { blockedApps?: string[] };
        set({
          blockedApps: data.blockedApps ?? [...DEFAULT_APPS],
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
