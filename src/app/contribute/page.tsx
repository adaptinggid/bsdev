import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Container, Section } from "@/components/ui/container";
import { Directory } from "@/components/shared/directory";
import { OPPORTUNITY_TYPES } from "@/content/taxonomy";
import { getOpportunities } from "@/lib/content";
import { opportunityFilters, opportunityItems } from "@/lib/content/view-models";

export const metadata: Metadata = {
  title: "Contribute",
  description: "Discover ways to contribute to Bitcoin open source, from documentation and testing to code, research, programmes and grants, with links to the original sources.",
  alternates: { canonical: "/contribute" },
};

export default function ContributePage() {
  const opportunities = getOpportunities();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Contribute"
        title="Practical ways to take part in Bitcoin open source"
        description="Contributing is broader than writing complex code. Documentation, testing, review, research and writing all matter. BSD links to the original repository or programme and never replaces it."
      />
      <Container className="py-12">
        <Directory
          items={opportunityItems(opportunities)}
          filters={opportunityFilters(opportunities)}
          searchLabel="Search opportunities"
          noun="opportunities"
          emptyTitle="No verified opportunities yet"
          emptyBody="Opportunities will be listed here as they are verified, each with its source, deadline (when confirmed) and last-checked date. Nothing is shown until it has been checked."
        />
      </Container>
      <Section tone="surface" labelledBy="types-heading">
        <h2 id="types-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Kinds of contribution</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">The types BSD will list. A type appearing here does not mean listings exist for it yet.</p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {OPPORTUNITY_TYPES.map((t) => (
            <li key={t.id} className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm">{t.label}</li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted-foreground">
          New to this? Start with the <Link href="/pathways/developer-foundations" className="font-semibold underline underline-offset-4">Developer Foundations outline</Link>.
        </p>
      </Section>
    </PageShell>
  );
}
