import Link from "next/link";
import { ArrowRight, BookOpen, GitBranch, Map as MapIcon, Users, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { JoinButton } from "@/components/layout/join-button";
import { PathwayGraphic } from "./pathway-graphic";
import { DOMAINS, labelOf, PATHWAY_STATUSES, domainLabel } from "@/content/taxonomy";
import { siteConfig } from "@/lib/config";
import type { Pathway } from "@/types/content";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden">
      <Container className="grid items-center gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8 lg:pb-28 lg:pt-20">
        <div className="bsd-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
            An initiative of {siteConfig.parent}
          </p>
          <h1 id="hero-heading" className="mt-6 text-[clamp(2.5rem,6.6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
            Learn Bitcoin. Build What Matters. Contribute to{" "}
            <span className="underline decoration-primary decoration-[0.09em] underline-offset-[0.1em]">Open Source.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80 sm:text-xl">{siteConfig.description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/pathways" size="lg">
              Explore Pathways
              <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
            <ButtonLink href="/network" variant="outline" size="lg">
              Discover the Network
            </ButtonLink>
          </div>
        </div>
        <div className="bsd-fade-up relative mx-auto aspect-[24/25] w-full max-w-md rounded-3xl border border-border bg-surface-muted/50 p-3 lg:max-w-none" style={{ animationDelay: "120ms" }}>
          <PathwayGraphic />
        </div>
      </Container>
    </section>
  );
}

