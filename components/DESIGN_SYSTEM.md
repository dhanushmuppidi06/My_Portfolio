# Design system — v2 architecture

Source of truth for tokens: `components/hero/glass-hero.tsx` / `.module.css`.
Everything below is organized by domain rather than dumped in one folder.

## Folder map

```
components/
  hero/         glass-hero.tsx (unchanged behavior, now consumes shared theme/nav pieces)
  layout/       SectionContainer, MaxWidth, Grid, Divider, SectionBackdrop
                (SectionBackdrop reuses the Hero's exact grid+circle formula for
                sections that want its ambient visual language, e.g. Featured Projects)
  ui/           atomic primitives: SectionHeading, SectionSubtitle/SectionDescription,
                LargeHeading, SmallLabel, Button, IconButton, Card, Badge, Stack
  cards/        ProjectCard, SkillCard, TimelineCard, AchievementCard, ContactCard
                (all composed from ui/Card — no duplicated card CSS)
  navigation/   Navbar, MobileNav, ThemeToggle, NavLink
  animations/   Reveal (motion wrapper), RevealGroup (stagger), Fade/Slide/Scale
                (semantic aliases over Reveal's variant prop — no separate logic)
  icons/        SocialIcons (raw icon set), SocialLinks (data-driven), TechStackPill
  utility/      ScrollProgressBar, ScrollToTop
data/           projects.ts, skills.ts, experience.ts, achievements.ts (typed, empty —
                populate when building those sections), socials.ts, navigation.ts (real data)
hooks/          useInView, useTheme, useActiveSection, useScrollProgress
lib/theme.tsx   ThemeProvider + context (wraps the app in app/layout.tsx)
types/index.ts  NavItem, SocialLink, Project, Skill, ExperienceEntry, Achievement
```

## Tokens (`app/globals.css`)

| Token | Value | Used for |
|---|---|---|
| `--paper` / `--ink` / `--accent` / `--gridline` | theme-aware | bg / text / highlight / hairline borders |
| `--ease-primary` | `cubic-bezier(0.16,1,0.3,1)` | every transition/animation |
| `--space-section-x` | `max(5.6vw, 2rem)` | horizontal inset (SectionContainer) |
| `--space-section-y` | `clamp(5rem, 9vw, 8rem)` | vertical rhythm between sections |
| `--space-3xs … --space-2xl` | `0.4rem → 8rem` | Stack gaps, custom spacing |
| `--radius-pill` / `--radius-card` | `999px` / `1.25rem` | buttons/badges / cards |

## Theme system

`lib/theme.tsx` exports `ThemeProvider` (mounted once in `app/layout.tsx`) and `useTheme()`
(re-exported from `hooks/useTheme.ts`). State: `{ theme, setTheme, toggleTheme }`, persisted
to `localStorage`. The Hero now reads this instead of owning local state, so any component
anywhere in the tree can read or toggle theme — e.g. `ThemeToggle` and the future `Navbar`.

Default behavior is intentionally identical to the old Hero-local implementation
(starts `"light"`, applies via `useEffect` → `document.documentElement.dataset.theme`)
so this refactor is zero-visual-diff. localStorage restoration is an added enhancement,
applied post-mount the same way the original effect was.

## What the Hero now reuses (verified pixel-identical)

- `<ThemeToggle />` — replaces the inline toggle button. IconButton's `solid` variant.
- `<NavLink>` — replaces the 6 hardcoded nav `<a>` tags, driven by `data/navigation.ts`.
- `<IconButton variant="outline">` — replaces the 4 hardcoded social `<a>` tags, driven by
  `data/socials.ts` + `socialIconMap`. Entrance animation (`opacity:0` + `fadeUp` + delay)
  is preserved via a small Hero-scoped `.heroSocialEntrance` class, since per-instance
  mount delays are Hero-specific timing, not a reusable design-system concern.
- `<Button variant="primary">` — replaces "View Projects". Same treatment, `.heroExploreEntrance`
  carries its entrance delay the same way.

**Deliberately NOT swapped:** the nav's "Let's talk" CTA. Its typography (mono, uppercase,
0.78rem, smaller icon) is genuinely different from `Button`'s style (Albert Sans, 0.95rem) —
they only coincidentally share an ink-black background. Forcing them into one component would
have changed the CTA's appearance, so it keeps its own markup/CSS in `glass-hero.module.css`.

## Navbar / MobileNav — built, not yet mounted

`components/navigation/Navbar.tsx` is a complete sticky nav (brand, `NavLink` list,
`ThemeToggle`, `MobileNav` drawer, active-section highlighting via `useActiveSection`).
It is **not** rendered in `app/page.tsx` yet — the Hero's own overlay nav remains the
visible header, per "don't redesign the Hero." Mount `<Navbar>` once a second section
exists below the Hero and the page needs a nav that persists after scrolling past it.

## Pattern for a new section

```tsx
import { SectionContainer, Grid } from "@/components/layout";
import { SectionHeading, SectionSubtitle, Stack } from "@/components/ui";
import { RevealGroup } from "@/components/animations";
import { ProjectCard } from "@/components/cards";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <SectionContainer>
        <Stack gap="lg">
          <SectionHeading eyebrow="> projects_" lines={["Selected", "work."]} accentIndex={1} />
          <SectionSubtitle>Supporting sentence.</SectionSubtitle>
          <Grid columns={3}>
            <RevealGroup>
              {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </RevealGroup>
          </Grid>
        </Stack>
      </SectionContainer>
    </section>
  );
}
```

## Rules for future sections

1. Don't hardcode colors — always `var(--paper|ink|accent|gridline)`.
2. Don't hardcode the horizontal inset — use `SectionContainer`.
3. Don't write new `@keyframes` — compose `Reveal`/`Fade`/`Slide`/`Scale`/`RevealGroup`.
4. New button styles are new **variants** on `Button`/`IconButton`, not new components —
   unless, like the nav CTA, the typography is genuinely different, not just the color.
5. Content goes in `data/*.ts` behind the `types/index.ts` shapes, not hardcoded in JSX.
