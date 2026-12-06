export type Searchable = { searchText: string; facets: Record<string, string[]> };

/** Case-insensitive search: every word typed must appear somewhere in the item's text (partial matches count). */
export function matchesQuery(searchText: string, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = searchText.toLowerCase();
  return words.every((w) => haystack.includes(w));
}

/** selected maps a facet key to the chosen value; an empty value means "any". */
export function filterItems<T extends Searchable>(items: T[], query: string, selected: Record<string, string>): T[] {
  return items.filter(
    (item) => matchesQuery(item.searchText, query) && Object.entries(selected).every(([key, value]) => !value || item.facets[key]?.includes(value)),
  );
}
