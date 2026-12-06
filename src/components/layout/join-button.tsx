import { ButtonLink } from "@/components/ui/button";
import { joinHref } from "@/lib/config";

/** Every "Join BSD" call to action goes through here so the waitlist URL is configured in one place. */
export function JoinButton({ variant = "primary", size = "md", className, label = "Join BSD" }: { variant?: "primary" | "dark" | "outline" | "outlineOnDark"; size?: "md" | "lg"; className?: string; label?: string }) {
  return (
    <ButtonLink href={joinHref} variant={variant} size={size} className={className}>
      {label}
    </ButtonLink>
  );
}
