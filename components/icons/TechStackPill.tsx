import { Badge } from "@/components/ui";

type TechStackPillProps = {
  children: React.ReactNode;
  className?: string;
};

/** Semantic alias for Badge, for labeling tech stacks on ProjectCard/SkillCard. Same visual treatment as Badge — kept separate only for call-site clarity. */
export default function TechStackPill({ children, className }: TechStackPillProps) {
  return (
    <Badge tone="neutral" className={className}>
      {children}
    </Badge>
  );
}
