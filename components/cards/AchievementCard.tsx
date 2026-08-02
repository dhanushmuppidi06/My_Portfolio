import { Card, SmallLabel, Stack } from "@/components/ui";
import type { Achievement } from "@/types";
import styles from "./AchievementCard.module.css";

type AchievementCardProps = {
  achievement: Achievement;
  delay?: number;
};

export default function AchievementCard({ achievement, delay = 0 }: AchievementCardProps) {
  return (
    <Card delay={delay}>
      <Stack gap="2xs">
        {achievement.date && <SmallLabel>{achievement.date}</SmallLabel>}
        <h3 className={styles.title}>{achievement.title}</h3>
        <p className={styles.description}>{achievement.description}</p>
      </Stack>
    </Card>
  );
}
