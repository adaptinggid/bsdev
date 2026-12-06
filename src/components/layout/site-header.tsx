"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Menu, X } from "lucide-react";
import { Wordmark } from "./wordmark";
import { JoinButton } from "./join-button";
import { NAV_LINKS } from "@/lib/config";
import { cn } from "@/lib/utils/cn";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getScrolled = () => window.scrollY > 8;
const getServerScrolled = () => false;

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export function SiteHeader() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribe, getScrolled, getServerScrolled);
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // The native <dialog> gives the mobile drawer focus trapping and Escape-to-close for free.
  useEffect(() => {
    const d = drawer.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <header className={cn("sticky top-0 z-50 border-b transition-colors duration-200", scrolled ? "border-border bg-background/95 backdrop-blur-sm" : "border-transparent bg-background")}>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="Bitcoin Student Developers, home" className="rounded-lg">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((l) => {
              const active = isActive(pathname, l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-surface-muted", active ? "text-foreground" : "text-foreground/70 hover:text-foreground")}
                  >
                    {l.label}
                    {active && <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded bg-primary" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <JoinButton />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-foreground hover:bg-surface-muted lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" size={22} />
          </button>
        </div>
      </div>

      <dialog
        ref={drawer}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === drawer.current && setOpen(false)}
        className="bsd-drawer fixed inset-y-0 left-auto right-0 m-0 h-full max-h-none w-[min(22rem,90vw)] max-w-none bg-background p-0 text-foreground shadow-soft"
      >
        <div className="flex h-full flex-col px-5 py-4">
          <div className="flex items-center justify-between">
            <Wordmark />
            <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-surface-muted" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X aria-hidden="true" size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6 flex-1 overflow-y-auto">
            <ul className="divide-y divide-border border-y border-border">
              {NAV_LINKS.map((l) => {
                const active = isActive(pathname, l.href);
                return (
                  <li key={l.href}>
                    <Link href={l.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={cn("flex min-h-12 items-center justify-between py-3 text-lg font-medium", active && "text-primary-text")}>
                      {l.label}
                      {active && <span aria-hidden="true" className="size-2 rounded-full bg-primary" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="pt-4">
            <JoinButton size="lg" className="w-full" />
          </div>
        </div>
      </dialog>
    </header>
  );
}
