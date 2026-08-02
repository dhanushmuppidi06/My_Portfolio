"use client";

import { useInView } from "@/hooks/useInView";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  /** One string per line, rendered as separate staggered spans (mirrors the Hero's headlineLine pattern). */
  lines: string[];
  /** Index of the line to render in --accent (mirrors the Hero's "Systems." line). */
  accentIndex?: number;
  /** Small mono uppercase label above the heading, mirrors the Hero's kicker. */
  eyebrow?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  /** Seconds between each line's reveal. */
  stagger?: number;
  className?: string;
};

export default function SectionHeading({
  lines,
  accentIndex,
  eyebrow,
  as: Tag = "h2",
  align = "left",
  stagger = 0.1,
  className = "",
}: SectionHeadingProps) {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={[styles.wrap, styles[align], className].filter(Boolean).join(" ")}
    >
      {eyebrow && (
        <p className={[styles.eyebrow, inView ? styles.inView : ""].filter(Boolean).join(" ")}>
          {eyebrow}
        </p>
      )}
      <Tag className={styles.heading}>
        {lines.map((line, i) => (
          <span
            key={`${line}-${i}`}
            className={[
              styles.line,
              inView ? styles.inView : "",
              i === accentIndex ? styles.accent : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{ transitionDelay: `${(eyebrow ? stagger : 0) + i * stagger}s` }}
          >
            {line}
          </span>
        ))}
      </Tag>
    </div>
  );
}
