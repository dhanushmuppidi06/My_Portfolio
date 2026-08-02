"use client";

import type { ReactNode } from "react";
import Reveal from "./Reveal";

type CommonProps = {
  as?: "div" | "section" | "span" | "li";
  delay?: number;
  duration?: number;
  className?: string;
  children: ReactNode;
};

/** Opacity-only reveal, no movement. Alias for <Reveal variant="fadeIn">. */
export function Fade(props: CommonProps) {
  return <Reveal {...props} variant="fadeIn" />;
}

type SlideProps = CommonProps & {
  /** "up" uses the Hero's small offset (14px, e.g. body copy). "up-large" uses its headline offset (22px). */
  direction?: "up" | "up-large";
};

/** Directional slide-up reveal. Alias for <Reveal variant="fadeUp" | "lineUp">. */
export function Slide({ direction = "up", ...rest }: SlideProps) {
  return <Reveal {...rest} variant={direction === "up-large" ? "lineUp" : "fadeUp"} />;
}

/** Subtle scale-in reveal, matches the Hero's portrait entrance. Alias for <Reveal variant="scaleIn">. */
export function Scale(props: CommonProps) {
  return <Reveal {...props} variant="scaleIn" />;
}
