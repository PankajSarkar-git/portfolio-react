/**
 * ========================================================
 * PORTFOLIO THEME COLOR CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ========================================================
 * Each theme uses a 60-30-10 color structure:
 *   - colors.primary   : main background surface (60%)
 *   - colors.secondary : primary text / light tone (30%)
 *   - colors.accent    : buttons, highlights, badges, active states (10%)
 *
 * Edit any hex value below to update the theme everywhere.
 * Derived tints, borders, and overlays are generated automatically
 * from `colors` (and can be customized via `palette` or `overrides`).
 */

export const DEFAULT_THEME_ID = "theme-1";
export const THEME_STORAGE_KEY = "portfolio-theme-id";

/**
 * Shared neutral tokens for dark themes.
 */
export const DARK_BASE_TOKENS = {
  "--card-bg": "rgba(255, 255, 255, 0.04)",
  "--card-bg-hover": "rgba(255, 255, 255, 0.075)",
  "--border-subtle": "rgba(255, 255, 255, 0.1)",
  "--nav-shadow": "0 4px 20px rgba(0, 0, 0, 0.25)",
  "--shadow-sm": "0 2px 8px rgba(0, 0, 0, 0.2)",
  "--shadow-md": "0 8px 24px rgba(0, 0, 0, 0.25)",
  "--shadow-lg": "0 16px 40px rgba(0, 0, 0, 0.35)",
  "--timeline-line": "rgba(255, 255, 255, 0.14)",
  "--glass-card-bg": "rgba(255, 255, 255, 0.04)",
  "--scrollbar-thumb": "rgba(255, 255, 255, 0.2)",
  "--input-bg": "rgba(255, 255, 255, 0.04)",
  "--input-border": "rgba(255, 255, 255, 0.14)",
};

/**
 * Custom portfolio themes.
 * To add a new theme, copy one object below and give it a unique `id`.
 */
export const THEMES = [
  {
    id: "theme-1",
    name: "Forest Ember",
    tag: "Teal & Ember",
    type: "dark",
    themeColor: "#0B3B3C",
    colors: {
      primary: "#0B3B3C",
      secondary: "#F1E3C8",
      accent: "#FF6A2B",
    },
    palette: {
      bgGradient:
        "radial-gradient(ellipse at 50% 0%, #135455 0%, #0B3B3C 62%, #062223 100%)",
      navMobileBg: "rgba(8, 43, 44, 0.98)",
      primaryHover: "#E85A1E",
      primaryGradient: "linear-gradient(135deg, #FF6A2B, #E85A1E)",
      primaryContrast: "#072223",
      primaryText: "#FFB088",
      textSecondary: "#E0D1B4",
      textMuted: "#A3B6B0",
      inputPlaceholder: "#879E97",
    },
  },
  {
    id: "theme-2",
    name: "Midnight Violet",
    tag: "Charcoal & Violet",
    type: "dark",
    themeColor: "#18181C",
    colors: {
      primary: "#18181C",
      secondary: "#D9DCE1",
      accent: "#8A3FFC",
    },
    palette: {
      bgGradient:
        "radial-gradient(ellipse at 50% 0%, #262236 0%, #18181C 62%, #0F0F12 100%)",
      navMobileBg: "rgba(20, 20, 24, 0.98)",
      primaryHover: "#7229E6",
      primaryGradient: "linear-gradient(135deg, #8A3FFC, #6F24E8)",
      primaryContrast: "#FFFFFF",
      primaryText: "#CBB2FF",
      textSecondary: "#BFC4CC",
      textMuted: "#8E939D",
      inputPlaceholder: "#767B85",
    },
  },
  
  {
    id: "theme-3",
    name: "Ocean Lime",
    tag: "Navy & Electric Lime",
    type: "dark",
    themeColor: "#0C1B33",
    colors: {
      primary: "#0C1B33",
      secondary: "#E8F0F7",
      accent: "#E4FF3A",
    },
    palette: {
      bgGradient:
        "radial-gradient(ellipse at 50% 0%, #142B4F 0%, #0C1B33 62%, #061020 100%)",
      navMobileBg: "rgba(10, 23, 44, 0.98)",
      primaryHover: "#CEE822",
      primaryGradient: "linear-gradient(135deg, #E4FF3A, #C3DE1A)",
      primaryContrast: "#0C1B33",
      primaryText: "#E4FF3A",
      textSecondary: "#C6D4E3",
      textMuted: "#8BA0B8",
      inputPlaceholder: "#748AA3",
    },
  },
  {
    id: "theme-4",
    name: "Earth Cyan",
    tag: "Espresso & Cyan",
    type: "dark",
    themeColor: "#3A1D12",
    colors: {
      primary: "#3A1D12",
      secondary: "#F3E4D0",
      accent: "#19D3E6",
    },
    palette: {
      bgGradient:
        "radial-gradient(ellipse at 50% 0%, #522A1B 0%, #3A1D12 62%, #24110A 100%)",
      navMobileBg: "rgba(48, 24, 15, 0.98)",
      primaryHover: "#12B6C7",
      primaryGradient: "linear-gradient(135deg, #19D3E6, #0EA5B8)",
      primaryContrast: "#1A0C07",
      primaryText: "#7CEAF5",
      textSecondary: "#DFCBB1",
      textMuted: "#B59B82",
      inputPlaceholder: "#9D846D",
    },
  },
];

