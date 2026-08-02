"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of whichever section (from the given list of hrefs like
 * "#about") is currently most in view. Used by NavLink to highlight the
 * active item. Returns null until sections with matching ids exist on
 * the page — safe to use before any sections are built.
 */
export function useActiveSection(hrefs: string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const ids = hrefs.filter((h) => h.startsWith("#")).map((h) => h.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hrefs]);

  return activeId;
}
