import { IconButton } from "@/components/ui";
import { socialIconMap } from "./SocialIcons";
import type { SocialLink } from "@/types";

type SocialLinksProps = {
  links: SocialLink[];
  className?: string;
};

/** Renders data/socials.ts through IconButton + the shared icon set. Replaces the Hero's 4 hardcoded anchors. */
export default function SocialLinks({ links, className = "" }: SocialLinksProps) {
  return (
    <>
      {links.map((link) => {
        const Icon = socialIconMap[link.icon];
        return (
          <IconButton key={link.href} href={link.href} aria-label={link.label} className={className}>
            <Icon />
          </IconButton>
        );
      })}
    </>
  );
}
