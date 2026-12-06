import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { NetworkExplorer, type NetworkInstitution } from "@/components/network/network-explorer";
import { NETWORK_STATUSES, labelOf } from "@/content/taxonomy";
import { siteConfig } from "@/lib/config";
import { getInstitutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "African student developer network",
  description: "Discover student developer communities across African institutions on a map and in a directory, with a clear verification status for each community.",
  alternates: { canonical: "/network" },
};

export default function NetworkPage() {
  const institutions: NetworkInstitution[] = getInstitutions().map((i) => ({
    slug: i.slug,
    name: i.name,
    country: i.country,
    city: i.city,
    communityName: i.communityName,
    status: i.status,
    statusLabel: labelOf(NETWORK_STATUSES, i.status) ?? i.status,
    description: i.description,
    coordinates: i.coordinates,
  }));
  return (
    <PageShell>
      <PageHeader
        eyebrow="Network"
        title="Student developer communities across Africa"
        description="Find communities by institution. Each community carries a status (interested, registered, verified, active or inactive) so you can see what is confirmed. The list below always contains everything shown on the map."
      />
      <Container className="py-12">
        <NetworkExplorer institutions={institutions} mapStyleUrl={siteConfig.mapStyleUrl} interestUrl={siteConfig.campusInterestUrl} />
      </Container>
    </PageShell>
  );
}
