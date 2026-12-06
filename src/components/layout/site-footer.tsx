import Link from "next/link";
import { Wordmark } from "./wordmark";
import { Container } from "@/components/ui/container";
import { JoinButton } from "./join-button";
import { NAV_LINKS, siteConfig } from "@/lib/config";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-background">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-md">
          <Wordmark />
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{siteConfig.mission}</p>
          <p className="mt-4 text-sm text-muted-foreground">BSD is an initiative of {siteConfig.parent}.</p>
          <div className="mt-6">
            <JoinButton variant="dark" />
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...NAV_LINKS.filter((l) => l.href !== "/"), { href: "/about", label: "About" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Connect</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {siteConfig.contactEmail && (
              <li>
                <a href={`mailto:${siteConfig.contactEmail}`} className="hover:underline">
                  {siteConfig.contactEmail}
                </a>
              </li>
            )}
            {siteConfig.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            {!siteConfig.contactEmail && siteConfig.socials.length === 0 && <li className="text-muted-foreground">Official channels will be listed here once they are confirmed.</li>}
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="py-6">
          <p className="text-xs text-muted-foreground">
            © {year} {siteConfig.name}, an initiative of {siteConfig.parent}.
          </p>
        </Container>
      </div>
    </footer>
  );
}
