"use client";

import { useTheme } from "@/hooks/useTheme";
import { IconButton } from "@/components/ui";
import styles from "./ThemeToggle.module.css";

/** Same markup/icons as the Hero's original inline toggle — now reusable and backed by shared theme state. */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <IconButton
      variant="solid"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
          <circle cx="8" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M8 1.2V3M8 13V14.8M14.8 8H13M3 8H1.2M12.6 3.4L11.3 4.7M4.7 11.3L3.4 12.6M12.6 12.6L11.3 11.3M4.7 4.7L3.4 3.4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
          <path
            d="M13.6 9.8A5.6 5.6 0 1 1 6.2 2.4a4.4 4.4 0 0 0 7.4 7.4Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </IconButton>
  );
}
