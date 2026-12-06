import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

export function EmptyState({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-[var(--radius-card)] border border-dashed border-foreground/25 bg-surface/50 px-6 py-12 text-center">
      <span aria-hidden="true" className="mx-auto grid size-11 place-items-center rounded-full bg-surface-muted text-foreground">
        <Inbox size={20} />
      </span>
      <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
      <div className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{children}</div>
      {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  );
}
