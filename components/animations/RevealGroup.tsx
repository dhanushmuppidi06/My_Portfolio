"use client";

import { Children, type ReactNode } from "react";
import Reveal, { type RevealVariant } from "./Reveal";

type RevealGroupProps = {
  /** Seconds between each child's reveal (mirrors the Hero's ~0.08–0.12s stagger). */
  stagger?: number;
  variant?: RevealVariant;
  as?: "div" | "ul";
  itemAs?: "div" | "li";
  className?: string;
  children: ReactNode;
};

/**
 * Wraps a list of children (cards, badges, nav items) so each one reveals
 * in sequence instead of all at once — the same stagger pattern as the
 * Hero's headlineLine / taglineLine / socialLink nth-child delays.
 *
 * Usage: <RevealGroup itemAs="li" as="ul">{items.map(...)}</RevealGroup>
 */
export default function RevealGroup({
  stagger = 0.08,
  variant = "fadeUp",
  as = "div",
  itemAs = "div",
  className = "",
  children,
}: RevealGroupProps) {
  const items = Children.toArray(children);
  const Tag = as;

  return (
    <Tag className={className}>
      {items.map((child, i) => (
        <Reveal key={i} as={itemAs} variant={variant} delay={i * stagger}>
          {child}
        </Reveal>
      ))}
    </Tag>
  );
}
