import styles from "./SectionBackdrop.module.css";

type SectionBackdropProps = {
  /** Which side the faint circle sits toward - mirrors the Hero's left-anchored circle. */
  circleAlign?: "left" | "right";
};

/**
 * Ambient background layer: the Hero's exact technical grid pattern +
 * outline circle (same --gridline token, same repeating-linear-gradient
 * formula), plus a very soft --accent radial glow. No new colors — this
 * is the Hero's own visual language, reused at section scale instead of
 * full-bleed. Render as the first child of a `position: relative` section.
 */
export default function SectionBackdrop({ circleAlign = "left" }: SectionBackdropProps) {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.gridLayer} />
      <div className={[styles.circle, styles[circleAlign]].join(" ")} />
      <div className={styles.glow} />
    </div>
  );
}
