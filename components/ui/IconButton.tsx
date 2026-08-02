import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import styles from "./IconButton.module.css";

type BaseProps = {
  /** solid = filled circle (matches Hero's themeToggle). outline = bordered circle (matches Hero's socialLink). */
  variant?: "solid" | "outline";
  "aria-label": string;
  children: ReactNode;
  className?: string;
};

type LinkProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & { href: string };
type ButtonElProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & { href?: undefined };
type IconButtonProps = LinkProps | ButtonElProps;

export default function IconButton({
  variant = "outline",
  className = "",
  children,
  href,
  ...rest
}: IconButtonProps) {
  const classes = [styles.iconBtn, styles[variant], className].filter(Boolean).join(" ");

  if (href) {
    return (
      <a className={classes} href={href} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} type="button" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
