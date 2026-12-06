import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { domainLabel, labelOf, LEVELS, OPPORTUNITY_TYPES, PATHWAY_STATUSES } from "@/content/taxonomy";
import type { Opportunity, Pathway, Resource } from "@/types/content";

function Block({ id, title, children, empty }: { id: string; title: string; children: ReactNode | null; empty: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-border pt-8">
      <h2 id={`${id}-h`} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="mt-4 text-base leading-relaxed text-foreground/85">{children ?? <p className="text-sm italic text-muted-foreground">{empty}</p>}</div>
    </section>
  );
}

const List = ({ items }: { items: string[] }) =>
  items.length ? (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Check aria-hidden="true" size={18} className="mt-1 shrink-0 text-primary-text" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  ) : null;

export type PathwayDetailProps = {
  pathway: Pathway;
  resources: Resource[];
  resourceById: Record<string, Resource>;
  related: Pathway[];
  prerequisitePathways: Pathway[];
  opportunities: Opportunity[];
};

export function PathwayDetail({ pathway: p, resources, resourceById, related, prerequisitePathways, opportunities }: PathwayDetailProps) {
  const modules = [...p.modules].sort((a, b) => a.order - b.order);
  const titleOf = (id: string) => modules.find((m) => m.id === id)?.title ?? id;

  const nav = [
    ["overview", "Overview"], ["audience", "Intended audience"], ["objectives", "Learning objectives"], ["entry", "Entry requirements"],
    ["prerequisites", "Prerequisite knowledge"], ["modules", "Curriculum modules"], ["resources", "Recommended resources"], ["exercises", "Practical exercises"],
    ["projects", "Projects"], ["outcomes", "Expected outcomes"], ["assessment", "Readiness criteria"], ["related", "Related pathways"],
    ["contribute", "Contribution opportunities"], ["next", "Next steps"],
  ];

  return (
    <Container className="grid gap-12 py-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="hidden lg:block">
        <nav aria-label="On this page" className="sticky top-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">On this page</p>
          <ul className="mt-4 space-y-2 border-l border-border pl-4 text-sm">
            {nav.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted-foreground hover:text-foreground hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="min-w-0 space-y-10">
        {p.status !== "published" && (
          <div role="note" className="rounded-[var(--radius-card)] border border-warning/40 bg-warning/10 p-4 text-sm leading-relaxed text-warning">
            <strong>{labelOf(PATHWAY_STATUSES, p.status)}.</strong> This pathway is not yet a finished curriculum. Sections marked “not yet defined” will be filled in once the content has been researched and reviewed.
          </div>
        )}

        <Block id="overview" title="Overview" empty="Not yet defined.">
          <p>{p.overview}</p>
        </Block>
        <Block id="audience" title="Intended audience" empty="Not yet defined.">{List({ items: p.audience })}</Block>
        <Block id="objectives" title="Learning objectives" empty="Learning objectives are not yet defined.">{List({ items: p.objectives })}</Block>
        <Block id="entry" title="Entry requirements" empty="Entry requirements are not yet defined.">{List({ items: p.entryRequirements })}</Block>
        <Block id="prerequisites" title="Prerequisite knowledge" empty="No prerequisite knowledge has been recorded.">
          {p.prerequisites.length || prerequisitePathways.length ? (
            <div className="space-y-4">
              {List({ items: p.prerequisites })}
              {prerequisitePathways.length > 0 && (
                <p>
                  Builds on:{" "}
                  {prerequisitePathways.map((x, i) => (
                    <span key={x.id}>
                      {i > 0 && ", "}
                      <Link href={`/pathways/${x.slug}`} className="font-semibold underline underline-offset-4">{x.title}</Link>
                    </span>
                  ))}
                </p>
              )}
            </div>
          ) : null}
        </Block>

        <Block id="modules" title="Curriculum modules" empty="Modules are not yet defined.">
          {modules.length ? (
            <ol className="space-y-5">
              {modules.map((m) => (
                <li key={m.id} className="rounded-[var(--radius-card)] border border-border bg-surface p-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid size-8 place-items-center rounded-full bg-foreground font-mono text-xs font-bold text-background">{m.order}</span>
                    <h3 className="text-lg font-semibold tracking-tight">{m.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{m.description}</p>
                  {m.prerequisites.length > 0 && (
                    <p className="mt-3 flex items-start gap-2 text-sm">
                      <Lock aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-muted-foreground" />
                      <span><strong>Requires:</strong> {m.prerequisites.map(titleOf).join(", ")}</span>
                    </p>
                  )}
                  {m.outcomes.length > 0 && <div className="mt-3 text-sm"><strong>Outcomes</strong>{List({ items: m.outcomes })}</div>}
                  {m.topics.length > 0 && (
                    <div className="mt-3 text-sm">
                      <strong>Topics</strong>
                      <ul className="mt-1 list-disc space-y-1 pl-5">
                        {m.topics.map((t) => (
                          <li key={t.title}>
                            {t.title}
                            {t.subtopics.length > 0 && <ul className="list-[circle] pl-5 text-muted-foreground">{t.subtopics.map((s) => <li key={s}>{s}</li>)}</ul>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {m.resourceIds.length > 0 && (
                    <p className="mt-3 text-sm">
                      <strong>Resources:</strong>{" "}
                      {m.resourceIds.map((id, i) => (
                        <span key={id}>
                          {i > 0 && ", "}
                          <Link href={`/resources/${resourceById[id]?.slug ?? id}`} className="font-semibold underline underline-offset-4">{resourceById[id]?.title ?? id}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                  {m.completionCriteria.length > 0 && <div className="mt-3 text-sm"><strong>Completion criteria</strong>{List({ items: m.completionCriteria })}</div>}
                </li>
              ))}
            </ol>
          ) : null}
        </Block>

        <Block id="resources" title="Recommended external resources" empty="No resources have been linked to this pathway yet.">
          {resources.length ? (
            <ul className="space-y-3">
              {resources.map((r) => (
                <li key={r.id} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
                  <Link href={`/resources/${r.slug}`} className="font-semibold underline underline-offset-4">{r.title}</Link>
                  <span className="text-sm text-muted-foreground">{r.publisher ?? "Publisher not recorded"}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </Block>
        <Block id="exercises" title="Practical exercises" empty="Exercises are not yet defined.">{List({ items: p.exercises })}</Block>
        <Block id="projects" title="Projects" empty="Projects are not yet defined.">{List({ items: p.projects })}</Block>
        <Block id="outcomes" title="Expected outcomes" empty="Expected outcomes are not yet defined.">{List({ items: p.outcomes })}</Block>
        <Block id="assessment" title="Readiness or assessment criteria" empty="Readiness criteria are not yet defined.">{List({ items: p.assessmentCriteria })}</Block>

        <Block id="related" title="Related pathways" empty="No related pathways have been linked yet.">
          {related.length ? (
            <ul className="space-y-2">
              {related.map((x) => (
                <li key={x.id}>
                  <Link href={`/pathways/${x.slug}`} className="font-semibold underline underline-offset-4">{x.title}</Link>
                  <span className="ml-2 text-sm text-muted-foreground">{domainLabel(x.domain)}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </Block>

        <Block id="contribute" title="Contribution opportunities" empty="No verified contribution opportunities are linked to this domain yet.">
          {opportunities.length ? (
            <ul className="space-y-3">
              {opportunities.map((o) => (
                <li key={o.id} className="flex flex-wrap items-center gap-2">
                  <a href={o.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                    {o.title}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <Badge tone="muted">{labelOf(OPPORTUNITY_TYPES, o.type)}</Badge>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-4 text-sm">
            <Link href="/contribute" className="inline-flex items-center gap-1 font-semibold text-primary-text hover:underline">
              Browse all opportunities <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </p>
        </Block>

        <Block id="next" title="Next recommended steps" empty="Next steps are not yet defined.">{List({ items: p.nextSteps })}</Block>
      </div>
    </Container>
  );
}

export const levelText = (level?: string) => labelOf(LEVELS, level) ?? "Entry level not yet set";
