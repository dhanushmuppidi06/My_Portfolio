"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import styles from "./SectionSubtitle.module.css";

type SectionSubtitleProps = {
  children: ReactNode;
  align?: "left" | "center";
  /** Constrains line length, matches the Hero's bottomLeft max-width pattern. */
  maxWidth?: string;
  delay?: number;
  className?: string;
};

export default function SectionSubtitle({
  children,
  align = "left",
  maxWidth = "32rem",
  delay = 0.15,
  className = "",
}: SectionSubtitleProps) {
  const [ref, inView] = useInView<HTMLParagraphElement>();

  return (
    <p
      ref={ref}
      className={[styles.subtitle, styles[align], inView ? styles.inView : "", className]
        .filter(Boolean)
        .join(" ")}
      style={{ maxWidth, transitionDelay: `${delay}s` }}
    >
      {children}
    </p>
  );
}
