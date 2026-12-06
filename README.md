# Bitcoin Student Developers (BSD): Platform

The main BSD website: a discovery, learning and contribution hub for student Bitcoin developers across Africa. BSD is an initiative of BitEdu Network.

Next.js (App Router), TypeScript (strict), Tailwind CSS 4, Lucide icons, Zod, MapLibre GL JS. No database, no authentication, no admin dashboard. Content lives in typed files and is validated at build time.

> This is a **separate project** from the BSD waitlist site. It shares the same stack and design tokens, and every "Join BSD" button links to the waitlist through one setting (`NEXT_PUBLIC_WAITLIST_URL`). The waitlist form is deliberately not rebuilt here.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install                 # also copies the map worker into /public
cp .env.example .env.local  # PowerShell: copy .env.example .env.local
npm run dev                 # http://localhost:3000
```

Checks: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

## Configuration (all optional, all public values)

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL of this site. Used for metadata and the sitemap |
| `NEXT_PUBLIC_WAITLIST_URL` | Full waitlist URL, for example `https://<waitlist-site>/join`. Drives every "Join BSD" button. If empty, buttons go to `/about#join`, which says the link is not configured |
| `NEXT_PUBLIC_MAP_STYLE_URL` | A MapLibre style JSON URL you are licensed to use. If empty, the map is replaced by a notice and the directory still works |
| `NEXT_PUBLIC_CAMPUS_INTEREST_URL` | Where "connect a campus community" buttons go. Hidden if empty |
| `NEXT_PUBLIC_PROJECT_SUBMISSION_URL` | Where "Submit a project" goes. Hidden if empty |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `..._X_URL`, `..._LINKEDIN_URL`, `..._GITHUB_URL`, `..._WHATSAPP_COMMUNITY_URL` | Footer contact and social links. Each appears only when set |

`NEXT_PUBLIC_` values are fixed at build time: after changing one on Vercel, redeploy.

## Routes

`/` home, `/pathways`, `/pathways/[slug]`, `/resources`, `/resources/[slug]`, `/network` (map and directory), `/network/[slug]`, `/contribute`, `/communities`, `/showcase`, `/about`, plus `sitemap.xml`, `robots.txt`, a 404 page, an error boundary and a loading state. Unknown slugs return a proper 404.

## Content architecture

```
src/content/        The content itself (edit these files)
  taxonomy.ts         Domains, levels, statuses, types. Filters follow this automatically
  pathways.ts  resources.ts  institutions.ts  communities.ts  opportunities.ts  projects.ts
src/types/content.ts  Zod schemas and TypeScript types for every record
src/lib/content/      Validation (runs at build) and the data-access functions pages call
  view-models.ts      Turns records into cards and filter options
src/components/       ui, layout, home, pathways, network, shared (search and filter directory)
```

A broken record (bad URL, duplicate slug, unknown resource id, a module placed before its prerequisite) **fails the build with a readable message** instead of reaching visitors. To move to a CMS or database later, replace the functions in `src/lib/content/index.ts`; the pages do not change.

### What the shipped content contains (and does not)

- **Institutions, communities, opportunities, projects: empty.** No institution, chapter, pin, partner, deadline or project has been invented. Each page shows an honest empty state until real records are added.
- **Pathways:** one outline, *Developer Foundations* (programming fundamentals, command line, Git, testing), taken from the cross-cutting foundations named in the BSD brief. It is labelled **Outline only**, and its objectives, exercises and assessment criteria show "not yet defined". It is not a curriculum.
- **Resources:** three real external links (Bitcoin Developer Guide, Git reference documentation, GitHub Learn: Skills), each marked **Unreviewed**, with licence and last-checked recorded as "not recorded". Review each one and update its status, licence and date before presenting it as verified.

### Add content

Add an object to the relevant file. Example, a resource:

```ts
{
  id: "example-resource", slug: "example-resource",
  title: "…", description: "…", publisher: "…",
  url: "https://…", type: "documentation", domain: "protocol-core",
  access: "open", license: "…", verification: "verified", lastChecked: "2026-12-01",
}
```

