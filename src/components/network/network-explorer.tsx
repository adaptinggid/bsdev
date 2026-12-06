"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import { List, Map as MapIcon, MapPin } from "lucide-react";
import { StatusBadge } from "./status-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Button, ButtonLink } from "@/components/ui/button";
import { JoinButton } from "@/components/layout/join-button";
import { filterItems } from "@/lib/utils/search";
import { cn } from "@/lib/utils/cn";

const NetworkMap = dynamic(() => import("./network-map"), {
  ssr: false,
  loading: () => <div className="grid h-full min-h-80 place-items-center rounded-[var(--radius-card)] border border-border bg-surface-muted text-sm text-muted-foreground">Loading map…</div>,
});

export type NetworkInstitution = {
  slug: string;
  name: string;
  country: string;
  city?: string;
  communityName?: string;
  status: string;
  statusLabel: string;
  description?: string;
  coordinates?: { lat: number; lng: number };
};

type Props = { institutions: NetworkInstitution[]; mapStyleUrl?: string; interestUrl?: string };

export function NetworkExplorer({ institutions, mapStyleUrl, interestUrl }: Props) {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [view, setView] = useState<"list" | "map">("list");

  const searchable = useMemo(
    () => institutions.map((i) => ({ ...i, searchText: [i.name, i.country, i.city, i.communityName, i.description].filter(Boolean).join(" "), facets: { country: [i.country], status: [i.status] } })),
    [institutions],
  );
  const results = useMemo(() => filterItems(searchable, query, { country, status }), [searchable, query, country, status]);
  const countries = useMemo(() => [...new Set(institutions.map((i) => i.country))].sort(), [institutions]);
  const statuses = useMemo(() => [...new Map(institutions.map((i) => [i.status, i.statusLabel])).entries()], [institutions]);
  const points = useMemo(
    () => results.filter((i) => i.coordinates).map((i) => ({ slug: i.slug, name: i.name, country: i.country, lat: i.coordinates!.lat, lng: i.coordinates!.lng })),
    [results],
  );
  const current = results.find((i) => i.slug === selected) ?? null;

  if (institutions.length === 0) {
    return (
      <EmptyState
        title="The network is being established"
        action={
          <>
            {interestUrl ? (
              <ButtonLink href={interestUrl} target="_blank" rel="noopener noreferrer">
                Connect a campus community<span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            ) : null}
            <JoinButton variant="outline" />
          </>
        }
      >
        No institution communities have been verified yet, so the map is empty on purpose. Communities will appear here, with their status, only after BSD has confirmed their details. Registering interest on the waitlist does not by itself make an institution an active BSD community.
      </EmptyState>
    );
  }

  const field = "h-12 w-full rounded-xl border border-border bg-surface px-3 text-base focus-visible:border-foreground";
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="net-q" className="mb-1.5 block text-sm font-semibold">Search communities</label>
          <input id="net-q" type="search" className={field} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Institution, city or community" autoComplete="off" />
        </div>
        <div>
          <label htmlFor="net-country" className="mb-1.5 block text-sm font-semibold">Country</label>
          <select id="net-country" className={field} value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">All countries</option>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="net-status" className="mb-1.5 block text-sm font-semibold">Community status</label>
          <select id="net-status" className={field} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {statuses.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 lg:hidden" role="group" aria-label="Choose view">
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">{results.length} {results.length === 1 ? "community" : "communities"} shown</p>
        <div className="flex gap-2">
          <Button variant={view === "list" ? "dark" : "outline"} aria-pressed={view === "list"} onClick={() => setView("list")}><List aria-hidden="true" size={16} />List</Button>
          <Button variant={view === "map" ? "dark" : "outline"} aria-pressed={view === "map"} onClick={() => setView("map")}><MapIcon aria-hidden="true" size={16} />Map</Button>
        </div>
      </div>
      <p className="mt-6 hidden text-sm text-muted-foreground lg:block" role="status" aria-live="polite">{results.length} {results.length === 1 ? "community" : "communities"} shown</p>

      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
        <div className={cn(view === "map" && "hidden lg:block")}>
          {results.length === 0 ? (
            <EmptyState title="No communities match">Try a different search or clear a filter.</EmptyState>
          ) : (
            <ul className="max-h-[36rem] space-y-3 overflow-y-auto pr-1">
              {results.map((i) => (
                <li key={i.slug}>
                  <button
                    type="button"
                    aria-pressed={selected === i.slug}
                    onClick={() => setSelected(i.slug)}
                    className={cn("w-full rounded-[var(--radius-card)] border bg-surface p-4 text-left transition-colors hover:border-foreground/60", selected === i.slug ? "border-foreground ring-2 ring-primary" : "border-border")}
                  >
                    <span className="block text-base font-semibold tracking-tight">{i.name}</span>
                    <span className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin aria-hidden="true" size={14} />{[i.city, i.country].filter(Boolean).join(", ")}</span>
                    <span className="mt-3 block"><StatusBadge status={i.status} /></span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={cn("space-y-4", view === "list" && "hidden lg:block")}>
          {mapStyleUrl ? (
            <div className="h-[28rem]">
              <NetworkMap points={points} selectedSlug={selected} onSelect={setSelected} styleUrl={mapStyleUrl} />
            </div>
          ) : (
            <div className="rounded-[var(--radius-card)] border border-dashed border-foreground/25 bg-surface/60 p-6 text-sm text-muted-foreground">
              The interactive map is not configured for this deployment. The directory lists every community and its status.
            </div>
          )}
          {current && (
            <section aria-label="Selected community" className="rounded-[var(--radius-card)] border border-border bg-surface p-5">
              <h2 className="text-xl font-semibold tracking-tight">{current.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{[current.city, current.country].filter(Boolean).join(", ")}</p>
              <div className="mt-3"><StatusBadge status={current.status} /></div>
              {current.description && <p className="mt-3 text-sm leading-relaxed">{current.description}</p>}
              <Link href={`/network/${current.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary-text underline underline-offset-4">View community page</Link>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
