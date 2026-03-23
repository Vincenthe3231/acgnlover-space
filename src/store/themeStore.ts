import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeMode =
  | "cyberpunk"
  | "neon"
  | "pinkish"
  | "thrilling"
  | "romance"
  | "dark"
  | "light";

const THEME_MODES: ThemeMode[] = [
  "cyberpunk",
  "neon",
  "pinkish",
  "thrilling",
  "romance",
  "dark",
  "light",
];

function isThemeMode(value: unknown): value is ThemeMode {
  return typeof value === "string" && THEME_MODES.includes(value as ThemeMode);
}

interface ThemeStore {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
}

export const themeConfig: Record<ThemeMode, { label: string; color: string; emoji: string }> = {
  cyberpunk: { label: "Cyberpunk", color: "#a855f7", emoji: "⚡" },
  neon: { label: "Neon", color: "#22d3ee", emoji: "💡" },
  pinkish: { label: "Shōjo", color: "#f9a8d4", emoji: "🌸" },
  thrilling: { label: "Thrilling", color: "#ef4444", emoji: "🔥" },
  romance: { label: "Romance", color: "#f59e0b", emoji: "💖" },
  dark: { label: "Dark", color: "#6b7280", emoji: "🌙" },
  light: { label: "Light", color: "#f5f5f4", emoji: "☀️" },
};

const STORAGE_KEY = "acgnlover-theme";

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: "cyberpunk" as ThemeMode,
      setTheme: (theme) => {
        if (typeof document !== "undefined") {
          document.documentElement.setAttribute("data-theme", theme);
        }
        set({ theme });
      },
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({ theme: state.theme }),
      merge: (persisted, current) => {
        const p = persisted as Partial<ThemeStore>;
        return {
          ...current,
          theme: isThemeMode(p.theme) ? p.theme : current.theme,
        };
      },
      onRehydrateStorage: () => (state) => {
        if (state && typeof document !== "undefined") {
          document.documentElement.setAttribute("data-theme", state.theme);
        }
      },
    },
  ),
);
