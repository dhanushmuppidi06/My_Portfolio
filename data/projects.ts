import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "codeastra-2026",
    title: "CodeAstra 2026",
    description:
      "A hackathon management platform for NIT Silchar's flagship coding competition — real-time team tracking, submissions, and admin controls.",
    tech: ["React", "TypeScript", "Firebase", "Tailwind CSS", "Framer Motion", "Vite"],
    highlight: "3-round competition, live results",
    href: "https://codeastra2026-web.web.app",
    repoHref: "https://github.com/dhanushmuppidi06/Code_Astra_Hackathon_platform",
    image: "/images/projects/codeastra.jpg",
  },
  {
    slug: "smart-campus-navigation",
    title: "Smart Campus Navigation System",
    description:
      "An AI-powered digital twin for campus navigation — interactive maps, multi-mode routing, and a Gemini-powered campus assistant.",
    tech: ["React", "TypeScript", "Leaflet", "Gemini AI", "Node.js", "Tailwind CSS"],
    highlight: "54 IIT/NIT campuses mapped",
    repoHref: "https://github.com/dhanushmuppidi06/ai-campus-navigation",
    image: "/images/projects/campus-nav.jpg",
  },
  {
    slug: "vendor-performance-analysis",
    title: "Vendor Performance Analysis",
    description:
      "An end-to-end analytics pipeline — SQL ingestion, exploratory analysis in Python, and a Power BI dashboard surfacing profit margin and stock turnover.",
    tech: ["Python", "Pandas", "SQL", "Power BI", "Jupyter"],
    highlight: "$441M+ in vendor sales analyzed",
    repoHref: "https://github.com/dhanushmuppidi06/Vendor-Performance-Analytics",
    image: "/images/projects/vendor-performance.jpg",
  },
];
