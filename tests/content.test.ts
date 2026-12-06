import { describe, expect, it } from "vitest";
import { assertUnique, parseAll, validateRelations } from "@/lib/content";
import { getInstitutions, getPathways, getResources, getCommunities, getOpportunities, getProjects } from "@/lib/content";
import { pathwaySchema, resourceSchema, projectSchema, institutionSchema } from "@/types/content";
import type { Pathway, Resource } from "@/types/content";

const basePathway = { id: "p1", slug: "p1", title: "P", description: "d", overview: "o", domain: "foundations", status: "outline" } as const;
const baseResource = { id: "r1", slug: "r1", title: "R", description: "d", url: "https://example.org", type: "book", domain: "foundations" } as const;

describe("shipped content", () => {
  it("parses and cross-references cleanly", () => {
    expect(getPathways().length).toBeGreaterThan(0);
    expect(getResources().length).toBeGreaterThan(0);
    validateRelations({ pathways: getPathways(), resources: getResources() });
  });

  it("contains no invented network, community, opportunity or project records", () => {
    expect(getInstitutions()).toEqual([]);
    expect(getCommunities()).toEqual([]);
    expect(getOpportunities()).toEqual([]);
    expect(getProjects()).toEqual([]);
  });

  it("marks every seeded resource as unreviewed and every pathway as not published", () => {
    for (const r of getResources()) expect(r.verification).toBe("unreviewed");
    for (const p of getPathways()) expect(p.status).not.toBe("published");
  });

  it("orders each pathway's modules after their prerequisites", () => {
    for (const p of getPathways()) {
      const order = new Map(p.modules.map((m) => [m.id, m.order]));
      for (const m of p.modules) for (const dep of m.prerequisites) expect(order.get(dep)!).toBeLessThan(m.order);
    }
  });
});

describe("content validation", () => {
  it("rejects invalid records with a readable message", () => {
    expect(() => parseAll("resource", resourceSchema, [{ ...baseResource, url: "javascript:alert(1)" }])).toThrow(/Invalid resource content "r1"/);
    expect(() => parseAll("pathway", pathwaySchema, [{ ...basePathway, slug: "Bad Slug" }])).toThrow(/slug/);
    expect(() => parseAll("institution", institutionSchema, [{ id: "i", slug: "i", name: "N", country: "C", status: "active", coordinates: { lat: 120, lng: 0 } }])).toThrow(/Invalid institution/);
  });

  it("requires a showcase project to link to a repository, demo or documentation", () => {
    const p = { id: "x", slug: "x", title: "T", description: "d", domain: "wallets", stage: "idea", publishedAt: "2026-01-01" };
    expect(() => parseAll("project", projectSchema, [p])).toThrow();
    expect(parseAll("project", projectSchema, [{ ...p, repository: "https://example.org/repo" }])).toHaveLength(1);
  });

  it("detects duplicate slugs and broken references", () => {
    expect(() => assertUnique("pathway", [{ id: "a", slug: "s" }, { id: "b", slug: "s" }])).toThrow(/Duplicate/);
    const p = parseAll("pathway", pathwaySchema, [{ ...basePathway, resourceIds: ["missing"] }]) as Pathway[];
    expect(() => validateRelations({ pathways: p, resources: [] as Resource[] })).toThrow(/unknown resource/);
  });

  it("rejects a module that comes before its prerequisite", () => {
    const p = parseAll("pathway", pathwaySchema, [
      { ...basePathway, modules: [{ id: "a", title: "A", description: "d", order: 1, prerequisites: ["b"] }, { id: "b", title: "B", description: "d", order: 2 }] },
    ]) as Pathway[];
    expect(() => validateRelations({ pathways: p, resources: [] })).toThrow(/must come after/);
  });
});
