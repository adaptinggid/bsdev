import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";
import { isExternalHref } from "@/lib/utils/safe-url";

type Variant = "primary" | "dark" | "outline" | "outlineOnDark" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 select-none disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-[#ff6f3c] active:bg-[#dc4f1d]",
  dark: "bg-secondary text-secondary-foreground hover:bg-[#2c2c2c]",
  outline: "border border-foreground/80 text-foreground hover:bg-foreground hover:text-background",
  outlineOnDark: "border border-background/40 text-background hover:bg-background hover:text-foreground",
  ghost: "text-foreground hover:bg-surface-muted",
};

const sizes: Record<Size, string> = { md: "h-11 px-5 text-sm", lg: "h-13 px-7 text-base" };

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({ variant, size, className, type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}

/** Internal links use next/link; absolute http(s) links render a normal anchor (used for the separate waitlist site). */
export function ButtonLink({ href, variant, size, className, ...props }: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; variant?: Variant; size?: Size }) {
  const cls = buttonClasses(variant, size, className);
  return isExternalHref(href) ? <a href={href} className={cls} {...props} /> : <Link href={href} className={cls} {...props} />;
}
