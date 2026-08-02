import type { ElementType, ReactNode } from "react";
import styles from "./Stack.module.css";

type Gap = "3xs" | "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

type StackProps = {
  as?: "div" | "section" | "ul";
  gap?: Gap;
  /** column (default) or row - row also wraps, for button groups / badge rows. */
  direction?: "column" | "row";
  align?: "start" | "center" | "end" | "stretch";
  className?: string;
  children: ReactNode;
};

/**
 * Common spacing utility: a flex stack using the shared gap
 * scale (--space-3xs … --space-2xl from globals.css), so section authors
 * don't hand-roll one-off margin values.
 */
export default function Stack({
  as = "div",
  gap = "sm",
  direction = "column",
  align = "stretch",
  className = "",
  children,
}: StackProps) {
  const Tag = as as ElementType;
  return (
    <Tag
      className={[styles.stack, styles[direction], styles[`align-${align}`], className]
        .filter(Boolean)
        .join(" ")}
      style={{ gap: `var(--space-${gap})` }}
    >
      {children}
    </Tag>
  );
}
