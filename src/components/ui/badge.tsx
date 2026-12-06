import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeTone = "default" | "accent" | "muted" | "success" | "warning" | "dark";

const tones: Record<BadgeTone, string> = {
  default: "border-border bg-surface text-foreground",
  accent: "border-primary bg-primary text-primary-foreground",
  muted: "border-border bg-surface-muted text-muted-foreground",
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
  dark: "border-foreground bg-foreground text-background",
};

export function Badge({ tone = "default", children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium", tones[tone], className)}>{children}</span>;
}
