import Image from "next/image";
import { SectionContainer, SectionBackdrop, Divider } from "@/components/layout";
import { SectionHeading, LargeHeading, SmallLabel, Stack } from "@/components/ui";
import { Reveal } from "@/components/animations";
import {
  aboutHeadingLines,
  aboutStory,
  aboutFacts,
  aboutClosing,
  aboutPortrait,
} from "@/data/about";
import styles from "./About.module.css";

/**
 * The emotional centerpiece of the page — a direct continuation of the
 * Hero rather than a resume. Built entirely from existing primitives:
 * SectionBackdrop (Hero's grid+circle formula), SectionHeading (Hero-matching
 * type/stagger), Reveal (scroll-triggered entrance, same easing as every
 * other section), and the same corner-tick / gridline-border / product-shot
 * shadow language ProjectShowcase already established for media.
 *
 * Layout: an asymmetric two-column editorial split (story left, portrait
 * right) that collapses to a single column on mobile, with the portrait
 * reordered above the story text so small screens still open on the image
 * — the same "lead with the visual" instinct a magazine spread uses.
 * Closes with a single Hero-scale statement (LargeHeading, used sparingly
 * per the design system's own guidance) that hands off to the sections
 * that follow.
 */
export default function About() {
  return (
    <section className={`section ${styles.section}`} id="about">
      <SectionBackdrop circleAlign="left" />
      <SectionContainer size="wide" className={styles.content}>
        <Stack gap="xl">
          <SectionHeading eyebrow="> about_" lines={aboutHeadingLines} accentIndex={1} />

          <div className={styles.split}>
            <Stack gap="lg" className={styles.storyColumn}>
              <Stack gap="md" className={styles.paragraphs}>
                {aboutStory.map((paragraph, i) => (
                  <Reveal as="div" key={paragraph.slice(0, 24)} delay={i * 0.08}>
                    <p className={styles.paragraph}>{paragraph}</p>
                  </Reveal>
                ))}
              </Stack>

              <Divider />

              <Reveal as="div" delay={0.1}>
                <dl className={styles.facts}>
                  {aboutFacts.map((fact) => (
                    <div className={styles.factRow} key={fact.label}>
                      <dt>
                        <SmallLabel className={styles.factLabel}>{fact.label}</SmallLabel>
                      </dt>
                      <dd className={styles.factValue}>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </Stack>

            <Reveal
              as="div"
              variant="scaleIn"
              delay={0.15}
              duration={1}
              className={styles.portraitColumn}
            >
              <figure className={styles.portraitFigure}>
                <div className={styles.portraitFrame}>
                  <span className={styles.plate} aria-hidden="true">
                    fig. 01
                  </span>
                  <Image
                    src={aboutPortrait.src}
                    alt={aboutPortrait.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className={styles.portraitImage}
                  />
                  <span className={styles.cornerTick} data-corner="tl" aria-hidden="true" />
                  <span className={styles.cornerTick} data-corner="br" aria-hidden="true" />
                </div>
                <figcaption className={styles.portraitCaption}>
                  {aboutPortrait.caption}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <Reveal as="div" delay={0.1} className={styles.closingWrap}>
            <LargeHeading as="h3" accent>
              {aboutClosing}
            </LargeHeading>
          </Reveal>
        </Stack>
      </SectionContainer>

      <div className={styles.transitionCueWrap} aria-hidden="true">
        <Reveal as="div" delay={0.3} className={styles.transitionCue}>
          <a href="#projects" className={styles.transitionLink} tabIndex={-1}>
            <span className={styles.transitionLine} />
            <svg
              width="13"
              height="13"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M7 1.5v9.5M7 11l-3.5-3.5M7 11l3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
