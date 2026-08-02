"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import styles from "./Card.module.css";

type CardProps = {
  /** Adds hover lift + accent border, use for clickable cards (project cards, links). */
  interactive?: boolean;
  /** normal = the standard 1.75rem inset. none = edge-to-edge, for media-first cards (put your own padding on inner content). */
  padding?: "normal" | "none";
  /** normal = 1.25rem (default). large = 1.75rem, for premium/media-led cards. */
  radius?: "normal" | "large";
  delay?: number;
  className?: string;
  children: ReactNode;
};

export default function Card({
  interactive = false,
  padding = "normal",
  radius = "normal",
  delay = 0,
  className = "",
  children,
}: CardProps) {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={[
        styles.card,
        styles[`padding-${padding}`],
        styles[`radius-${radius}`],
        interactive ? styles.interactive : "",
        inView ? styles.inView : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
