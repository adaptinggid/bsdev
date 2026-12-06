import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { ExternalLink } from "@/components/ui/external-link";
import { ButtonLink } from "@/components/ui/button";
import { StatusBadge } from "@/components/network/status-badge";
import { getInstitution, getInstitutions } from "@/lib/content";
import { siteConfig } from "@/lib/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return getInstitutions().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const i = getInstitution(slug);
  if (!i) return {};
  return { title: `${i.communityName ?? i.name}`, description: i.description ?? `Student developer community at ${i.name}, ${i.country}.`, alternates: { canonical: `/network/${i.slug}` } };
}

const List = ({ title, items, empty }: { title: string; items: string[]; empty: string }) => (
  <section className="border-t border-border pt-6">
    <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
    {items.length ? <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">{items.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="mt-3 text-sm italic text-muted-foreground">{empty}</p>}
  </section>
);

export default async function InstitutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = getInstitution(slug);
  if (!i) notFound();
  const place = [i.city, i.region, i.country].filter(Boolean).join(", ");
  return (
    <PageShell>
      <PageHeader breadcrumbs={[{ label: "Home", href: "/" }, { label: "Network", href: "/network" }, { label: i.name }]} eyebrow={place} title={i.communityName ?? i.name} description={i.description}>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={i.status} />
          <span className="text-sm text-muted-foreground">{i.communityName ? i.name : ""}</span>
          <span className="text-sm text-muted-foreground">Last verified: {i.verifiedAt ?? "not recorded"}</span>
        </div>
      </PageHeader>
      <Container narrow className="space-y-8 py-12">
        <List title="Technical areas of interest" items={i.technicalInterests} empty="Not yet recorded." />
        <List title="Community activities" items={i.activities} empty="No activities recorded yet." />
        <List title="Events" items={i.events} empty="No events recorded yet." />
        <List title="Projects" items={i.projects} empty="No projects recorded yet." />
        <section className="border-t border-border pt-6">
          <h2 className="text-xl font-semibold tracking-tight">Public links</h2>
          {i.links.length ? <ul className="mt-3 space-y-2">{i.links.map((l) => <li key={l.url}><ExternalLink href={l.url}>{l.label}</ExternalLink></li>)}</ul> : <p className="mt-3 text-sm italic text-muted-foreground">No public links recorded.</p>}
        </section>
        {i.contact?.approvedForPublication && (
          <section className="border-t border-border pt-6">
            <h2 className="text-xl font-semibold tracking-tight">Contact</h2>
            <p className="mt-3 text-sm">{i.contact.url ? <ExternalLink href={i.contact.url}>{i.contact.label}</ExternalLink> : i.contact.label}</p>
          </section>
        )}
        <EmptyState
          title="Starting or connecting a campus community?"
          action={siteConfig.campusInterestUrl ? <ButtonLink href={siteConfig.campusInterestUrl} target="_blank" rel="noopener noreferrer">Get in touch<span className="sr-only"> (opens in a new tab)</span></ButtonLink> : undefined}
        >
          {siteConfig.campusInterestUrl ? "Tell the BSD team about your campus." : "A contact route for campus communities has not been configured yet."}
        </EmptyState>
      </Container>
    </PageShell>
  );
}
