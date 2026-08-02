"use client";

import { useInView } from "@/hooks/useInView";
import styles from "./LargeHeading.module.css";

type LargeHeadingProps = {
  children: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  accent?: boolean;
  className?: string;
};

/**
 * Hero-scale display heading (same clamp/weight/tracking as the Hero's
 * <h1>), for use as a big standalone statement elsewhere on the page —
 * e.g. a section-break line or a large stat. SectionHeading is the
 * normal (smaller) heading for section titles; use this sparingly.
 */
export default function LargeHeading({
  children,
  as: Tag = "h2",
  align = "left",
  accent = false,
  className = "",
}: LargeHeadingProps) {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={[styles.wrap, styles[align]].filter(Boolean).join(" ")}>
      <Tag
        className={[
          styles.heading,
          accent ? styles.accent : "",
          inView ? styles.inView : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </Tag>
    </div>
  );
}
