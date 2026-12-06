import { z } from "zod";
import { communities } from "@/content/communities";
import { institutions } from "@/content/institutions";
import { opportunities } from "@/content/opportunities";
import { pathways } from "@/content/pathways";
import { projects } from "@/content/projects";
import { resources } from "@/content/resources";
import { communitySchema, institutionSchema, opportunitySchema, pathwaySchema, projectSchema, resourceSchema } from "@/types/content";
import type { Community, Institution, Opportunity, Pathway, Project, Resource } from "@/types/content";

/** Throws a readable error if a content file is invalid, so mistakes fail the build instead of reaching visitors. */
export function parseAll<S extends z.ZodType>(name: string, schema: S, data: unknown[]): z.output<S>[] {
  return data.map((item, i) => {
    const r = schema.safeParse(item);
    if (!r.success) {
      const id = (item as { id?: string })?.id ?? `#${i}`;
      throw new Error(`Invalid ${name} content "${id}": ${r.error.issues.map((x) => `${x.path.join(".") || "(root)"}: ${x.message}`).join("; ")}`);
    }
    return r.data;
  });
}

export function assertUnique(name: string, items: { id: string; slug: string }[]) {
  for (const key of ["id", "slug"] as const) {
    const seen = new Set<string>();
    for (const item of items) {
      if (seen.has(item[key])) throw new Error(`Duplicate ${name} ${key}: ${item[key]}`);
      seen.add(item[key]);
    }
  }
}

/** Cross-checks references between content types and module prerequisite ordering. */
export function validateRelations(data: { pathways: Pathway[]; resources: Resource[] }) {
  const resourceIds = new Set(data.resources.map((r) => r.id));
  const pathwayIds = new Set(data.pathways.map((p) => p.id));
  for (const p of data.pathways) {
    for (const id of [...p.resourceIds, ...p.modules.flatMap((m) => m.resourceIds)]) {
      if (!resourceIds.has(id)) throw new Error(`Pathway "${p.id}" references unknown resource "${id}"`);
    }
    for (const id of [...p.relatedPathways, ...p.prerequisitePathways]) {
      if (!pathwayIds.has(id)) throw new Error(`Pathway "${p.id}" references unknown pathway "${id}"`);
    }
    const order = new Map(p.modules.map((m) => [m.id, m.order]));
    if (order.size !== p.modules.length) throw new Error(`Pathway "${p.id}" has duplicate module ids`);
    for (const m of p.modules) {
      for (const dep of m.prerequisites) {
        const depOrder = order.get(dep);
        if (depOrder === undefined) throw new Error(`Module "${m.id}" in "${p.id}" requires unknown module "${dep}"`);
        if (depOrder >= m.order) throw new Error(`Module "${m.id}" in "${p.id}" must come after its prerequisite "${dep}"`);
      }
    }
  }
  for (const r of data.resources) {
    for (const id of r.relevantPathways) if (!pathwayIds.has(id)) throw new Error(`Resource "${r.id}" references unknown pathway "${id}"`);
  }
}

const data = {
  pathways: parseAll("pathway", pathwaySchema, pathways),
  resources: parseAll("resource", resourceSchema, resources),
  institutions: parseAll("institution", institutionSchema, institutions),
  communities: parseAll("community", communitySchema, communities),
  opportunities: parseAll("opportunity", opportunitySchema, opportunities),
  projects: parseAll("project", projectSchema, projects),
};
for (const [name, items] of Object.entries(data)) assertUnique(name, items as { id: string; slug: string }[]);
validateRelations(data);

// ---- Data access layer: swap these functions for a CMS or database later without touching pages ----
export const getPathways = (): Pathway[] => data.pathways;
export const getPathway = (slug: string) => data.pathways.find((p) => p.slug === slug);
export const getResources = (): Resource[] => data.resources;
export const getResource = (slug: string) => data.resources.find((r) => r.slug === slug);
export const getResourceById = (id: string) => data.resources.find((r) => r.id === id);
export const getResourcesForPathway = (pathwayId: string) =>
  data.resources.filter((r) => r.relevantPathways.includes(pathwayId) || data.pathways.find((p) => p.id === pathwayId)?.resourceIds.includes(r.id));
export const getInstitutions = (): Institution[] => data.institutions;
export const getInstitution = (slug: string) => data.institutions.find((i) => i.slug === slug);
export const getCommunities = (): Community[] => data.communities;
export const getOpportunities = (): Opportunity[] => data.opportunities;
export const getProjects = (): Project[] => data.projects;
