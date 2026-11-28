import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark";
export type Language = "en" | "lo";

type SettingsState = {
  theme: Theme;
  language: Language;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setLanguage: (language: Language) => void;
};

// The key used in localStorage. The theme script in app/layout.tsx reads it too.
export const SETTINGS_STORAGE_KEY = "app-settings";

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: "light",
      language: "en",
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: SETTINGS_STORAGE_KEY,
      // Load saved settings after the first render (see SettingsProvider),
      // so the server HTML and the first client render match.
      skipHydration: true,
    },
  ),
);
