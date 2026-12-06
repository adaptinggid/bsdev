import { z } from "zod";
import {
  ACCESS_TYPES,
  COMMUNITY_CATEGORIES,
  DOMAIN_IDS,
  LEVELS,
  NETWORK_STATUSES,
  OPPORTUNITY_STATUSES,
  OPPORTUNITY_TYPES,
  OWNERSHIP_TYPES,
  PATHWAY_STATUSES,
  PLATFORMS,
  PROJECT_STAGES,
  RESOURCE_TYPES,
  VERIFICATION_STATUSES,
  ids,
} from "@/content/taxonomy";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase letters, numbers and hyphens");
const url = z.url({ protocol: /^https?$/ });
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD");
const list = () => z.array(z.string().min(1)).default([]);

export const domainSchema = z.enum(DOMAIN_IDS);
export const levelSchema = z.enum(ids(LEVELS));
export const verificationSchema = z.enum(ids(VERIFICATION_STATUSES));

export const topicSchema = z.object({ title: z.string().min(1), subtopics: list() });

export const moduleSchema = z.object({
  id: slug,
  title: z.string().min(1),
  description: z.string().min(1),
  order: z.number().int().positive(),
  outcomes: list(),
  topics: z.array(topicSchema).default([]),
  prerequisites: list(), // ids of other modules in the same pathway
  resourceIds: list(),
  exercises: list(),
  completionCriteria: list(),
});

export const pathwaySchema = z.object({
  id: slug,
  slug,
  title: z.string().min(1),
  description: z.string().min(1),
  overview: z.string().min(1),
  domain: domainSchema,
  level: levelSchema.optional(),
  status: z.enum(ids(PATHWAY_STATUSES)),
  audience: list(),
  entryRequirements: list(),
  prerequisites: list(),
  prerequisitePathways: list(),
  objectives: list(),
  modules: z.array(moduleSchema).default([]),
  resourceIds: list(),
  exercises: list(),
  projects: list(),
  outcomes: list(),
  assessmentCriteria: list(),
  relatedPathways: list(),
  nextSteps: list(),
});

export const resourceSchema = z.object({
  id: slug,
  slug,
  title: z.string().min(1),
  description: z.string().min(1),
  publisher: z.string().optional(),
  url,
  type: z.enum(ids(RESOURCE_TYPES)),
  domain: domainSchema,
  level: levelSchema.optional(),
  origin: z.enum(["external", "bsd"]).default("external"),
  access: z.enum(ids(ACCESS_TYPES)).default("unknown"),
  relevantPathways: list(),
  relevantModules: list(),
  prerequisites: list(),
  language: z.string().optional(),
  license: z.string().optional(),
  licenseUrl: url.optional(),
  verification: verificationSchema.default("unreviewed"),
  lastChecked: isoDate.optional(),
});

export const institutionSchema = z.object({
  id: slug,
  slug,
  name: z.string().min(1),
  country: z.string().min(1),
  region: z.string().optional(),
  city: z.string().optional(),
  coordinates: z.object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) }).optional(),
  communityName: z.string().optional(),
  status: z.enum(ids(NETWORK_STATUSES)),
  description: z.string().optional(),
  technicalInterests: list(),
  activities: list(),
  events: list(),
  projects: list(),
  links: z.array(z.object({ label: z.string().min(1), url })).default([]),
  contact: z.object({ label: z.string().min(1), url: url.optional(), approvedForPublication: z.boolean() }).optional(),
  verifiedAt: isoDate.optional(),
});

export const communitySchema = z.object({
  id: slug,
  slug,
  name: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(ids(COMMUNITY_CATEGORIES)),
  platform: z.enum(PLATFORMS),
  scope: z.string().min(1), // country name, "Africa" or "Global"
  audience: z.string().optional(),
  ownership: z.enum(ids(OWNERSHIP_TYPES)),
  joinUrl: url,
  verification: verificationSchema.default("unreviewed"),
  lastChecked: isoDate.optional(),
});

export const opportunitySchema = z.object({
  id: slug,
  slug,
  title: z.string().min(1),
  description: z.string().min(1),
  organisation: z.string().min(1),
  type: z.enum(ids(OPPORTUNITY_TYPES)),
  domain: domainSchema,
  level: levelSchema.optional(),
  prerequisites: list(),
  url,
  deadline: isoDate.optional(),
  location: z.string().optional(),
  remote: z.boolean().optional(),
  source: z.enum(["bsd", "external"]).default("external"),
  status: z.enum(ids(OPPORTUNITY_STATUSES)).default("unknown"),
  verification: verificationSchema.default("unreviewed"),
  lastChecked: isoDate.optional(),
});

export const projectSchema = z.object({
  id: slug,
  slug,
  title: z.string().min(1),
  description: z.string().min(1),
  team: z.array(z.object({ name: z.string().min(1), url: url.optional() })).default([]),
  domain: domainSchema,
  stage: z.enum(ids(PROJECT_STAGES)),
  repository: url.optional(),
  demo: url.optional(),
  documentation: url.optional(),
  technologies: list(),
  contributions: list(),
  publishedAt: isoDate,
  media: z.array(z.object({ src: z.string().min(1), alt: z.string().min(1) })).default([]),
}).refine((p) => Boolean(p.repository || p.demo || p.documentation), { message: "a project needs a repository, demo or documentation link" });

export type Pathway = z.output<typeof pathwaySchema>;
export type PathwayModule = z.output<typeof moduleSchema>;
export type Resource = z.output<typeof resourceSchema>;
export type Institution = z.output<typeof institutionSchema>;
export type Community = z.output<typeof communitySchema>;
export type Opportunity = z.output<typeof opportunitySchema>;
export type Project = z.output<typeof projectSchema>;

/** Input types let content files omit fields that have defaults. */
export type PathwayInput = z.input<typeof pathwaySchema>;
export type ResourceInput = z.input<typeof resourceSchema>;
export type InstitutionInput = z.input<typeof institutionSchema>;
export type CommunityInput = z.input<typeof communitySchema>;
export type OpportunityInput = z.input<typeof opportunitySchema>;
export type ProjectInput = z.input<typeof projectSchema>;