A verified community on the map needs real, checked coordinates:

```ts
{ id: "…", slug: "…", name: "…", country: "…", city: "…", status: "verified",
  coordinates: { lat: 0, lng: 0 }, verifiedAt: "2026-12-01" }
```

Only add a status (`interested`, `registered`, `verified`, `active`, `inactive`) the evidence supports. Contact details are shown only when `contact.approvedForPublication` is `true`.

## The map

- MapLibre GL JS, loaded only on `/network`, and only when verified records exist. No commercial token is hard-coded and nothing is geolocated.
- Set `NEXT_PUBLIC_MAP_STYLE_URL` to a style you have the right to use. Open-source rendering does not make tile data free to use; check your provider's terms and attribution.
- MapLibre's web worker is copied to `public/maplibre-gl-worker.mjs` by `scripts/copy-maplibre-worker.mjs` (runs on install, dev and build) and registered with `setWorkerUrl`. This is needed because the bundler does not load the worker by itself.
- Markers are real buttons (keyboard reachable). Everything on the map is also in the directory beside it, and status is always shown with an icon plus text, never colour alone. Below 1024 px the page offers a List/Map toggle.

## Design system

`src/app/globals.css` defines semantic tokens (`background`, `foreground`, `surface`, `surface-muted`, `primary`, `primary-foreground`, `primary-text`, `secondary`, `border`, `muted-foreground`, `success`, `warning`, `destructive`, `focus-ring`) built from the BSD palette: cream `#F5EFE3`, orange `#F15A24`, near-black `#171717`, sand `#E7DED0`, taupe `#71685E`. Components use these names, not raw colours. Small orange text uses `primary-text` (`#C2410C`) for contrast on cream.

Images: use `src/components/ui/media.tsx` (fixed aspect ratios, neutral placeholder, alt text). The logo is a generated "BSD." mark in `src/components/layout/wordmark.tsx` and `src/lib/og.tsx`; replace both with the official asset when it is supplied.

## Deploy to Vercel

1. Push to a GitHub repository and import it at vercel.com/new (framework: Next.js, defaults).
2. Add the environment variables you want from the table above.
3. Deploy, then set `NEXT_PUBLIC_SITE_URL` to the deployment URL and redeploy.
4. Open the live site and check: every nav link, the Join BSD button (it should reach the waitlist), search and filters on `/resources`, the mobile menu, and `/sitemap.xml`.

## Verification performed

- `lint`, `typecheck`, 11 unit tests and the production build pass. Tests cover content validation (bad URLs, duplicate slugs, broken references, module order, projects needing a link), the search and filter logic, URL safety, and that no network, community, opportunity or project records are shipped.
- Real-browser checks of all 12 routes: status codes, one `h1`, landmarks, titles, every internal link (none broken), unknown slugs return 404, the Join BSD fallback, active-nav marking, keyboard focus order, resource search and filters (including the no-results state and clearing), external-link attributes, all four empty states, the pathway detail template (14 sections, prerequisite display, draft banner), no horizontal overflow at 375 px on every route, and the mobile drawer (opens, Escape closes, closes on navigation). No console errors.
- The network explorer and map were tested on a **temporary copy** with three fictional records and a local blank map style (then deleted): filters, search, selection, marker clicks, the mobile List/Map toggle, the institution detail template (unapproved contact hidden), and that a GeoJSON layer is drawn by the worker with no console errors.
- **Not verified:** a real tile provider's style (none configured), deployment on Vercel, screen reader testing, and measured Core Web Vitals. Run Lighthouse on the deployed site.

## Known limitations

- Search and filters are client-side over the full list, which suits a small content library. Use server-side search or a service if the content grows large. Filter state is not kept in the URL.
- No pathway progress tracking, accounts, social profiles, messaging, custom issue tracker or admin dashboard (out of scope for this release).
- `/showcase` and communities link out to the project or community directly; there is no per-project page.
- If this site is merged into the existing waitlist repository instead, move `src/`, `scripts/` and the config files, and keep one set of Tailwind tokens. The waitlist's `/join` route and API stay untouched.
