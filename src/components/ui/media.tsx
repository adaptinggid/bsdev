import Image from "next/image";
import { cn } from "@/lib/utils/cn";

/**
 * Reusable image container with a fixed aspect ratio. Without a real image it renders a neutral
 * typographic placeholder, so final images can be added later without changing any layout.
 */
export function Media({ src, alt, ratio = "16/9", label, className }: { src?: string; alt?: string; ratio?: "16/9" | "4/3" | "1/1"; label?: string; className?: string }) {
  const aspect = ratio === "16/9" ? "aspect-video" : ratio === "4/3" ? "aspect-[4/3]" : "aspect-square";
  return (
    <div className={cn("relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface-muted", aspect, className)}>
      {src ? (
        <Image src={src} alt={alt ?? ""} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-4 text-center font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground" role="img" aria-label={label ? `Image placeholder: ${label}` : "Image placeholder"}>
          {label ?? "Image to be added"}
        </div>
      )}
    </div>
  );
}
