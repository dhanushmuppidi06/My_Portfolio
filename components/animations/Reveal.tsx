"use client";

import type { Ref, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import styles from "./Reveal.module.css";

export type RevealVariant = "fadeUp" | "lineUp" | "fadeIn" | "scaleIn";

type RevealProps = {
  as?: "div" | "section" | "span" | "li";
  variant?: RevealVariant;
  /** Seconds before the animation starts, once in view. */
  delay?: number;
  /** Animation duration in seconds. */
  duration?: number;
  className?: string;
  children: ReactNode;
};

/**
 * The general-purpose "Motion wrapper" for the design system.
 * Wrap any block in <Reveal> to give it the Hero's entrance treatment
 * (same easing/timing/offsets), triggered on scroll instead of on mount.
 *
 * SectionHeading and SectionSubtitle implement their own reveal internally
 * (they need per-line stagger); everything else — images, cards not already
 * self-animating, custom content — should be wrapped in <Reveal>.
 */
export default function Reveal({
  as = "div",
  variant = "fadeUp",
  delay = 0,
  duration = 0.8,
  className = "",
  children,
}: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();

  const classes = [styles.reveal, styles[variant], inView ? styles.inView : "", className]
    .filter(Boolean)
    .join(" ");
  const style = {
    transitionDelay: `${delay}s`,
    transitionDuration: `${duration}s`,
  };

  switch (as) {
    case "section":
      return (
        <section ref={ref as unknown as Ref<HTMLElement>} className={classes} style={style}>
          {children}
        </section>
      );
    case "span":
      return (
        <span ref={ref as unknown as Ref<HTMLSpanElement>} className={classes} style={style}>
          {children}
        </span>
      );
    case "li":
      return (
        <li ref={ref as unknown as Ref<HTMLLIElement>} className={classes} style={style}>
          {children}
        </li>
      );
    default:
      return (
        <div ref={ref as unknown as Ref<HTMLDivElement>} className={classes} style={style}>
          {children}
        </div>
      );
  }
}
