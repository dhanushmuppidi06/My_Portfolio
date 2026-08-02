import type { ReactNode } from "react";
import MaxWidth from "./MaxWidth";
import styles from "./SectionContainer.module.css";

type SectionContainerProps = {
  as?: "div" | "section" | "article";
  size?: "default" | "narrow" | "wide";
  className?: string;
  children: ReactNode;
};

/** MaxWidth + the Hero's horizontal inset (max(5.6vw, 2rem)). The standard wrapper for section content. */
export default function SectionContainer({
  as = "div",
  size = "default",
  className = "",
  children,
}: SectionContainerProps) {
  return (
    <MaxWidth as={as} size={size} className={[styles.inset, className].filter(Boolean).join(" ")}>
      {children}
    </MaxWidth>
  );
}
