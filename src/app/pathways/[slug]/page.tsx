import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { PathwayDetail } from "@/components/pathways/pathway-detail";
import { Badge } from "@/components/ui/badge";
import { getOpportunities, getPathway, getPathways, getResourcesForPathway, getResources } from "@/lib/content";
import { domainLabel, labelOf, LEVELS, PATHWAY_STATUSES } from "@/content/taxonomy";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPathways().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPathway(slug);
  if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/pathways/${p.slug}` } };
}

export default async function PathwayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPathway(slug);
  if (!p) notFound();
  const all = getPathways();
  const byId = (ids: string[]) => ids.map((id) => all.find((x) => x.id === id)).filter((x) => x !== undefined);
  const resourceById = Object.fromEntries(getResources().map((r) => [r.id, r]));

  return (
    <PageShell>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pathways", href: "/pathways" }, { label: p.title }]}
        eyebrow={domainLabel(p.domain)}
        title={p.title}
        description={p.description}
      >
        <div className="flex flex-wrap gap-2">
          <Badge tone={p.status === "published" ? "success" : "warning"}>{labelOf(PATHWAY_STATUSES, p.status)}</Badge>
          <Badge>{labelOf(LEVELS, p.level) ?? "Entry level not yet set"}</Badge>
        </div>
      </PageHeader>
      <PathwayDetail
        pathway={p}
        resources={getResourcesForPathway(p.id)}
        resourceById={resourceById}
        related={byId(p.relatedPathways)}
        prerequisitePathways={byId(p.prerequisitePathways)}
        opportunities={getOpportunities().filter((o) => o.domain === p.domain)}
      />
    </PageShell>
  );
}
