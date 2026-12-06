/** Returns the URL only if it is a plain http(s) link; anything else (javascript:, data:, ...) is rejected. */
export function safeHttpUrl(value: string | undefined | null): string | null {
  if (!value) return null;
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

export const isExternalHref = (href: string) => /^https?:\/\//i.test(href);
