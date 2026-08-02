import type { ReactNode } from "react";
import styles from "./Grid.module.css";

type GridProps = {
  /** Columns at desktop width; always collapses to 1 below 640px. */
  columns?: 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
};

export default function Grid({ columns = 3, gap = "md", className = "", children }: GridProps) {
  return (
    <div
      className={[styles.grid, styles[`cols-${columns}`], styles[`gap-${gap}`], className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
