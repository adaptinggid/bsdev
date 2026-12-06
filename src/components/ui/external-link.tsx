import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { safeHttpUrl } from "@/lib/utils/safe-url";
import { cn } from "@/lib/utils/cn";

/** Safe external link: validates the URL, opens in a new tab without leaking the opener, and announces that to screen readers. */
export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const safe = safeHttpUrl(href);
  if (!safe) return <span className={className}>{children}</span>;
  return (
    <a href={safe} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-1 font-semibold underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground", className)}>
      {children}
      <ArrowUpRight aria-hidden="true" size={16} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
