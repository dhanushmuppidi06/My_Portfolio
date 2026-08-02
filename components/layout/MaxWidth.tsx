import type { ElementType, ReactNode } from "react";
import styles from "./MaxWidth.module.css";

type MaxWidthProps = {
  as?: "div" | "section" | "article";
  size?: "default" | "narrow" | "wide";
  className?: string;
  children: ReactNode;
};

/**
 * Constrains and centers width only — no horizontal padding.
 * SectionContainer = MaxWidth + the Hero's section inset. Kept separate
 * because some content (full-bleed images, dividers) wants centering
 * without the inset.
 */
export default function MaxWidth({
  as = "div",
  size = "default",
  className = "",
  children,
}: MaxWidthProps) {
  const Tag = as as ElementType;
  return (
    <Tag className={[styles.maxWidth, styles[size], className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
