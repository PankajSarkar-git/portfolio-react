import React, { useState, useRef, useEffect } from "react";
import { Palette, ChevronDown, Check, Shuffle, Sparkles, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import styles from "./ThemeSwitcher.module.scss";

const ThemeSwitcher = ({ className = "", variant = "navbar" }) => {
  const { theme, themeId, themes, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const isFloating = variant === "floating";

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleShuffle = (e) => {
    e.stopPropagation();
    const otherThemes = themes.filter((t) => t.id !== themeId);
    const randomTheme =
      otherThemes[Math.floor(Math.random() * otherThemes.length)];
    setTheme(randomTheme.id);
  };

  return (
    <div
      ref={containerRef}
      className={`
        ${isFloating ? styles.floatingWrapper : styles.switcherWrapper}
        ${className}
      `}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          ${styles.themeBtn}
          ${isFloating ? styles.floatingBtn : ""}
          ${isOpen ? styles.themeBtnOpen : ""}
        `}
        aria-label="Change Color Theme"
        aria-expanded={isOpen}
      >
        <span className={styles.paletteIcon}>
          <Palette size={isFloating ? 16 : 18} />
        </span>

        <span
          className={styles.btnDot}
          style={{ backgroundColor: theme.colors.accent || theme.colors.primary }}
        />

        <span
          className={`${styles.btnText} ${
            isFloating ? styles.floatingBtnText : ""
          }`}
        >
          {theme.name}
        </span>

        <ChevronDown
          size={14}
          className={`${styles.chevronIcon} ${
            isOpen ? styles.chevronRotated : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          className={`
            ${styles.dropdown}
            ${isFloating ? styles.floatingDropdown : ""}
          `}
          role="dialog"
          aria-label="Theme Selection"
        >
          <div className={styles.dropdownHeader}>
            <div className={styles.headerTitle}>
              <Sparkles size={16} />
              <span>Professional Themes</span>
            </div>

            <div className={styles.headerActions}>
              <button
                type="button"
                onClick={handleShuffle}
                className={styles.shuffleBtn}
                title="Shuffle Random Theme"
              >
                <Shuffle size={12} />
                <span>Shuffle</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className={styles.shuffleBtn}
                aria-label="Close"
                style={{ padding: "6px 8px" }}
              >
                <X size={13} />
              </button>
            </div>
          </div>

          <p className={styles.subtitle}>
            Select a curated color theme to customize Pankaj's portfolio.
          </p>

          <div className={styles.themeList}>
            {themes.map((t) => {
              const isActive = t.id === themeId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTheme(t.id);
                    setIsOpen(false);
                  }}
                  className={`${styles.themeOption} ${
                    isActive ? styles.themeOptionActive : ""
                  }`}
                  aria-pressed={isActive}
                >
                  <div className={styles.themeInfo}>
                    <div className={styles.swatches}>
                      <span
                        className={`${styles.swatch} ${styles.swatchPrimary}`}
                        style={{ backgroundColor: t.colors.primary }}
                      />
                      <span
                        className={`${styles.swatch} ${styles.swatchSecondary}`}
                        style={{ backgroundColor: t.colors.secondary }}
                      />
                      {t.colors.accent && (
                        <span
                          className={`${styles.swatch} ${styles.swatchAccent}`}
                          style={{ backgroundColor: t.colors.accent }}
                        />
                      )}
                    </div>

                    <div className={styles.themeText}>
                      <span className={styles.themeName}>{t.name}</span>
                      <span className={styles.themeTag}>{t.tag}</span>
                    </div>
                  </div>

                  {isActive && (
                    <span className={styles.checkIndicator}>
                      <Check size={13} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
