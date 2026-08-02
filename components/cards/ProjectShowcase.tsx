"use client";

import type { ReactNode, MouseEvent, Ref } from "react";
import { useRef, useState } from "react";
import Image from "next/image";
import { useInView } from "@/hooks/useInView";
import { Stack, Button, IconButton, Badge } from "@/components/ui";
import { TechStackPill } from "@/components/icons";
import type { Project } from "@/types";
import styles from "./ProjectShowcase.module.css";

type ProjectShowcaseProps = {
  project: Project;
  /** SVG/illustration rendered in the media area when project.image isn't set. */
  cover?: ReactNode;
  /** Position in the list — drives the mono index numeral (01, 02, ...). */
  index: number;
  /** First project gets the full-bleed hero-style treatment; the rest use the compact asymmetric two-column layout. */
  featured?: boolean;
  /** Flips image/content order in the compact layout, for editorial alternation. */
  reverse?: boolean;
  /** Cap how many tech pills show before collapsing into "+N". */
  maxTech?: number;
  /** Seconds before this item's entrance reveal starts, once in view. */
  delay?: number;
};

/** Same subtle parallax technique already used by ProjectCard — plain state + CSS
 * transition, no new animation library. Kept local since the featured/compact
 * markup differs enough that sharing the ref logic isn't worth a shared hook. */
const PARALLAX_RANGE = 10;

function ArrowUpRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H4.5M10.5 3.5V9.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M8 1.2a6.8 6.8 0 0 0-2.15 13.26c.34.06.47-.15.47-.33v-1.15c-1.9.41-2.3-.92-2.3-.92-.31-.79-.76-1-.76-1-.62-.43.05-.42.05-.42.69.05 1.05.71 1.05.71.61 1.05 1.6.75 1.99.57.06-.44.24-.75.43-.92-1.52-.17-3.11-.76-3.11-3.38 0-.75.27-1.36.71-1.84-.07-.17-.31-.87.07-1.82 0 0 .58-.19 1.9.7a6.55 6.55 0 0 1 3.46 0c1.32-.89 1.9-.7 1.9-.7.38.95.14 1.65.07 1.82.44.48.71 1.09.71 1.84 0 2.63-1.6 3.21-3.12 3.38.25.21.47.63.47 1.27v1.88c0 .18.13.4.48.33A6.8 6.8 0 0 0 8 1.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ProjectShowcase({
  project,
  cover,
  index,
  featured = false,
  reverse = false,
  maxTech = 4,
  delay = 0,
}: ProjectShowcaseProps) {
  const [ref, inView] = useInView<HTMLElement>();
  const mediaRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const shownTech = project.tech.slice(0, maxTech);
  const hiddenCount = project.tech.length - shownTech.length;
  const number = String(index + 1).padStart(2, "0");

  // The whole screenshot (and the title) open the project's primary link —
  // live demo first, repo as a fallback — so the card is clickable beyond
  // just the small action buttons, without changing the layout or data shape.
  const primaryHref = project.href ?? project.repoHref;
  const primaryLabel = project.href ? "View live demo" : "View repository";

  function handleMouseEnter() {
    setHovering(true);
  }

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const node = mediaRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relX * PARALLAX_RANGE * -1, y: relY * PARALLAX_RANGE * -1 });
  }

  function handleMouseLeave() {
    setHovering(false);
    setTilt({ x: 0, y: 0 });
  }

  const mediaTransform = hovering
    ? `scale(1.045) translate(${tilt.x}px, ${tilt.y}px)`
    : "scale(1) translate(0, 0)";

  const frameContent = (
    <div className={styles.mediaFrame}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes={featured ? "100vw" : "(max-width: 900px) 100vw, 56vw"}
          className={styles.image}
          style={{ transform: mediaTransform }}
          priority={featured}
        />
      ) : (
        <div className={styles.coverWrap} aria-hidden="true" style={{ transform: mediaTransform }}>
          {cover}
        </div>
      )}
      <div className={styles.mediaScrim} aria-hidden="true" />
      <span className={styles.cornerTick} aria-hidden="true" data-corner="tl" />
      <span className={styles.cornerTick} aria-hidden="true" data-corner="br" />
      {primaryHref && (
        <span className={styles.arrowBadge} aria-hidden="true">
          <ArrowUpRight />
        </span>
      )}
    </div>
  );

  const media = primaryHref ? (
    <a
      ref={mediaRef as unknown as Ref<HTMLAnchorElement>}
      href={primaryHref}
      target="_blank"
      rel="noreferrer"
      className={styles.media}
      aria-label={`${primaryLabel} — ${project.title}`}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {frameContent}
    </a>
  ) : (
    <div
      ref={mediaRef as unknown as Ref<HTMLDivElement>}
      className={styles.media}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {frameContent}
    </div>
  );

  const titleEl = <h3 className={styles.title}>{project.title}</h3>;

  const body = (
    <Stack gap={featured ? "md" : "sm"} className={styles.body}>
      <Stack gap={featured ? "xs" : "3xs"}>
        <Stack direction="row" align="center" className={styles.titleRow}>
          {primaryHref ? (
            <a href={primaryHref} target="_blank" rel="noreferrer" className={styles.titleLink}>
              {titleEl}
            </a>
          ) : (
            titleEl
          )}
          {project.highlight && (
            <Badge tone="accent" className={styles.highlight}>
              {project.highlight}
            </Badge>
          )}
        </Stack>
        <p
          className={[styles.description, !featured ? styles.descriptionCompact : ""]
            .filter(Boolean)
            .join(" ")}
        >
          {project.description}
        </p>
      </Stack>

      <Stack direction="row" gap="2xs" className={styles.techRow}>
        {shownTech.map((tech) => (
          <TechStackPill key={tech}>{tech}</TechStackPill>
        ))}
        {hiddenCount > 0 && <TechStackPill>+{hiddenCount} more</TechStackPill>}
      </Stack>

      <Stack direction="row" gap="2xs" align="center" className={styles.actions}>
        {project.repoHref && (
          <IconButton
            variant="outline"
            href={project.repoHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} on GitHub`}
          >
            <GitHubMark />
          </IconButton>
        )}
        {project.href && (
          <Button href={project.href} variant="secondary" target="_blank" rel="noreferrer">
            Live Demo
          </Button>
        )}
      </Stack>
    </Stack>
  );

  return (
    <article
      ref={ref}
      className={[
        styles.item,
        featured ? styles.featured : styles.compact,
        reverse ? styles.reverse : "",
        inView ? styles.inView : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ transitionDelay: `${delay}s` }}
    >
      <span className={styles.number} aria-hidden="true">
        {number}
      </span>
      {media}
      {body}
    </article>
  );
}
