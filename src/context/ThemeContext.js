import React, { createContext, useContext, useState, useEffect } from "react";

export const THEMES = [
  {
    id: "indigo",
    name: "Midnight Indigo",
    tag: "Modern Tech",
    type: "dark",
    colors: {
      primary: "#6366f1",
      secondary: "#818cf8",
      background: "#080915",
    },
    themeColor: "#6366f1",
  },
  {
    id: "emerald",
    name: "Emerald Matrix",
    tag: "Dev Favorite",
    type: "dark",
    colors: {
      primary: "#10b981",
      secondary: "#34d399",
      background: "#040d09",
    },
    themeColor: "#10b981",
  },
  {
    id: "cyan",
    name: "Cyber Cyan",
    tag: "Clean Engineering",
    type: "dark",
    colors: {
      primary: "#06b6d4",
      secondary: "#38bdf8",
      background: "#040e18",
    },
    themeColor: "#06b6d4",
  },
  {
    id: "sunset",
    name: "Tokyo Sunset",
    tag: "Warm & Dynamic",
    type: "dark",
    colors: {
      primary: "#f59e0b",
      secondary: "#f97316",
      background: "#120c08",
    },
    themeColor: "#f59e0b",
  },
  {
    id: "crimson",
    name: "Obsidian Crimson",
    tag: "Bold Impact",
    type: "dark",
    colors: {
      primary: "#f43f5e",
      secondary: "#fb7185",
      background: "#110609",
    },
    themeColor: "#f43f5e",
  },
  {
    id: "purple",
    name: "Royal Amethyst",
    tag: "Creative Luxury",
    type: "dark",
    colors: {
      primary: "#a855f7",
      secondary: "#c084fc",
      background: "#0e071a",
    },
    themeColor: "#a855f7",
  },
  {
    id: "gold",
    name: "Executive Gold",
    tag: "High-End Elite",
    type: "dark",
    colors: {
      primary: "#eab308",
      secondary: "#fde047",
      background: "#0c0b08",
    },
    themeColor: "#eab308",
  },
  {
    id: "light",
    name: "Minimalist Light",
    tag: "Clean Daylight",
    type: "light",
    colors: {
      primary: "#4f46e5",
      secondary: "#6366f1",
      background: "#f8fafc",
    },
    themeColor: "#ffffff",
  },
];

const THEME_STORAGE_KEY = "portfolio-theme-id";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themeId, setThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch (e) {
      // localStorage may fail in restricted environments
    }
    return "indigo";
  });

  const currentTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, themeId);
    } catch (e) {}

    // Apply data-theme to documentElement and body
    document.documentElement.setAttribute("data-theme", themeId);
    if (document.body) {
      document.body.setAttribute("data-theme", themeId);
    }

    // Update meta theme-color if present
    const metaThemeColor = document.querySelector("meta[name='theme-color']");
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", currentTheme.themeColor);
    }
  }, [themeId, currentTheme]);

  const changeTheme = (newThemeId) => {
    if (THEMES.some((t) => t.id === newThemeId)) {
      setThemeId(newThemeId);
    }
  };

  const cycleTheme = () => {
    const currentIndex = THEMES.findIndex((t) => t.id === themeId);
    const nextIndex = (currentIndex + 1) % THEMES.length;
    setThemeId(THEMES[nextIndex].id);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: currentTheme,
        themeId,
        themes: THEMES,
        setTheme: changeTheme,
        cycleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
