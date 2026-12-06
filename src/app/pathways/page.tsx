import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { JoinSection } from "@/components/home/home-sections";
import { Container, Section } from "@/components/ui/container";
import { Directory } from "@/components/shared/directory";
import { getPathways } from "@/lib/content";
import { pathwayFilters, pathwayItems } from "@/lib/content/view-models";
import { DOMAINS } from "@/content/taxonomy";

export const metadata: Metadata = {
  title: "Learning pathways",
  description: "Structured Bitcoin development learning pathways with entry requirements, prerequisites and clear next steps, for beginners and experienced developers.",
  alternates: { canonical: "/pathways" },
};

export default function PathwaysPage() {
  const pathways = getPathways();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Pathways"
        title="Structured routes into Bitcoin development"
        description="A pathway explains where to start, what you need to know first, what to learn next and how it leads to building and contribution. You do not have to follow every pathway, and experienced developers can enter at the point that fits."
      />
      <Container className="py-12">
        <Directory
          items={pathwayItems(pathways)}
          filters={pathwayFilters(pathways)}
          searchLabel="Search pathways"
          noun="pathways"
          emptyTitle="Pathways are being prepared"
          emptyBody="The first pathways will be listed here once their content has been researched and reviewed."
        />
      </Container>
      <Section tone="surface" labelledBy="areas-heading">
        <h2 id="areas-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Technical areas</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          BSD is organising pathways around these domains. Listing a domain here does not mean a pathway for it has launched: only the pathways in the directory above exist so far.
        </p>
        <ul className="mt-10 grid gap-x-10 border-t border-border sm:grid-cols-2">
          {DOMAINS.map((d) => {
            const count = pathways.filter((p) => p.domain === d.id).length;
            return (
              <li key={d.id} className="border-b border-border py-4">
                <h3 className="text-base font-semibold tracking-tight">{d.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>
                <p className="mt-2 text-xs font-medium text-muted-foreground">
                  {count > 0 ? (
                    <Link href="/pathways" className="underline underline-offset-4">
                      {count} pathway outline listed
                    </Link>
                  ) : (
                    "No pathway published yet"
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>
      <JoinSection />
    </PageShell>
  );
}
