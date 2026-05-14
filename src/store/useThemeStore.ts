import { create } from "zustand";

interface ThemeState {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const getInitialTheme = (): "light" | "dark" => {
  const savedTheme = localStorage.getItem("frontpage-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }
  // THIS IS FOR THE SYSTEM PREFERENCE
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const useThemeStore = create<ThemeState>((set) => ({
  theme: getInitialTheme(),

  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("frontpage-theme", newTheme);
      return { theme: newTheme };
    }),
}));
