import { cn } from "@/lib/utils/cn";

/** Generated BSD mark. Swap for the official logo asset when it is supplied (see README). */
export function Wordmark({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className={cn("grid h-9 min-w-9 place-items-center rounded-lg px-1.5 font-mono text-[13px] font-bold tracking-tight", onDark ? "bg-background text-foreground" : "bg-foreground text-background")}
      >
        BSD<span className="text-primary">.</span>
      </span>
      <span className={cn("text-[15px] font-semibold leading-tight tracking-tight max-[420px]:hidden", onDark ? "text-background" : "text-foreground")}>Bitcoin Student Developers</span>
      <span className="sr-only min-[421px]:hidden">Bitcoin Student Developers</span>
    </span>
  );
}
