import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container, Eyebrow } from "@/components/ui/container";

export function PageHeader({ eyebrow, title, description, breadcrumbs, children }: { eyebrow?: string; title: string; description?: string; breadcrumbs?: { label: string; href?: string }[]; children?: ReactNode }) {
  return (
    <div className="border-b border-border">
      <Container className="py-12 sm:py-16">
        {breadcrumbs && <div className="mb-6"><Breadcrumbs items={breadcrumbs} /></div>}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/80">{description}</p>}
        {children && <div className="mt-6">{children}</div>}
      </Container>
    </div>
  );
}
