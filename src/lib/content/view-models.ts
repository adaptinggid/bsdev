import type { DirectoryFilter, DirectoryItem } from "@/components/shared/directory";
import type { BadgeTone } from "@/components/ui/badge";
import {
  ACCESS_TYPES,
  COMMUNITY_CATEGORIES,
  DOMAINS,
  LEVELS,
  OPPORTUNITY_STATUSES,
  OPPORTUNITY_TYPES,
  OWNERSHIP_TYPES,
  PATHWAY_STATUSES,
  PROJECT_STAGES,
  RESOURCE_TYPES,
  VERIFICATION_STATUSES,
  domainLabel,
  labelOf,
} from "@/content/taxonomy";
import type { Community, Opportunity, Pathway, Project, Resource } from "@/types/content";
import { getPathways } from "./index";

type Option = { value: string; label: string };
const uniq = <T,>(xs: T[]) => [...new Set(xs)];

/** Builds filter options from the values that actually occur in the content, in taxonomy order. */
function options(list: readonly { id: string; label: string }[], present: (string | undefined)[]): Option[] {
  const have = new Set(present.filter(Boolean) as string[]);
  return list.filter((x) => have.has(x.id)).map((x) => ({ value: x.id, label: x.label }));
}

const verificationBadge = (v: string): { label: string; tone: BadgeTone } => ({
  label: labelOf(VERIFICATION_STATUSES, v) ?? v,
  tone: v === "verified" ? "success" : v === "link-checked" ? "default" : "muted",
});

const text = (...parts: (string | string[] | undefined)[]) => parts.flat().filter(Boolean).join(" ");
const levelBadge = (level?: string) => (level ? [{ label: labelOf(LEVELS, level) ?? level }] : []);

export function pathwayItems(items: Pathway[]): DirectoryItem[] {
  return items.map((p) => ({
    id: p.id,
    href: `/pathways/${p.slug}`,
    eyebrow: domainLabel(p.domain),
    title: p.title,
    description: p.description,
    badges: [{ label: labelOf(PATHWAY_STATUSES, p.status) ?? p.status, tone: p.status === "published" ? "success" : "warning" }, ...levelBadge(p.level)],
    meta: [
      { label: "Entry level", value: labelOf(LEVELS, p.level) ?? "Not yet set" },
      { label: "Prerequisites", value: p.prerequisites[0] ?? (p.prerequisitePathways.length ? "Other pathways" : "None recorded") },
    ],
    footer: "View pathway",
    searchText: text(p.title, p.description, p.overview, domainLabel(p.domain), p.modules.map((m) => m.title)),
    facets: { domain: [p.domain], level: p.level ? [p.level] : [], status: [p.status] },
  }));
}

export function pathwayFilters(items: Pathway[]): DirectoryFilter[] {
  return [
    { key: "domain", label: "Technical domain", options: options(DOMAINS, items.map((p) => p.domain)) },
    { key: "level", label: "Entry level", options: options(LEVELS, items.map((p) => p.level)) },
    { key: "status", label: "Status", options: options(PATHWAY_STATUSES, items.map((p) => p.status)) },
  ];
}

export function resourceItems(items: Resource[]): DirectoryItem[] {
  return items.map((r) => ({
    id: r.id,
    href: `/resources/${r.slug}`,
    eyebrow: labelOf(RESOURCE_TYPES, r.type),
    title: r.title,
    description: r.description,
    badges: [
      r.origin === "bsd" ? { label: "Created by BSD", tone: "accent" as const } : { label: "External resource", tone: "muted" as const },
      { label: labelOf(ACCESS_TYPES, r.access) ?? r.access },
      verificationBadge(r.verification),
    ],
    meta: [
      { label: "Publisher", value: r.publisher ?? "Not recorded" },
      { label: "Domain", value: domainLabel(r.domain) ?? r.domain },
    ],
    footer: "Resource details",
    searchText: text(r.title, r.description, r.publisher, domainLabel(r.domain), labelOf(RESOURCE_TYPES, r.type)),
    facets: { type: [r.type], domain: [r.domain], level: r.level ? [r.level] : [], pathway: r.relevantPathways },
  }));
}

export function resourceFilters(items: Resource[]): DirectoryFilter[] {
  const pathways = getPathways();
  return [
    { key: "type", label: "Resource type", options: options(RESOURCE_TYPES, items.map((r) => r.type)) },
    { key: "domain", label: "Technical domain", options: options(DOMAINS, items.map((r) => r.domain)) },
    { key: "level", label: "Difficulty", options: options(LEVELS, items.map((r) => r.level)) },
    { key: "pathway", label: "Pathway", options: pathways.filter((p) => items.some((r) => r.relevantPathways.includes(p.id))).map((p) => ({ value: p.id, label: p.title })) },
  ];
}

