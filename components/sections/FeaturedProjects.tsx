import { Fragment } from "react";
import { SectionContainer, SectionBackdrop, Divider } from "@/components/layout";
import { SectionHeading, SectionSubtitle, Stack, Button } from "@/components/ui";
import { ProjectShowcase, projectCoverMap } from "@/components/cards";
import { projects } from "@/data/projects";
import { socialLinks } from "@/data/socials";
import styles from "./FeaturedProjects.module.css";

/**
 * Editorial case-study layout, built entirely from existing primitives —
 * SectionContainer (Hero-matching inset, "wide" size for room to breathe),
 * SectionBackdrop (Hero's grid+circle formula), SectionHeading/SectionSubtitle
 * (Hero-matching type), Stack + Divider for rhythm, ProjectShowcase for each
 * case study. No new animation library: ProjectShowcase's reveal and hover
 * treatments run on the same useInView + CSS-transition architecture as the
 * rest of the design system.
 *
 * The first project renders full-bleed/"featured" (larger, hero-style image,
 * split two-column body); the rest render in the compact two-column layout,
 * alternating sides, with a 2-line description clamp and fewer tech pills so
 * the section stays scannable instead of every project reading as a full page.
 *
 * The closing "View All Projects" link reuses the existing GitHub entry from
 * data/socials.ts (same source the Hero's social rail reads from) rather than
 * hardcoding a new URL.
 */
export default function FeaturedProjects() {
  const githubHref = socialLinks.find((link) => link.icon === "github")?.href;

  return (
    <section className={`section ${styles.section}`} id="projects">
      <SectionBackdrop circleAlign="right" />
      <SectionContainer size="wide" className={styles.content}>
        <Stack gap="xl">
          <Stack gap="sm" align="start">
            <SectionHeading
              eyebrow="> featured_"
              lines={["Selected", "Work."]}
              accentIndex={1}
            />
            <SectionSubtitle maxWidth="34rem">
              Three projects I&rsquo;m proudest of — spanning full-stack platforms,
              AI-assisted tools, and data analysis.
            </SectionSubtitle>
          </Stack>

          <Stack gap="xl" className={styles.list}>
            {projects.map((project, i) => {
              const Cover = projectCoverMap[project.slug];
              const featured = i === 0;
              const reverse = i > 0 && i % 2 === 0;

              return (
                <Fragment key={project.slug}>
                  {i > 0 && <Divider />}
                  <ProjectShowcase
                    project={project}
                    cover={Cover ? <Cover /> : undefined}
                    index={i}
                    featured={featured}
                    reverse={reverse}
                    maxTech={featured ? 4 : 3}
                    delay={featured ? 0 : 0.08}
                  />
                </Fragment>
              );
            })}
          </Stack>

          {githubHref && (
            <>
              <Divider />
              <Stack align="center" gap="sm" className={styles.viewAll}>
                <p className={styles.viewAllText}>Or see everything else I&rsquo;ve built.</p>
                <Button href={githubHref} variant="secondary" target="_blank" rel="noreferrer">
                  View All Projects
                </Button>
              </Stack>
            </>
          )}
        </Stack>
      </SectionContainer>
    </section>
  );
}
