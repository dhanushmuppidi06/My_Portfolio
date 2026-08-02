import { Card, SmallLabel, Stack } from "@/components/ui";
import type { ExperienceEntry } from "@/types";
import styles from "./TimelineCard.module.css";

type TimelineCardProps = {
  entry: ExperienceEntry;
  delay?: number;
};

export default function TimelineCard({ entry, delay = 0 }: TimelineCardProps) {
  return (
    <Card delay={delay}>
      <Stack gap="2xs">
        <SmallLabel>
          {entry.start} — {entry.end}
        </SmallLabel>
        <h3 className={styles.role}>{entry.role}</h3>
        <p className={styles.org}>{entry.org}</p>
        <p className={styles.summary}>{entry.summary}</p>
      </Stack>
    </Card>
  );
}
