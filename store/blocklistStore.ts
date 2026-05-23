import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

const STORAGE_KEY = "@focusfarm/blocklist";
const DEFAULT_APPS = [
  "TikTok",
  "Instagram",
  "YouTube",
  "Snapchat",
  "Twitter",
];

type BlocklistState = {
  blockedApps: string[];
  enabledApps: Record<string, boolean>;
  hydrated: boolean;
  toggleBlock: (name: string) => void;
  addCustomApp: (name: string) => void;
  isBlocked: (name: string) => boolean;
  hydrate: () => Promise<void>;
};

async function persist(
  blockedApps: string[],
  enabledApps: Record<string, boolean>
) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ blockedApps, enabledApps })
  );
}

export const useBlocklistStore = create<BlocklistState>((set, get) => ({
  blockedApps: [...DEFAULT_APPS],
  enabledApps: Object.fromEntries(DEFAULT_APPS.map((a) => [a, true])),
  hydrated: false,

  toggleBlock: (name) => {
    const enabledApps = {
      ...get().enabledApps,
      [name]: !get().enabledApps[name],
    };
    set({ enabledApps });
    void persist(get().blockedApps, enabledApps);
  },

  addCustomApp: (name) => {
    const trimmed = name.trim();
    if (!trimmed || get().blockedApps.includes(trimmed)) return;

    const blockedApps = [...get().blockedApps, trimmed];
    const enabledApps = { ...get().enabledApps, [trimmed]: true };
    set({ blockedApps, enabledApps });
    void persist(blockedApps, enabledApps);
  },

  isBlocked: (name) => {
    const { blockedApps, enabledApps } = get();
    return blockedApps.includes(name) && enabledApps[name] !== false;
  },

  hydrate: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as {
          blockedApps?: string[];
          enabledApps?: Record<string, boolean>;
        };
        const blockedApps = data.blockedApps ?? [...DEFAULT_APPS];
        const enabledApps =
          data.enabledApps ??
          Object.fromEntries(blockedApps.map((a) => [a, true]));
        set({ blockedApps, enabledApps, hydrated: true });
      } else {
        set({ hydrated: true });
      }
    } catch {
      set({ hydrated: true });
    }
  },
}));
