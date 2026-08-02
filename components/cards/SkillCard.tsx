import { Card, SmallLabel } from "@/components/ui";
import type { Skill } from "@/types";
import styles from "./SkillCard.module.css";

type SkillCardProps = {
  skill: Skill;
  delay?: number;
};

export default function SkillCard({ skill, delay = 0 }: SkillCardProps) {
  return (
    <Card delay={delay}>
      <SmallLabel tone="accent">{skill.category}</SmallLabel>
      <p className={styles.name}>{skill.name}</p>
    </Card>
  );
}
