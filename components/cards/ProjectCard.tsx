"use client";

import type { ReactNode, MouseEvent } from "react";
import { useRef, useState } from "react";
import Image from "next/image";
import { Card, Stack, Button, IconButton } from "@/components/ui";
import { TechStackPill } from "@/components/icons";
import type { Project } from "@/types";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
  /** SVG/illustration rendered in the media area when project.image isn't set. */
  cover?: ReactNode;
  /** Cap how many tech pills show before collapsing into "+N". */
  maxTech?: number;
  delay?: number;
};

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

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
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

/** Max travel distance for the image parallax, in px - deliberately subtle. */
const PARALLAX_RANGE = 8;

export default function ProjectCard({ project, cover, maxTech = 4, delay = 0 }: ProjectCardProps) {
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const shownTech = project.tech.slice(0, maxTech);
  const hiddenCount = project.tech.length - shownTech.length;

  function handleMouseEnter() {
    setHovering(true);
  }

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const node = mediaRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relX * PARALLAX_RANGE * -1, y: relY * PARALLAX_RANGE * -1 });
  }

  function handleMouseLeave() {
    setHovering(false);
    setTilt({ x: 0, y: 0 });
  }

  const mediaTransform = hovering
    ? `scale(1.08) translate(${tilt.x}px, ${tilt.y}px)`
    : "scale(1) translate(0, 0)";

  return (
    <Card delay={delay} padding="none" radius="large" className={styles.card}>
      <div
        ref={mediaRef}
        className={styles.media}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={styles.image}
            style={{ transform: mediaTransform }}
          />
        ) : (
          <div className={styles.coverWrap} aria-hidden="true" style={{ transform: mediaTransform }}>
            {cover}
          </div>
        )}
        <div className={styles.mediaScrim} aria-hidden="true" />
        <span className={styles.arrowBadge} aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>

      <Stack gap="sm" className={styles.body}>
        <Stack direction="row" align="center" className={styles.titleRow}>
          <h3 className={styles.title}>{project.title}</h3>
          {project.highlight && <span className={styles.highlight}>{project.highlight}</span>}
        </Stack>

        <p className={styles.description}>{project.description}</p>

        <Stack direction="row" gap="2xs">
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
    </Card>
  );
}