export function Introduction() {
  const blocks = [
    { title: "Who it serves", text: "Students with no programming experience, developers who are new to Bitcoin, and Bitcoin developers looking for technical communities. Every entry level is welcome." },
    { title: "Why it exists", text: "Interest in Bitcoin is not always followed by a clear route into technical understanding, practical development and open-source contribution. BSD organises that route." },
    { title: "What you can do here", text: "Find a learning pathway, locate trusted resources, discover communities and contribution opportunities, and see where student developers are building across Africa." },
  ];
  return (
    <Section tone="surface" labelledBy="intro-heading">
      <SectionHeading id="intro-heading" eyebrow="What BSD is" title="A guide to the journey, not another platform." description={siteConfig.positioning} />
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        BSD organises the path from curiosity to contribution and links to the best external platforms along the way. It does not replace them.
      </p>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {blocks.map((b) => (
          <div key={b.title} className="border-t-2 border-foreground pt-5">
            <h3 className="text-lg font-semibold tracking-tight">{b.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

const STAGES = [
  { n: "01", title: "Discover", text: "Find out what Bitcoin development involves and where you fit." },
  { n: "02", title: "Learn", text: "Build technical foundations through structured pathways." },
  { n: "03", title: "Build", text: "Turn knowledge into working projects and experiments." },
  { n: "04", title: "Contribute", text: "Take part in open-source work, research and documentation." },
  { n: "05", title: "Connect", text: "Meet peers and the wider developer community." },
  { n: "06", title: "Lead", text: "Help others learn and build in turn." },
];

export function Journey() {
  return (
    <Section labelledBy="journey-heading">
      <SectionHeading id="journey-heading" eyebrow="The development journey" title="Six stages, not a fixed syllabus." description="This is the progression BSD is built around. It is a guide to the journey, not a certification sequence, and you can enter at the stage that suits you." />
      <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
        {STAGES.map((s, i) => (
          <li key={s.n} className="relative border-t-2 border-foreground pt-5">
            <span aria-hidden="true" className={`absolute -top-[7px] left-0 size-3 rounded-full border-2 border-foreground ${i === STAGES.length - 1 ? "bg-primary" : "bg-background"}`} />
            <span className="font-mono text-xs font-semibold text-primary-text">{s.n}</span>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function PathwaysPreview({ pathways }: { pathways: Pathway[] }) {
  return (
    <Section tone="surface" labelledBy="pathways-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading id="pathways-heading" eyebrow="Learning pathways" title="Find a route that fits where you are." description="Pathways are published as they are developed and reviewed. The areas below are the technical domains BSD is organising its content around." />
        <ButtonLink href="/pathways" variant="outline">
          All pathways
        </ButtonLink>
      </div>
      <ul className="mt-12 grid gap-x-10 gap-y-0 border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {DOMAINS.slice(0, 6).map((d) => (
          <li key={d.id} className="border-b border-border py-4">
            <h3 className="text-base font-semibold tracking-tight">{d.label}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>
          </li>
        ))}
      </ul>
      <div className="mt-12">
        {pathways.length === 0 ? (
          <EmptyState title="Pathways are being prepared">The first learning pathways will appear here once their content has been reviewed.</EmptyState>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pathways.slice(0, 3).map((p) => (
              <li key={p.id}>
                <Link href={`/pathways/${p.slug}`} className="block h-full rounded-[var(--radius-card)] border border-border bg-surface p-5 transition-colors hover:border-foreground/60">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-text">{domainLabel(p.domain)}</p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  <div className="mt-4">
                    <Badge tone={p.status === "published" ? "success" : "warning"}>{labelOf(PATHWAY_STATUSES, p.status)}</Badge>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}

export function NetworkTeaser() {
  return (
    <Section tone="dark" labelledBy="network-heading">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading id="network-heading" eyebrow="The African developer network" title="Student developer communities, mapped by institution." description="BSD aims to connect student developer communities across African institutions. Communities appear on the map only after their details have been verified." onDark />
          <div className="mt-8">
            <ButtonLink href="/network" size="lg">
              Explore the network
              <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
          </div>
        </div>
        <div className="rounded-[var(--radius-card)] border border-background/20 p-6">
          <MapIcon aria-hidden="true" size={26} className="text-primary" />
          <p className="mt-4 text-sm leading-relaxed text-background/75">
            A waitlist registration does not make an institution an active BSD community. The network separates interested, registered, verified and active communities so that what you see is accurate.
          </p>
        </div>
      </div>
    </Section>
  );
}

export function EcosystemLinks() {
  const items = [
    { href: "/resources", Icon: BookOpen, title: "Curated resources", text: "Trusted external documentation, books, courses and tools, organised by pathway and domain. BSD links to the original publishers." },
    { href: "/contribute", Icon: GitBranch, title: "Contribute to projects", text: "Find real opportunities to contribute, from documentation and testing to code, research and programmes. Contribution is broader than writing code." },
    { href: "/communities", Icon: Users, title: "Find communities", text: "Discover official BSD, campus and external developer communities, with clear labels for who manages each one." },
    { href: "/showcase", Icon: Sparkles, title: "Builder showcase", text: "Explore projects and the work behind them. The showcase highlights work, not follower counts." },
  ];
  return (
    <Section labelledBy="eco-heading">
      <SectionHeading id="eco-heading" eyebrow="Resources and contribution" title="From learning to practical participation." description="BSD connects structured learning with real ecosystem activity, so each step leads to the next." />
      <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {items.map(({ href, Icon, title, text }) => (
          <li key={href} className="flex gap-5 border-t border-border pt-6">
            <Icon aria-hidden="true" size={26} strokeWidth={1.6} className="mt-1 shrink-0" />
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                <Link href={href} className="hover:underline">{title}</Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              <Link href={href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary-text hover:underline">
                Open {title.toLowerCase()}
                <ArrowRight aria-hidden="true" size={14} />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function JoinSection() {
  return (
    <Section labelledBy="join-heading" className="pt-0 sm:pt-0 lg:pt-0">
      <div className="rounded-[2rem] bg-secondary px-6 py-14 text-center text-secondary-foreground sm:px-12 lg:py-20">
        <Eyebrow onDark>Join BSD</Eyebrow>
        <h2 id="join-heading" className="mx-auto mt-3 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
          Be part of the next generation of Bitcoin developers.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-background/75">Register your interest on the official BSD waitlist. Registering is an expression of interest and does not guarantee a place in a specific programme.</p>
        <div className="mt-9">
          <JoinButton size="lg" />
        </div>
      </div>
    </Section>
  );
}
