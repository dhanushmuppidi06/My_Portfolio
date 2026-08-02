import styles from "./Divider.module.css";

type DividerProps = {
  className?: string;
};

/** Thin horizontal rule, same color as the Hero's grid lines and card/badge borders. */
export default function Divider({ className = "" }: DividerProps) {
  return <hr className={[styles.divider, className].filter(Boolean).join(" ")} />;
}
