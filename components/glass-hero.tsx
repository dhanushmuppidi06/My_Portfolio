"use client";

import { useEffect, useRef, useState } from "react";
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
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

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
            <a className={styles.exploreBtn} href="#projects">
              View Projects
              <svg
                width="14"
                height="14"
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
            <a
              className={styles.socialLink}
              href="https://github.com/dhanushmuppidi06"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
                <path
                  d="M8 1.2a6.8 6.8 0 0 0-2.15 13.26c.34.06.47-.15.47-.33v-1.15c-1.9.41-2.3-.92-2.3-.92-.31-.79-.76-1-.76-1-.62-.43.05-.42.05-.42.69.05 1.05.71 1.05.71.61 1.05 1.6.75 1.99.57.06-.44.24-.75.43-.92-1.52-.17-3.11-.76-3.11-3.38 0-.75.27-1.36.71-1.84-.07-.17-.31-.87.07-1.82 0 0 .58-.19 1.9.7a6.55 6.55 0 0 1 3.46 0c1.32-.89 1.9-.7 1.9-.7.38.95.14 1.65.07 1.82.44.48.71 1.09.71 1.84 0 2.63-1.6 3.21-3.12 3.38.25.21.47.63.47 1.27v1.88c0 .18.13.4.48.33A6.8 6.8 0 0 0 8 1.2Z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              className={styles.socialLink}
              href="https://www.linkedin.com/in/dhanush-reddy-muppidi-74a5b82b5"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
                <path
                  d="M2.4 5.6h2.3V13H2.4V5.6Zm1.15-3.7a1.34 1.34 0 1 1 0 2.68 1.34 1.34 0 0 1 0-2.68ZM6.3 5.6h2.2v1.01h.03c.31-.58 1.06-1.2 2.18-1.2 2.33 0 2.76 1.53 2.76 3.53V13h-2.3V9.4c0-.86-.02-1.96-1.2-1.96-1.2 0-1.39.94-1.39 1.9V13H6.3V5.6Z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              className={styles.socialLink}
              href="https://www.instagram.com/dhanush_muppidi"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
                <rect x="1.6" y="1.6" width="12.8" height="12.8" rx="3.4" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="8" cy="8" r="2.9" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="11.35" cy="4.65" r="0.75" fill="currentColor" />
              </svg>
            </a>
            <a
              className={styles.socialLink}
              href={CTA_LINK}
              target="_blank"
              rel="noreferrer"
              aria-label="Email"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
                <rect x="1.6" y="3.4" width="12.8" height="9.2" rx="1.4" stroke="currentColor" strokeWidth="1.2" />
                <path d="M2.2 4.2 8 8.6l5.8-4.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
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
              <li>
                <a className={styles.navLink} href="#about">
                  About
                </a>
              </li>
              <li>
                <a className={styles.navLink} href="#skills">
                  Skills
                </a>
              </li>
              <li>
                <a className={styles.navLink} href="#projects">
                  Projects
                </a>
              </li>
              <li>
                <a className={styles.navLink} href="#experience">
                  Experience
                </a>
              </li>
              <li>
                <a className={styles.navLink} href="#achievements">
                  Achievements
                </a>
              </li>
              <li>
                <a className={styles.navLink} href="#contact">
                  Contact
                </a>
              </li>
            </ul>

            <div className={styles.navActions}>
              <button
                type="button"
                className={styles.themeToggle}
                onClick={() =>
                  setTheme((t) => (t === "light" ? "dark" : "light"))
                }
                aria-label={
                  theme === "light"
                    ? "Switch to dark mode"
                    : "Switch to light mode"
                }
              >
                {theme === "light" ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <circle cx="8" cy="8" r="3.4" stroke="currentColor" strokeWidth="1.2" />
                    <path
                      d="M8 1.2V3M8 13V14.8M14.8 8H13M3 8H1.2M12.6 3.4L11.3 4.7M4.7 11.3L3.4 12.6M12.6 12.6L11.3 11.3M4.7 4.7L3.4 3.4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M13.6 9.8A5.6 5.6 0 1 1 6.2 2.4a4.4 4.4 0 0 0 7.4 7.4Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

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
