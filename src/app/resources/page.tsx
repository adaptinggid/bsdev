import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { Directory } from "@/components/shared/directory";
import { getResources } from "@/lib/content";
import { resourceFilters, resourceItems } from "@/lib/content/view-models";

export const metadata: Metadata = {
  title: "Learning resources",
  description: "A curated directory of external Bitcoin development learning resources, organised by pathway, domain and difficulty, with links to the original publishers.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  const resources = getResources();
  return (
    <PageShell>
      <PageHeader
        eyebrow="Resources"
        title="Trusted resources, organised for learners"
        description="BSD organises and contextualises learning resources. Everything here links to the original publisher: BSD does not host or reproduce third-party content, and entries marked Unreviewed have not yet been reviewed by BSD."
      />
      <Container className="py-12">
        <Directory
          items={resourceItems(resources)}
          filters={resourceFilters(resources)}
          searchLabel="Search resources"
          noun="resources"
          emptyTitle="Resources are being collected"
          emptyBody="Verified resources will be listed here, each with its publisher, licence and verification status."
        />
      </Container>
    </PageShell>
  );
}
