# Portfolio Hero

A single full-screen hero: a high-key pale-blue portrait that reveals an
aligned liquid-glass anatomical version through a soft circular
cursor/touch mask.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Verify

```bash
npm run typecheck   # TypeScript checker
npm run build        # production build
```

On desktop, move the mouse over the hero — the mask follows the cursor
without clicking and contracts on mouse leave. On a touch device, drag a
finger across the hero — the mask follows while dragging and contracts on
release. Resize down to 320px width to confirm nothing overflows, and
enable "reduce motion" in your OS accessibility settings to confirm all
content is visible without animation.

## Structure

```
app/
  layout.tsx       Root layout, loads Albert Sans + Fragment Mono
  page.tsx          Renders <GlassHero />
  globals.css        Tailwind + base tokens + reduced-motion floor
components/
  glass-hero.tsx        The hero (client component)
  glass-hero.module.css  Scoped styles, mask, grid, entrance keyframes
public/images/
  Base_image_desktop.png
  Reveal_image_desktop.png
  Base_image_mobile.png
  Reveal_image_mobile.png
```

## Notes / assumptions

- Name and copy are drawn from the provided resume (Dhanush Muppidi, CS
  @ NIT Silchar, full-stack developer).
- The CTA link ("Let's talk" / "Explore my work") points to
  `mailto:dhanushmuppidi06@gmail.com` since no other contact link was
  supplied — swap `CTA_LINK` in `components/glass-hero.tsx` for a real
  URL (Calendly, LinkedIn, etc.) when you have one.
- `About` / `Work` / `Process` / `Experiments` nav links point to local
  anchors (`#about`, etc.) as placeholders, since this hero intentionally
  ships without those sections yet.
