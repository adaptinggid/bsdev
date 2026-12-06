import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { ExternalLink } from "@/components/ui/external-link";
import { getPathways, getResource, getResources } from "@/lib/content";
import { ACCESS_TYPES, VERIFICATION_STATUSES, RESOURCE_TYPES, LEVELS, domainLabel, labelOf } from "@/content/taxonomy";

export const dynamicParams = false;

export function generateStaticParams() {
  return getResources().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) return {};
  return { title: r.title, description: r.description, alternates: { canonical: `/resources/${r.slug}` } };
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) notFound();
  const pathways = getPathways().filter((p) => r.relevantPathways.includes(p.id));
  const rows: [string, string][] = [
    ["Publisher", r.publisher ?? "Not recorded"],
    ["Type", labelOf(RESOURCE_TYPES, r.type) ?? r.type],
    ["Technical domain", domainLabel(r.domain) ?? r.domain],
    ["Difficulty", labelOf(LEVELS, r.level) ?? "Not recorded"],
    ["Access", labelOf(ACCESS_TYPES, r.access) ?? r.access],
    ["Language", r.language ?? "Not recorded"],
    ["Licence", r.license ?? "Not recorded"],
    ["Verification", labelOf(VERIFICATION_STATUSES, r.verification) ?? r.verification],
    ["Last checked", r.lastChecked ?? "Not recorded"],
  ];
  return (
    <PageShell>
      <PageHeader breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: r.title }]} eyebrow={labelOf(RESOURCE_TYPES, r.type)} title={r.title} description={r.description}>
        <div className="flex flex-wrap gap-2">
          <Badge tone={r.origin === "bsd" ? "accent" : "muted"}>{r.origin === "bsd" ? "Created by BSD" : "External resource"}</Badge>
          <Badge tone={r.verification === "verified" ? "success" : "muted"}>{labelOf(VERIFICATION_STATUSES, r.verification)}</Badge>
        </div>
      </PageHeader>
      <Container narrow className="py-12">
        <p className="rounded-[var(--radius-card)] border border-border bg-surface p-4 text-sm leading-relaxed text-muted-foreground">
          {r.origin === "bsd" ? "This material was created by BSD." : "This resource is published by a third party. BSD links to the original and does not host or reproduce it."}
          {r.verification === "unreviewed" && " BSD has not yet reviewed this entry, so its licence and access details may be incomplete."}
        </p>
        <p className="mt-6">
          <ExternalLink href={r.url} className="text-lg">Visit the original resource</ExternalLink>
        </p>
        <dl className="mt-10 divide-y divide-border border-y border-border">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
              <dt className="text-sm font-semibold">{k}</dt>
              <dd className="text-sm text-foreground/85">{v}</dd>
            </div>
          ))}
        </dl>
        {r.prerequisites.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">Prerequisites</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{r.prerequisites.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        )}
        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">Used in pathways</h2>
          {pathways.length ? (
            <ul className="mt-3 space-y-2">
              {pathways.map((p) => (
                <li key={p.id}><Link href={`/pathways/${p.slug}`} className="font-semibold underline underline-offset-4">{p.title}</Link></li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm italic text-muted-foreground">This resource has not been linked to a pathway yet.</p>
          )}
        </section>
      </Container>
    </PageShell>
  );
}
