"use client";

import { useEffect, useRef, useState } from "react";

type UseInViewOptions = IntersectionObserverInit & {
  /** Stop observing after the first reveal (default true). */
  once?: boolean;
};

/**
 * Tracks whether an element has scrolled into view.
 * Single source of truth for every reveal animation in the design system
 * (Reveal, RevealGroup, SectionHeading, SectionSubtitle, Card all use this).
 *
 * Respects prefers-reduced-motion by resolving to "in view" immediately,
 * so reduced-motion users see final-state content with no scroll dependency.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options?: UseInViewOptions
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const { once = true, threshold = 0.2, rootMargin = "0px 0px -10% 0px", ...rest } =
    options ?? {};

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin, ...rest }
    );

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [once, threshold, rootMargin]);

  return [ref, inView] as const;
}
