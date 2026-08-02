import styles from "./SmallLabel.module.css";

type SmallLabelProps = {
  children: React.ReactNode;
  tone?: "ink" | "accent";
  className?: string;
};

/** Plain mono/uppercase label — same type treatment as the Hero's kicker, without a border (that's Badge). */
export default function SmallLabel({ children, tone = "ink", className = "" }: SmallLabelProps) {
  return (
    <span className={[styles.label, styles[tone], className].filter(Boolean).join(" ")}>
      {children}
    </span>
  );
}
