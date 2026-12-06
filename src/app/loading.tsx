export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="h-8 w-64 animate-pulse rounded bg-surface-muted" />
      <div className="mt-6 h-4 w-full max-w-xl animate-pulse rounded bg-surface-muted" />
      <div className="mt-3 h-4 w-full max-w-lg animate-pulse rounded bg-surface-muted" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
