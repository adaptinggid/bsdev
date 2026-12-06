import { describe, expect, it } from "vitest";
import { filterItems, matchesQuery } from "@/lib/utils/search";
import { safeHttpUrl, isExternalHref } from "@/lib/utils/safe-url";

const items = [
  { id: 1, searchText: "Bitcoin Developer Guide documentation protocol", facets: { type: ["documentation"], level: [] as string[] } },
  { id: 2, searchText: "Git Reference Documentation open source", facets: { type: ["documentation"], level: ["beginner"] } },
  { id: 3, searchText: "Learn Lightning basics course", facets: { type: ["course"], level: ["beginner"] } },
];

describe("search and filters", () => {
  it("matches partial words, case-insensitively, requiring every word", () => {
    expect(matchesQuery("Bitcoin Developer Guide", "bitc dev")).toBe(true);
    expect(matchesQuery("Bitcoin Developer Guide", "bitcoin lightning")).toBe(false);
    expect(matchesQuery("anything", "   ")).toBe(true);
  });

  it("combines search with filters and treats an empty filter as 'all'", () => {
    expect(filterItems(items, "", {}).map((i) => i.id)).toEqual([1, 2, 3]);
    expect(filterItems(items, "documentation", {}).map((i) => i.id)).toEqual([1, 2]);
    expect(filterItems(items, "", { level: "beginner" }).map((i) => i.id)).toEqual([2, 3]);
    expect(filterItems(items, "git", { type: "documentation", level: "beginner" }).map((i) => i.id)).toEqual([2]);
    expect(filterItems(items, "zzz", {})).toEqual([]);
  });
});

describe("url safety", () => {
  it("accepts only http(s) links", () => {
    expect(safeHttpUrl("https://example.org/a")).toBe("https://example.org/a");
    expect(safeHttpUrl("javascript:alert(1)")).toBeNull();
    expect(safeHttpUrl("data:text/html,x")).toBeNull();
    expect(safeHttpUrl("not a url")).toBeNull();
    expect(isExternalHref("https://x.org")).toBe(true);
    expect(isExternalHref("/about#join")).toBe(false);
  });
});
