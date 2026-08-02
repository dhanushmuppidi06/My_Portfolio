"use client";

import { useEffect, useRef } from "react";
import { Button, IconButton } from "@/components/ui";
import { ThemeToggle, NavLink } from "@/components/navigation";
import { socialIconMap } from "@/components/icons";
import { socialLinks } from "@/data/socials";
import { navItems } from "@/data/navigation";
import styles from "./glass-hero.module.css";

const DESKTOP_RADIUS = 235;
const MOBILE_RADIUS = 150;

const POSITION_LERP = 0.14;
const RADIUS_LERP = 0.12;

type Point = { x: number; y: number };

const CTA_LINK = "mailto:dhanushmuppidi06@gmail.com";
const NAME = "Dhanush Muppidi";

export default function GlassHero() {
  const heroRef = useRef<HTMLElement | null>(null);

  // Pointer-driven values live entirely in refs: none of this should
  // trigger a React re-render on every frame or every pointer move.
  const rawRef = useRef<Point>({ x: -999, y: -999 });
  const smoothedRef = useRef<Point>({ x: -999, y: -999 });
  const radiusRef = useRef(0);
  const targetRadiusRef = useRef(0);
  const trackingRef = useRef(false);
  const frameRef = useRef<number | null>(null);
  const reduceMotionRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotionRef.current = media.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reduceMotionRef.current = e.matches;
    };
    media.addEventListener("change", onChange);

    const tick = () => {
      const el = heroRef.current;
      if (el) {
        const posFactor = reduceMotionRef.current ? 1 : POSITION_LERP;
        const radiusFactor = reduceMotionRef.current ? 1 : RADIUS_LERP;

        const raw = rawRef.current;
        const smoothed = smoothedRef.current;

        smoothed.x += (raw.x - smoothed.x) * posFactor;
        smoothed.y += (raw.y - smoothed.y) * posFactor;
        radiusRef.current +=
          (targetRadiusRef.current - radiusRef.current) * radiusFactor;

        const radius = Math.max(radiusRef.current, 0);

        el.style.setProperty("--reveal-x", `${smoothed.x}px`);
        el.style.setProperty("--reveal-y", `${smoothed.y}px`);
        el.style.setProperty("--reveal-radius", `${radius}px`);
      }
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      media.removeEventListener("change", onChange);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const pointFromEvent = (e: React.PointerEvent<HTMLElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const p = pointFromEvent(e);
    rawRef.current = p;
    smoothedRef.current = { ...p };
    targetRadiusRef.current = DESKTOP_RADIUS;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") {
      rawRef.current = pointFromEvent(e);
      return;
    }
    if (trackingRef.current) {
      rawRef.current = pointFromEvent(e);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    targetRadiusRef.current = 0;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") return;
    trackingRef.current = true;
    if (e.currentTarget.hasPointerCapture && e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Pointer capture isn't available in every environment; safe to ignore.
      }
    }
    const p = pointFromEvent(e);
    rawRef.current = p;
    smoothedRef.current = { ...p };
    targetRadiusRef.current = MOBILE_RADIUS;
  };

  const endTouch = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") return;
    trackingRef.current = false;
    targetRadiusRef.current = 0;
    if (e.currentTarget.releasePointerCapture) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // No-op if capture was never established.
      }
    }
  };

  return (
    <main>
      <section
        ref={heroRef}
        className={styles.hero}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={endTouch}
        onPointerCancel={endTouch}
      >
        <div className={styles.layerBase} aria-hidden="true" />
        <div className={styles.layerReveal} aria-hidden="true" />

        <div className={styles.gridLayer} aria-hidden="true">
          <div className={styles.circle} />
        </div>

        <div className={styles.content}>
          <div className={styles.kickerGroup}>
            <p className={styles.kicker}>&gt;whoami_</p>
            <p className={styles.kickerSub}>
              Software Engineer • B.Tech CSE • NIT Silchar
            </p>
          </div>

          <h1 className={styles.headline}>
            <span className={styles.headlineLine}>Building</span>
            <span className={styles.headlineLine}>Scalable</span>
            <span className={`${styles.headlineLine} ${styles.accent}`}>
              Systems.
            </span>
          </h1>

          <div className={styles.bottomLeft}>
            <p className={styles.intro}>
              I build scalable full-stack applications, data-driven
              dashboards, and AI-powered solutions that solve real-world
              problems.
            </p>
            <Button
              href="#projects"
              variant="primary"
              className={styles.heroExploreEntrance}
            >
              View Projects
            </Button>
          </div>

          <div className={styles.quoteBlock}>
            <span className={styles.quoteMark} aria-hidden="true">
              &ldquo;
            </span>
            <p className={styles.tagline}>
              <span className={styles.taglineLine}>Code is not just logic —</span>
              <span className={styles.taglineLine}>it&rsquo;s designing impact.</span>
            </p>
            <span className={styles.quoteRule} aria-hidden="true" />
          </div>

          <div className={styles.socialRail}>
            {socialLinks.map((link) => {
              const Icon = socialIconMap[link.icon];
              return (
                <IconButton
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  className={styles.heroSocialEntrance}
                >
                  <Icon />
                </IconButton>
              );
            })}
          </div>
        </div>

        <header className={styles.nav}>
          <nav className={styles.navInner} aria-label="Primary">
            <a className={styles.brand} href="#top">
              <svg
                className={styles.monogram}
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <circle
                  cx="13"
                  cy="13"
                  r="12"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M7 17.5V8.5L13 14.5L19 8.5V17.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{NAME}</span>
            </a>

            <ul className={styles.navLinks}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              ))}
            </ul>

            <div className={styles.navActions}>
              <ThemeToggle />

              <a
                className={styles.cta}
                href={CTA_LINK}
                target="_blank"
                rel="noreferrer"
              >
                Let&rsquo;s talk
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </nav>
        </header>
      </section>
    </main>
  );
}