/**
 * Convert a 3- or 6-digit hex color to an rgba() string.
 */
const hexToRgba = (hex, alpha) => {
  if (!hex || typeof hex !== "string" || !hex.startsWith("#")) {
    return hex;
  }

  let clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((char) => char + char)
      .join("");
  }

  if (clean.length !== 6) {
    return hex;
  }

  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);

  if ([r, g, b].some(Number.isNaN)) {
    return hex;
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

/**
 * Build the full map of CSS custom properties for a given theme object.
 */
export const getThemeCssVariables = (theme) => {
  const palette = theme.palette || {};
  const bgColor = palette.bgColor || theme.colors.primary;
  const textPrimary = palette.textPrimary || theme.colors.secondary;
  const accent = theme.colors.accent || theme.colors.primary;

  return {
    ...DARK_BASE_TOKENS,
    "--theme-id": `"${theme.id}"`,
    "--bg-color": bgColor,
    "--bg-gradient": palette.bgGradient || bgColor,
    "--bg-overlay": palette.bgOverlay || hexToRgba(bgColor, 0.72),
    "--primary": accent,
    "--primary-hover": palette.primaryHover || accent,
    "--primary-gradient":
      palette.primaryGradient ||
      `linear-gradient(135deg, ${accent}, ${palette.primaryHover || accent})`,
    "--primary-light": hexToRgba(accent, 0.14),
    "--primary-border": hexToRgba(accent, 0.3),
    "--primary-contrast": palette.primaryContrast || "#0f172a",
    "--primary-text": palette.primaryText || accent,
    "--text-primary": textPrimary,
    "--text-secondary": palette.textSecondary || hexToRgba(textPrimary, 0.82),
    "--text-muted": palette.textMuted || hexToRgba(textPrimary, 0.62),
    "--nav-bg": palette.navBg || hexToRgba(bgColor, 0.86),
    "--nav-mobile-bg": palette.navMobileBg || hexToRgba(bgColor, 0.98),
    "--timeline-dot-border": palette.timelineDotBorder || bgColor,
    "--badge-bg": hexToRgba(accent, 0.12),
    "--badge-border": hexToRgba(accent, 0.28),
    "--tag-bg": hexToRgba(accent, 0.12),
    "--tag-border": hexToRgba(accent, 0.24),
    "--input-text": palette.inputText || textPrimary,
    "--input-placeholder":
      palette.inputPlaceholder || hexToRgba(textPrimary, 0.48),
    ...(theme.overrides || {}),
  };
};

/**
 * Apply a theme's CSS custom properties onto the document root.
 */
export const applyThemeToDocument = (theme) => {
  if (typeof document === "undefined" || !theme) return;

  const root = document.documentElement;
  const variables = getThemeCssVariables(theme);

  root.setAttribute("data-theme", theme.id);
  if (document.body) {
    document.body.setAttribute("data-theme", theme.id);
  }

  Object.entries(variables).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });

  const metaThemeColor = document.querySelector("meta[name='theme-color']");
  if (metaThemeColor && theme.themeColor) {
    metaThemeColor.setAttribute("content", theme.themeColor);
  }
};
