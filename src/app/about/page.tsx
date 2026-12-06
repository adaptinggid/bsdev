import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { PageHeader } from "@/components/layout/page-header";
import { Container } from "@/components/ui/container";
import { JoinButton } from "@/components/layout/join-button";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About BSD",
  description: "What Bitcoin Student Developers is, why it exists, its mission and vision, and its relationship with BitEdu Network.",
  alternates: { canonical: "/about" },
};

const Block = ({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) => (
  <section id={id} aria-labelledby={`${id ?? title}-h`.replace(/\s+/g, "-")} className="border-t border-border pt-8">
    <h2 id={`${id ?? title}-h`.replace(/\s+/g, "-")} className="text-2xl font-semibold tracking-tight">{title}</h2>
    <div className="mt-3 space-y-4 text-base leading-relaxed text-foreground/85">{children}</div>
  </section>
);

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="About" title="About Bitcoin Student Developers" description={siteConfig.positioning} />
      <Container narrow className="space-y-10 py-12">
        <Block title="What BSD is">
          <p>Bitcoin Student Developers (BSD) is an initiative of {siteConfig.parent}. It helps students and aspiring contributors move from curiosity about Bitcoin to technical understanding, practical development and meaningful participation in open source.</p>
          <p>BSD is intended as a sustained journey rather than a short bootcamp or an awareness campaign. This website organises that journey and links to the best external platforms along the way.</p>
        </Block>
        <Block title="Why it exists">
          <p>Many people meet Bitcoin through technology, finance or community activity, but the route from general interest to building and contributing is not always clear. BSD exists to make that route easier to see and follow, for beginners and for experienced developers alike.</p>
        </Block>
        <Block title="Mission">
          <p>{siteConfig.mission}</p>
        </Block>
        <Block title="Vision">
          <p>{siteConfig.vision}</p>
        </Block>
        <Block title="Relationship with BitEdu Network">
          <p>BSD is established by {siteConfig.parent} and is part of its work. It is not a separate organisation.</p>
        </Block>
        <Block title="African focus">
          <p>Africa is BSD’s primary focus, and the platform is open to learners and contributors elsewhere. The University of Ilorin (UNILORIN) is the initial pilot and coordination base. BSD is not restricted to UNILORIN or to any single country.</p>
        </Block>
        <Block title="From learning to contribution">
          <p>Each pathway is meant to connect to practical development and, in time, to real contribution. BSD organises the journey; it does not try to replace GitHub, community chat platforms or the publishers of learning material.</p>
        </Block>
        <Block id="join" title="Join BSD">
          {siteConfig.waitlistUrl ? (
            <>
              <p>Register your interest on the official BSD waitlist. Registering is an expression of interest and does not guarantee a place in a specific programme or team.</p>
              <JoinButton size="lg" />
            </>
          ) : (
            <p>The BSD waitlist link has not been configured for this deployment. The site owner can set <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-sm">NEXT_PUBLIC_WAITLIST_URL</code> to enable every “Join BSD” button.</p>
          )}
        </Block>
      </Container>
    </PageShell>
  );
}
