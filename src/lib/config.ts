const clean = (v: string | undefined) => {
  const t = v?.trim();
  return t ? t : undefined;
};

export function getSiteUrl(): string {
  const explicit = clean(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = clean(process.env.VERCEL_PROJECT_PRODUCTION_URL) ?? clean(process.env.VERCEL_URL);
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

export const siteConfig = {
  name: "Bitcoin Student Developers",
  shortName: "BSD",
  parent: "BitEdu Network",
  positioning: "Empowering students to learn, build, and contribute to Bitcoin open source.",
  mission:
    "To create accessible pathways for students and aspiring contributors to understand Bitcoin development, develop technical skills, build practical solutions, collaborate and participate in open-source development.",
  vision: "To connect and empower the next generation of Bitcoin developers across Africa.",
  description:
    "Discover structured learning pathways, explore practical development opportunities and connect with the growing network of student Bitcoin developers across Africa.",
  waitlistUrl: clean(process.env.NEXT_PUBLIC_WAITLIST_URL),
  campusInterestUrl: clean(process.env.NEXT_PUBLIC_CAMPUS_INTEREST_URL),
  projectSubmissionUrl: clean(process.env.NEXT_PUBLIC_PROJECT_SUBMISSION_URL),
  contactEmail: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  mapStyleUrl: clean(process.env.NEXT_PUBLIC_MAP_STYLE_URL),
  socials: [
    { label: "X", href: clean(process.env.NEXT_PUBLIC_X_URL) },
    { label: "LinkedIn", href: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
    { label: "GitHub", href: clean(process.env.NEXT_PUBLIC_GITHUB_URL) },
    { label: "WhatsApp community", href: clean(process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL) },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href)),
};

/** Where every "Join BSD" button goes. Falls back to the About page section when no waitlist URL is configured. */
export const joinHref = siteConfig.waitlistUrl ?? "/about#join";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/pathways", label: "Pathways" },
  { href: "/network", label: "Network" },
  { href: "/resources", label: "Resources" },
  { href: "/contribute", label: "Contribute" },
  { href: "/communities", label: "Communities" },
  { href: "/showcase", label: "Showcase" },
] as const;
