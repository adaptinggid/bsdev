"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Something went wrong</h1>
      <p className="mt-3 text-foreground/80">This page could not be displayed. You can try again, or return to the homepage.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <Link href="/" className="inline-flex h-11 items-center rounded-full border border-foreground/80 px-5 text-sm font-semibold hover:bg-foreground hover:text-background">Homepage</Link>
      </div>
    </main>
  );
}
