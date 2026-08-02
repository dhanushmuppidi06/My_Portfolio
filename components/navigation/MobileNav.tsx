"use client";

import { useState } from "react";
import { IconButton } from "@/components/ui";
import NavLink from "./NavLink";
import type { NavItem } from "@/types";
import styles from "./MobileNav.module.css";

type MobileNavProps = {
  items: NavItem[];
};

export default function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.wrap}>
      <IconButton
        variant="outline"
        className={styles.trigger}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
          {open ? (
            <path
              d="M3 3L13 13M13 3L3 13"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          )}
        </svg>
      </IconButton>

      <ul id="mobile-nav-panel" className={[styles.panel, open ? styles.open : ""].join(" ")}>
        {items.map((item) => (
          <li key={item.href}>
            <NavLink href={item.href} className={styles.panelLink} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
