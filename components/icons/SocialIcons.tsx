type IconProps = { className?: string };

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M8 1.2a6.8 6.8 0 0 0-2.15 13.26c.34.06.47-.15.47-.33v-1.15c-1.9.41-2.3-.92-2.3-.92-.31-.79-.76-1-.76-1-.62-.43.05-.42.05-.42.69.05 1.05.71 1.05.71.61 1.05 1.6.75 1.99.57.06-.44.24-.75.43-.92-1.52-.17-3.11-.76-3.11-3.38 0-.75.27-1.36.71-1.84-.07-.17-.31-.87.07-1.82 0 0 .58-.19 1.9.7a6.55 6.55 0 0 1 3.46 0c1.32-.89 1.9-.7 1.9-.7.38.95.14 1.65.07 1.82.44.48.71 1.09.71 1.84 0 2.63-1.6 3.21-3.12 3.38.25.21.47.63.47 1.27v1.88c0 .18.13.4.48.33A6.8 6.8 0 0 0 8 1.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" className={className}>
      <path
        d="M2.4 5.6h2.3V13H2.4V5.6Zm1.15-3.7a1.34 1.34 0 1 1 0 2.68 1.34 1.34 0 0 1 0-2.68ZM6.3 5.6h2.2v1.01h.03c.31-.58 1.06-1.2 2.18-1.2 2.33 0 2.76 1.53 2.76 3.53V13h-2.3V9.4c0-.86-.02-1.96-1.2-1.96-1.2 0-1.39.94-1.39 1.9V13H6.3V5.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" className={className}>
      <rect x="1.6" y="1.6" width="12.8" height="12.8" rx="3.4" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="8" cy="8" r="2.9" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="11.35" cy="4.65" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function EmailIcon({ className }: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" className={className}>
      <rect x="1.6" y="3.4" width="12.8" height="9.2" rx="1.4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2.2 4.2 8 8.6l5.8-4.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const socialIconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  email: EmailIcon,
};
