/**
 * Editable taxonomies. These are an initial content structure, not a claim that BSD already runs a
 * formal programme in every area. Add, rename or remove entries here; filters update automatically.
 */
export const DOMAINS = [
  { id: "foundations", label: "Developer Foundations", description: "Cross-cutting skills: programming fundamentals, command line, Git and testing." },
  { id: "protocol-core", label: "Bitcoin Protocol and Core Development", description: "How the protocol works and how Bitcoin node software is built and maintained." },
  { id: "wallets", label: "Bitcoin Wallet Development", description: "Keys, addresses, transactions and the software that manages them." },
  { id: "lightning", label: "Lightning Development", description: "Building on and with the Lightning Network." },
  { id: "applications", label: "Bitcoin Application Development", description: "Software and services built on top of Bitcoin." },
  { id: "infrastructure", label: "Bitcoin Infrastructure and Tooling", description: "Nodes, indexers, libraries and developer tools." },
  { id: "cryptography-security", label: "Cryptography and Security", description: "Cryptographic building blocks and secure engineering practice." },
  { id: "testing-qa", label: "Testing and Quality Assurance", description: "Testing, review and quality practices for Bitcoin software." },
  { id: "research", label: "Research and Innovation", description: "Technical research, analysis and experimentation." },
  { id: "technical-writing", label: "Technical Writing and Documentation", description: "Explaining technical subjects clearly through documentation and guides." },
  { id: "open-source-practices", label: "Open-source Development Practices", description: "Working with repositories, issues, reviews and project communities." },
] as const;

export const DOMAIN_IDS = DOMAINS.map((d) => d.id) as [(typeof DOMAINS)[number]["id"], ...(typeof DOMAINS)[number]["id"][]];
export type DomainId = (typeof DOMAINS)[number]["id"];

export const LEVELS = [
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "advanced", label: "Advanced" },
  { id: "all-levels", label: "All levels" },
] as const;

export const PATHWAY_STATUSES = [
  { id: "outline", label: "Outline only" },
  { id: "in-development", label: "In development" },
  { id: "published", label: "Published" },
] as const;

export const RESOURCE_TYPES = [
  { id: "documentation", label: "Official documentation" },
  { id: "book", label: "Book" },
  { id: "course", label: "Online course" },
  { id: "tutorial", label: "Tutorial" },
  { id: "video", label: "Video lessons" },
  { id: "article", label: "Technical article" },
  { id: "paper", label: "Research paper" },
  { id: "repository", label: "GitHub repository" },
  { id: "tool", label: "Developer tool" },
  { id: "practice", label: "Practice environment" },
  { id: "community-resource", label: "Community learning resource" },
] as const;

export const ACCESS_TYPES = [
  { id: "open", label: "Open access" },
  { id: "registration", label: "Registration required" },
  { id: "paid", label: "Paid" },
  { id: "unknown", label: "Access not recorded" },
] as const;

export const VERIFICATION_STATUSES = [
  { id: "unreviewed", label: "Unreviewed" },
  { id: "link-checked", label: "Link checked" },
  { id: "verified", label: "Verified by BSD" },
] as const;

export const NETWORK_STATUSES = [
  { id: "interested", label: "Interested" },
  { id: "registered", label: "Registered" },
  { id: "verified", label: "Verified" },
  { id: "active", label: "Active" },
  { id: "inactive", label: "Inactive" },
] as const;

export const COMMUNITY_CATEGORIES = [
  { id: "official-bsd", label: "Official BSD community" },
  { id: "campus", label: "Campus student developer community" },
  { id: "bitcoin-dev", label: "Bitcoin developer community" },
  { id: "open-source-project", label: "Open-source project community" },
  { id: "research", label: "Technical research community" },
  { id: "learning", label: "External learning community" },
  { id: "ecosystem", label: "Ecosystem community" },
] as const;

export const OWNERSHIP_TYPES = [
  { id: "bsd", label: "BSD-managed" },
  { id: "affiliated", label: "Affiliated" },
  { id: "independent", label: "Independent" },
] as const;

export const PLATFORMS = ["WhatsApp", "Discord", "Telegram", "Slack", "GitHub", "Matrix", "Forum", "Other"] as const;

export const OPPORTUNITY_TYPES = [
  { id: "good-first-issue", label: "Good first issue" },
  { id: "project", label: "Beginner-friendly project" },
  { id: "testing", label: "Testing" },
  { id: "documentation", label: "Documentation" },
  { id: "technical-writing", label: "Technical writing" },
  { id: "code-review", label: "Code review" },
  { id: "research", label: "Research" },
  { id: "development", label: "Development project" },
  { id: "hackathon", label: "Hackathon or buildathon" },
  { id: "fellowship", label: "Fellowship" },
  { id: "grant", label: "Grant" },
  { id: "mentorship", label: "Mentorship or ecosystem programme" },
] as const;

export const OPPORTUNITY_STATUSES = [
  { id: "open", label: "Open" },
  { id: "upcoming", label: "Upcoming" },
  { id: "closed", label: "Closed" },
  { id: "unknown", label: "Status not recorded" },
] as const;

export const PROJECT_STAGES = [
  { id: "idea", label: "Idea" },
  { id: "prototype", label: "Prototype" },
  { id: "in-progress", label: "In progress" },
  { id: "released", label: "Released" },
  { id: "maintained", label: "Maintained" },
] as const;

type Item = { readonly id: string; readonly label: string };
export const labelOf = (list: readonly Item[], id: string | undefined): string | undefined => list.find((x) => x.id === id)?.label;
export const domainLabel = (id: string | undefined) => DOMAINS.find((d) => d.id === id)?.label;
export const ids = <T extends readonly Item[]>(list: T) => list.map((x) => x.id) as [T[number]["id"], ...T[number]["id"][]];
