import type { AboutFact } from "@/types";

/** Two-line editorial heading for the About section's <SectionHeading>. */
export const aboutHeadingLines = ["Most ideas start broken.", "I stay until they aren't."];

/**
 * Short editorial paragraphs — not one long biography block. Each renders
 * as its own staggered <Reveal>, mirroring the Hero's per-line entrance.
 */
export const aboutStory: string[] = [
  "I study Computer Science at NIT Silchar, and most of my time outside class goes into building things — event platforms, dashboards, and small AI-assisted tools that actually get used.",
  "My focus sits across full-stack development and data — platforms for live events and campus navigation, dashboards that turn raw numbers into decisions worth acting on.",
  "Lately that's meant building AI directly into products — a campus assistant that actually answers questions, not a chatbot bolted on for the sake of having one.",
  "What keeps me building is simple — a working system, however small, that made something easier. That's usually reason enough to start the next one.",
];

export const aboutFacts: AboutFact[] = [
  { label: "Education", value: "B.Tech, Computer Science — NIT Silchar" },
  { label: "Focus Areas", value: "Full-Stack Development, Data Analytics, AI" },
  { label: "Open To", value: "Internships & Full-Time SDE Roles" },
  { label: "Current Goal", value: "Building software that solves real problems" },
];

/** Large, Hero-scale closing statement — the section's emotional peak, handing off to the work that follows. */
export const aboutClosing = "I'd rather show you than tell you.";

export const aboutPortrait = {
  src: "/images/about/portrait.jpg",
  alt: "Portrait of Dhanush Muppidi",
  caption: "The person behind every system.",
};

