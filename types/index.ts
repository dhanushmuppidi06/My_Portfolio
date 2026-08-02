export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "instagram" | "email";
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  /** Short, concrete impact metric or highlight (e.g. "54 campuses mapped"). */
  highlight?: string;
  href?: string;
  repoHref?: string;
  image?: string;
};

export type Skill = {
  name: string;
  category: string;
  level?: "learning" | "proficient" | "advanced";
};

export type ExperienceEntry = {
  role: string;
  org: string;
  start: string;
  end: string;
  summary: string;
};

export type Achievement = {
  title: string;
  description: string;
  date?: string;
};

/** A single label/value pair in the About section's quick-facts list. */
export type AboutFact = {
  label: string;
  value: string;
};
