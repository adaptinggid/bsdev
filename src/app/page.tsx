import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { EcosystemLinks, Hero, Introduction, JoinSection, Journey, NetworkTeaser, PathwaysPreview } from "@/components/home/home-sections";
import { getPathways } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <Introduction />
      <Journey />
      <PathwaysPreview pathways={getPathways()} />
      <NetworkTeaser />
      <EcosystemLinks />
      <JoinSection />
    </PageShell>
  );
}
