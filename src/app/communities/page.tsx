import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { JoinSection } from "@/components/home/home-sections";
import { Container } from "@/components/ui/container";
import { Directory } from "@/components/shared/directory";
import { getCommunities } from "@/lib/content";
import { communityFilters, communityItems } from "@/lib/content/view-models";

export const metadata: Metadata = {
  title: "Communities",
  description: "A directory of official BSD, campus and external developer communities, with clear labels showing who manages each one.",
  alternates: { canonical: "/communities" },
};

export default function CommunitiesPage() {
  const communities = getCommunities();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Communities"
        title="Find the right developer community"
        description="BSD makes existing communities easier to find rather than starting another discussion platform. Each entry says whether it is managed by BSD, affiliated, or independent. External communities are not BSD partners unless stated."
      />
      <Container className="py-12">
        <Directory
          items={communityItems(communities)}
          filters={communityFilters(communities)}
          searchLabel="Search communities"
          noun="communities"
          emptyTitle="Communities will be listed here"
          emptyBody="Communities appear once their public join link and ownership have been verified. Official BSD community channels will be added when they are confirmed."
        />
      </Container>
      <JoinSection />
    </PageShell>
  );
}
