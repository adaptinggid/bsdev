import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function Container({ children, className, narrow = false }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={cn("mx-auto w-full px-5 sm:px-8", narrow ? "max-w-3xl" : "max-w-6xl", className)}>{children}</div>;
}

type Tone = "plain" | "surface" | "dark";
const tones: Record<Tone, string> = {
  plain: "",
  surface: "border-y border-border bg-surface/60",
  dark: "bg-secondary text-secondary-foreground",
};

/** Full-width editorial band. Use `tone` to create rhythm instead of wrapping everything in cards. */
export function Section({ children, tone = "plain", className, id, labelledBy }: { children: ReactNode; tone?: Tone; className?: string; id?: string; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-16 sm:py-20 lg:py-24", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return <p className={cn("font-mono text-xs font-semibold uppercase tracking-[0.14em]", onDark ? "text-primary" : "text-primary-text")}>{children}</p>;
}

export function SectionHeading({ id, eyebrow, title, description, onDark = false, as: Tag = "h2" }: { id?: string; eyebrow?: string; title: string; description?: string; onDark?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
      <Tag id={id} className={cn("mt-3 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl", Tag === "h1" && "sm:text-5xl")}>
        {title}
      </Tag>
      {description && <p className={cn("mt-4 text-lg leading-relaxed", onDark ? "text-background/75" : "text-foreground/80")}>{description}</p>}
    </div>
  );
}
