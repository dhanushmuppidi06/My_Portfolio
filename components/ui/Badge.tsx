import type { ReactNode } from "react";
import styles from "./Badge.module.css";

type BadgeProps = {
  tone?: "neutral" | "accent";
  className?: string;
  children: ReactNode;
};

export default function Badge({ tone = "neutral", className = "", children }: BadgeProps) {
  return (
    <span className={[styles.badge, styles[tone], className].filter(Boolean).join(" ")}>
      {children}
    </span>
  );
}
