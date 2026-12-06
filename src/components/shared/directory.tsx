"use client";

import Link from "next/link";
import { useId, useMemo, useState, type ReactNode } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { filterItems } from "@/lib/utils/search";

export type DirectoryItem = {
  id: string;
  href: string;
  external?: boolean;
  eyebrow?: string;
  title: string;
  description: string;
  badges?: { label: string; tone?: BadgeTone }[];
  meta?: { label: string; value: string }[];
  footer?: string;
  searchText: string;
  facets: Record<string, string[]>;
};

export type DirectoryFilter = { key: string; label: string; options: { value: string; label: string }[] };

type Props = {
  items: DirectoryItem[];
  filters?: DirectoryFilter[];
  searchLabel: string;
  noun: string; // e.g. "resources"
  emptyTitle: string;
  emptyBody: ReactNode;
  emptyAction?: ReactNode;
};

/** Search + filter + card grid. Receives plain serialisable data so pages can stay Server Components. */
export function Directory({ items, filters = [], searchLabel, noun, emptyTitle, emptyBody, emptyAction }: Props) {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Record<string, string>>({});

  const results = useMemo(() => filterItems(items, query, selected), [items, query, selected]);
  // Only offer filters that can actually separate the current content.
  const usableFilters = filters.filter((f) => f.options.length > 1);
  const active = query !== "" || Object.values(selected).some(Boolean);

  if (items.length === 0) {
    return (
      <EmptyState title={emptyTitle} action={emptyAction}>
        {emptyBody}
      </EmptyState>
    );
  }

  return (
    <div>
      <div className="grid gap-4 border-y border-border py-5 sm:grid-cols-[minmax(0,1.4fr)_repeat(auto-fit,minmax(10rem,1fr))]">
        <div>
          <label htmlFor={searchId} className="mb-1.5 block text-sm font-semibold">
            {searchLabel}
          </label>
          <div className="relative">
            <Search aria-hidden="true" size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${noun}`}
              autoComplete="off"
              className="block h-12 w-full rounded-xl border border-border bg-surface pl-10 pr-3 text-base placeholder:text-muted-foreground/70 focus-visible:border-foreground"
            />
          </div>
        </div>
        {usableFilters.map((f) => (
          <div key={f.key}>
            <label htmlFor={`${searchId}-${f.key}`} className="mb-1.5 block text-sm font-semibold">
              {f.label}
            </label>
            <select
              id={`${searchId}-${f.key}`}
              value={selected[f.key] ?? ""}
              onChange={(e) => setSelected((s) => ({ ...s, [f.key]: e.target.value }))}
              className="block h-12 w-full rounded-xl border border-border bg-surface px-3 text-base focus-visible:border-foreground"
            >
              <option value="">All</option>
              {f.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm text-muted-foreground" role="status" aria-live="polite">
        {results.length} {results.length === 1 ? noun.replace(/s$/, "") : noun} shown
      </p>

      {results.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={`No ${noun} match your search`}
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setSelected({});
                }}
              >
                Clear search and filters
              </Button>
            }
          >
            Try fewer words or remove a filter.
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <li key={item.id}>
              <Card item={item} />
            </li>
          ))}
        </ul>
      )}
      {active && results.length > 0 && <p className="mt-6 text-sm text-muted-foreground">Filters are applied. Clear them to see everything.</p>}
    </div>
  );
}

function Card({ item }: { item: DirectoryItem }) {
  const inner = (
    <>
      {item.eyebrow && <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-text">{item.eyebrow}</p>}
      <h3 className="mt-1.5 flex items-start justify-between gap-2 text-lg font-semibold leading-snug tracking-tight">
        <span>{item.title}</span>
        {item.external && <ArrowUpRight aria-hidden="true" size={18} className="mt-1 shrink-0 text-muted-foreground" />}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
      {item.badges && item.badges.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.badges.map((b) => (
            <Badge key={b.label} tone={b.tone}>
              {b.label}
            </Badge>
          ))}
        </div>
      )}
      {item.meta && item.meta.length > 0 && (
        <dl className="mt-4 space-y-1 border-t border-border pt-3 text-xs">
          {item.meta.map((m) => (
            <div key={m.label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{m.label}</dt>
              <dd className="text-right font-medium">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {item.footer && <p className="mt-4 text-sm font-semibold text-primary-text">{item.footer}</p>}
      {item.external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );
  const cls = "block h-full rounded-[var(--radius-card)] border border-border bg-surface p-5 transition-colors hover:border-foreground/60";
  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={item.href} className={cls}>
      {inner}
    </Link>
  );
}
