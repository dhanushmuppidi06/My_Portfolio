import type { JSX } from "react";

type CoverProps = { className?: string };

/**
 * These are intentionally abstract line-art covers, not screenshots —
 * none of the three uploaded projects (codeastra-2026, Smart Campus
 * Navigation System, Vendor Performance Analysis) contained finished
 * screenshots. Each cover is themed to its project and built only from
 * --paper / --ink / --accent / --gridline, so it matches the Hero
 * exactly and needs zero new tokens.
 */

/** codeastra-2026: podium + terminal brackets, for the hackathon platform. */
export function CodeAstraCover({ className }: CoverProps) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true" focusable="false">
      <rect width="400" height="260" fill="var(--paper)" />
      <g opacity="0.5" stroke="var(--gridline)" strokeWidth="1">
        <line x1="0" y1="65" x2="400" y2="65" />
        <line x1="0" y1="130" x2="400" y2="130" />
        <line x1="0" y1="195" x2="400" y2="195" />
        <line x1="100" y1="0" x2="100" y2="260" />
        <line x1="200" y1="0" x2="200" y2="260" />
        <line x1="300" y1="0" x2="300" y2="260" />
      </g>
      <text
        x="60"
        y="118"
        fontFamily="var(--font-fragment-mono)"
        fontSize="34"
        fill="var(--gridline)"
      >
        {"<"}
      </text>
      <text
        x="310"
        y="118"
        fontFamily="var(--font-fragment-mono)"
        fontSize="34"
        fill="var(--gridline)"
      >
        {"/>"}
      </text>
      <g transform="translate(200 148)">
        <rect x="-70" y="-4" width="46" height="34" fill="var(--ink)" opacity="0.85" />
        <rect x="-18" y="-26" width="46" height="56" fill="var(--accent)" />
        <rect x="34" y="10" width="46" height="20" fill="var(--ink)" opacity="0.55" />
      </g>
      <circle cx="200" cy="70" r="5" fill="var(--accent)" />
    </svg>
  );
}

/** Smart Campus Navigation: map pin + route line over a grid, for the digital-twin nav app. */
export function CampusNavCover({ className }: CoverProps) {
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true" focusable="false">
      <rect width="400" height="260" fill="var(--paper)" />
      <g opacity="0.5" stroke="var(--gridline)" strokeWidth="1">
        <line x1="0" y1="65" x2="400" y2="65" />
        <line x1="0" y1="130" x2="400" y2="130" />
        <line x1="0" y1="195" x2="400" y2="195" />
        <line x1="100" y1="0" x2="100" y2="260" />
        <line x1="200" y1="0" x2="200" y2="260" />
        <line x1="300" y1="0" x2="300" y2="260" />
      </g>
      <path
        d="M50 210 C 110 150, 150 190, 200 130 S 300 90, 350 60"
        fill="none"
        stroke="var(--ink)"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeDasharray="2 10"
        strokeLinecap="round"
      />
      <circle cx="50" cy="210" r="5" fill="var(--ink)" opacity="0.5" />
      <g transform="translate(350 60)">
        <path
          d="M0 -34C15 -34 27 -22 27 -8 27 12 0 34 0 34S-27 12 -27 -8C-27 -22 -15 -34 0 -34Z"
          fill="var(--accent)"
        />
        <circle cx="0" cy="-8" r="9" fill="var(--paper)" />
      </g>
    </svg>
  );
}

/** Vendor Performance Analysis: bar chart + trend line, for the SQL/Python/Power BI analytics project. */
export function VendorAnalyticsCover({ className }: CoverProps) {
  const bars = [40, 78, 55, 96, 70, 110];
  return (
    <svg viewBox="0 0 400 260" className={className} aria-hidden="true" focusable="false">
      <rect width="400" height="260" fill="var(--paper)" />
      <g opacity="0.5" stroke="var(--gridline)" strokeWidth="1">
        <line x1="0" y1="65" x2="400" y2="65" />
        <line x1="0" y1="130" x2="400" y2="130" />
        <line x1="0" y1="195" x2="400" y2="195" />
      </g>
      <g transform="translate(70 210)">
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 44}
            y={-h}
            width="24"
            height={h}
            fill={i === 3 ? "var(--accent)" : "var(--ink)"}
            opacity={i === 3 ? 1 : 0.28}
          />
        ))}
        <polyline
          points={bars.map((h, i) => `${i * 44 + 12},${-h - 14}`).join(" ")}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}

export const projectCoverMap: Record<string, (props: CoverProps) => JSX.Element> = {
  "codeastra-2026": CodeAstraCover,
  "smart-campus-navigation": CampusNavCover,
  "vendor-performance-analysis": VendorAnalyticsCover,
};
