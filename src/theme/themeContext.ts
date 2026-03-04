import { createContext, useContext } from "react";
import { darkColors } from "./colors";
import { spacing } from "./spacing";

export type ThemeMode = "light" | "dark";

type ThemeContextValue = {
  theme: ThemeMode;
  colors: typeof darkColors;
  spacing: typeof spacing;
  toggleTheme: () => void;
  setTheme: (nextTheme: ThemeMode) => void;
};

export const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  colors: darkColors,
  spacing,
  toggleTheme: () => {},
  setTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);