export function communityItems(items: Community[]): DirectoryItem[] {
  return items.map((c) => ({
    id: c.id,
    href: c.joinUrl,
    external: true,
    eyebrow: labelOf(COMMUNITY_CATEGORIES, c.category),
    title: c.name,
    description: c.description,
    badges: [{ label: labelOf(OWNERSHIP_TYPES, c.ownership) ?? c.ownership, tone: c.ownership === "bsd" ? "accent" : "muted" }, { label: c.platform }, verificationBadge(c.verification)],
    meta: [
      { label: "Scope", value: c.scope },
      ...(c.audience ? [{ label: "Audience", value: c.audience }] : []),
    ],
    footer: "Open community",
    searchText: text(c.name, c.description, c.scope, c.platform, c.audience),
    facets: { category: [c.category], ownership: [c.ownership], platform: [c.platform], scope: [c.scope] },
  }));
}

export function communityFilters(items: Community[]): DirectoryFilter[] {
  return [
    { key: "category", label: "Category", options: options(COMMUNITY_CATEGORIES, items.map((c) => c.category)) },
    { key: "ownership", label: "Managed by", options: options(OWNERSHIP_TYPES, items.map((c) => c.ownership)) },
    { key: "platform", label: "Platform", options: uniq(items.map((c) => c.platform)).map((p) => ({ value: p, label: p })) },
    { key: "scope", label: "Country or scope", options: uniq(items.map((c) => c.scope)).sort().map((s) => ({ value: s, label: s })) },
  ];
}

export function opportunityItems(items: Opportunity[]): DirectoryItem[] {
  return items.map((o) => ({
    id: o.id,
    href: o.url,
    external: true,
    eyebrow: labelOf(OPPORTUNITY_TYPES, o.type),
    title: o.title,
    description: o.description,
    badges: [
      o.source === "bsd" ? { label: "Organised by BSD", tone: "accent" as const } : { label: "External opportunity", tone: "muted" as const },
      { label: labelOf(OPPORTUNITY_STATUSES, o.status) ?? o.status },
      verificationBadge(o.verification),
    ],
    meta: [
      { label: "Organisation", value: o.organisation },
      { label: "Level", value: labelOf(LEVELS, o.level) ?? "Not recorded" },
      ...(o.deadline ? [{ label: "Deadline", value: o.deadline }] : []),
      ...(o.location || o.remote !== undefined ? [{ label: "Location", value: o.remote ? "Remote" : (o.location ?? "Not recorded") }] : []),
    ],
    footer: "Go to source",
    searchText: text(o.title, o.description, o.organisation, domainLabel(o.domain), labelOf(OPPORTUNITY_TYPES, o.type)),
    facets: { type: [o.type], domain: [o.domain], level: o.level ? [o.level] : [] },
  }));
}

export function opportunityFilters(items: Opportunity[]): DirectoryFilter[] {
  return [
    { key: "type", label: "Contribution type", options: options(OPPORTUNITY_TYPES, items.map((o) => o.type)) },
    { key: "domain", label: "Technical domain", options: options(DOMAINS, items.map((o) => o.domain)) },
    { key: "level", label: "Experience level", options: options(LEVELS, items.map((o) => o.level)) },
  ];
}

export function projectItems(items: Project[]): DirectoryItem[] {
  return items.map((p) => ({
    id: p.id,
    href: (p.demo ?? p.repository ?? p.documentation) as string,
    external: true,
    eyebrow: domainLabel(p.domain),
    title: p.title,
    description: p.description,
    badges: [{ label: labelOf(PROJECT_STAGES, p.stage) ?? p.stage }, ...p.technologies.slice(0, 3).map((t) => ({ label: t, tone: "muted" as const }))],
    meta: [
      { label: "By", value: p.team.map((t) => t.name).join(", ") || "Not recorded" },
      { label: "Published", value: p.publishedAt },
    ],
    footer: p.demo ? "Open demo" : p.repository ? "View repository" : "Read documentation",
    searchText: text(p.title, p.description, p.technologies, p.team.map((t) => t.name), domainLabel(p.domain)),
    facets: { domain: [p.domain], stage: [p.stage] },
  }));
}

export function projectFilters(items: Project[]): DirectoryFilter[] {
  return [
    { key: "domain", label: "Technical domain", options: options(DOMAINS, items.map((p) => p.domain)) },
    { key: "stage", label: "Project stage", options: options(PROJECT_STAGES, items.map((p) => p.stage)) },
  ];
}
