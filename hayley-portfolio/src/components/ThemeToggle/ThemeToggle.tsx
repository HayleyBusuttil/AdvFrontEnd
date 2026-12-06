import { Sun, Moon } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../store/hooks";

import { toggleTheme } from "../../store/themeSlice";

import styles from "./ThemeToggle.module.css";

function ThemeToggle() {
  const dispatch = useAppDispatch();

  const theme = useAppSelector((state) => state.theme.mode);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`
                ${styles.toggle}
                ${isDark ? styles.dark : ""}
            `}
      onClick={() => dispatch(toggleTheme())}
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span className={styles.indicator} />

      <span className={styles.icon}>
        <Sun size={16} aria-hidden="true" />
      </span>

      <span className={styles.icon}>
        <Moon size={16} aria-hidden="true" />
      </span>
    </button>
  );
}

export default ThemeToggle;
