"use client";

import { SectionContainer } from "@/components/layout";
import { useActiveSection } from "@/hooks/useActiveSection";
import NavLink from "./NavLink";
import ThemeToggle from "./ThemeToggle";
import MobileNav from "./MobileNav";
import type { NavItem } from "@/types";
import styles from "./Navbar.module.css";

type NavbarProps = {
  brand: string;
  items: NavItem[];
};

/**
 * Standalone sticky nav for content below the Hero. Not currently
 * mounted in app/page.tsx — the Hero's own absolutely-positioned nav
 * remains the visible header for now (per "don't redesign the Hero").
 * Mount this once a second section exists and the site needs a nav
 * that persists after scrolling past the Hero.
 */
export default function Navbar({ brand, items }: NavbarProps) {
  const activeId = useActiveSection(items.map((item) => item.href));

  return (
    <header className={styles.navbar}>
      <SectionContainer>
        <div className={styles.inner}>
          <span className={styles.brand}>{brand}</span>

          <ul className={styles.links}>
            {items.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} active={activeId === item.href.slice(1)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <ThemeToggle />
            <MobileNav items={items} />
          </div>
        </div>
      </SectionContainer>
    </header>
  );
}
