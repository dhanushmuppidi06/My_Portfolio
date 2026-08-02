import type { ReactNode } from "react";
import { Card, Stack, Button } from "@/components/ui";
import styles from "./ContactCard.module.css";

type ContactCardProps = {
  label: string;
  title: string;
  description?: ReactNode;
  href: string;
  ctaLabel?: string;
  delay?: number;
};

export default function ContactCard({
  label,
  title,
  description,
  href,
  ctaLabel = "Get in touch",
  delay = 0,
}: ContactCardProps) {
  return (
    <Card delay={delay}>
      <Stack gap="sm">
        <span className={styles.label}>{label}</span>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
        <Button href={href}>{ctaLabel}</Button>
      </Stack>
    </Card>
  );
}
