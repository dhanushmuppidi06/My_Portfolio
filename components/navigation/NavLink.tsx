"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import styles from "./NavLink.module.css";

type NavLinkProps = {
  href: string;
  active?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

/** Same markup/underline-on-hover treatment as the Hero's original .navLink. Pass `active` once a page uses useActiveSection. */
export default function NavLink({ href, active = false, children, className = "", ...rest }: NavLinkProps) {
  return (
    <a
      className={[styles.navLink, active ? styles.active : "", className].filter(Boolean).join(" ")}
      href={href}
      {...rest}
    >
      {children}
    </a>
  );
}
