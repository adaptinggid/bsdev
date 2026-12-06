import { PageShell } from "@/components/layout/page-shell";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PageShell>
      <Container narrow className="py-24 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-text">Error 404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">We could not find that page</h1>
        <p className="mt-4 text-lg text-foreground/80">The link may be out of date, or the page may not exist yet.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/pathways" variant="outline">Browse pathways</ButtonLink>
        </div>
      </Container>
    </PageShell>
  );
}
