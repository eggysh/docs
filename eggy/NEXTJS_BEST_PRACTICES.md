# Next.js App Router Best-Practices Specification (Non-Negotiable)

This document defines the **immutable Next.js App Router architecture, React 19 purity, URL state, and technical SEO specification** for `.`. Every AI coding agent and human contributor modifying Next.js routes, layouts, hooks, server actions, or components **MUST** obey every rule in this specification and pass `node scripts/verify-nextjs-best-practices.mjs`.

---

## 1. Official `shadcn` Primitives Preservation vs Custom Next.js Code

1. **Preserve Official `shadcn` Primitives Untouched:** Official `shadcn` UI primitives and hooks inside `src/components/ui` (locked to preset `b44FiwNyC` in `DESIGN_SYSTEM.md`) **MUST** remain faithful to upstream `shadcn` registry code without custom Next.js mutations.
2. **Custom Code Follows Next.js Best Practices:** Every custom composition, custom application hook (`src/hooks/*`), App Router page, layout, Route Handler, Server Action, and data-access helper in `.` **MUST** strictly follow all Next.js App Router best practices below.

---

## 2. App Router & Server-Components-First Architecture

1. **App Router Exclusively (Zero Pages Router):** Place all routes inside `src/app`. Legacy `pages/` directories and imports from `next/router`, `next/head`, or `next/document` are **strictly forbidden** (use `next/navigation`, `next/headers`, and the typed Metadata API).
2. **Server Components by Default:** Every `layout.tsx` and `page.tsx` inside `src/app/**` **MUST** remain a React Server Component (never place `"use client"` at the top of `page.tsx` or `layout.tsx`).
3. **Thin RSC Shell + Client-Side First Interactive UI:** Keep `layout.tsx` and `page.tsx` strictly as thin, fast React Server Components (SEO metadata, static/auth gating, lightweight bootstrap). Any interactive UI surface that does not require server rendering (live search dialogs, filters, tab state, theme toggles, scroll-spy) MUST be Client-Side First (`"use client"` leaf islands) using `React.useDeferredValue`, `React.startTransition`, and `next/dynamic` code splitting to deliver instant TTFB and zero blocking hydration waterfalls.

---

## 3. Data Fetching, Request Memoization & Server Boundaries

1. **Per-Request Deduplication (`React.cache`) & `0ms` Anonymous Fast-Path:** Wrap server-side session, user, and shared metadata loaders in `cache(...)` from `react` so multiple Server Components in the same render pass share a single upstream call, and immediately return `null` (`0ms`, zero API/DB/Redis lookup) whenever no session cookie is present so search crawlers and anonymous Landing Page visitors achieve near-static TTFB.
2. **Zero Request Waterfalls:** Await independent async resources (`searchParams`, `params`, `cookies()`, and server queries) concurrently via `Promise.all([...])`.
3. **Strict Server Action & `server-only` Module Isolation:** Modules marked `"use server"` **MUST ONLY** export `async` functions. Server-exclusive data-access/session helpers (`lib/*-server.ts`) **MUST** include `import "server-only"`, and `"use client"` components **MUST NEVER** import `@workspace/core/server` or `*-server` modules.
4. **Hardened Route Handlers & Request Correlation (`X-Request-Id`):** Declare `export const runtime = "nodejs"` when using Node built-ins, propagate or generate `X-Request-Id` across Server Components / Route Handlers to upstream backend calls, enforce `Cache-Control: no-store` on authenticated/mutation `/api/*` endpoints, and keep credentials, database drivers, and signing secrets strictly on the server.

---

## 4. React 19 Purity & External Browser Subscriptions

1. **No Synchronous `setState` Inside `useEffect`:** Never synchronize derived React state inside `useEffect`. Compute derived values directly during render and trigger state transitions inside user/DOM event handlers.
2. **`React.useSyncExternalStore` for Browser APIs:** Custom hooks in `src/hooks/*` that read `window.matchMedia`, viewport dimensions, or external browser stores **MUST** use `React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)` with a deterministic SSR `getServerSnapshot` to prevent cascading renders and hydration mismatches.

---

## 5. Shareable URL-Driven State & Auth Redirect Guard

1. **Every Navigation & Interactive Action Updates the URL:** Synchronize active tabs, selected items, filters, accordions, and configurator/form views to URL query/hash parameters (`searchParams` + `window.history.replaceState` or Next.js router transitions) so users can copy and share the exact view they last saw at any moment.
2. **Authenticated URL Protection with `?next=` Return:** When an unauthenticated visitor opens a shared protected URL, redirect on the server to `/login?next=<encoded-relative-url>`. Sanitize `next` strictly to same-origin relative paths (rejecting `//`, `/\\`, control characters, and auth loops) and restore the exact shared URL immediately after manual or OAuth sign-in.

---

## 6. Technical SEO, SemVer `v1.0.0` Launch Gate & Resilience Boundaries

1. **Typed Metadata, Canonical URLs & Fonts in Root `layout.tsx`:** Configure `metadataBase`, `alternates.canonical`, title `default`/`template`, Open Graph, Twitter cards, `Viewport`, and `next/font` (`display: "swap"` CSS variables) in root `src/app/layout.tsx`.
2. **SemVer `v1.0.0`-Gated Search Indexing & 4-Environment Robots Shield:**
   - Non-production environments (`dev.*`, `stg.*`, `hot.*`, `preview`, `localhost`, `*.sslip.io`) **MUST ALWAYS** emit `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet` and `robots.txt` `Disallow: /` so staging/dev/hotfix hosts never cause duplicate-content penalties.
   - Pre-`v1.0.0` (`0.x.y` or `-alpha`/`-beta`/`-rc` prereleases on production) **MUST** emit `X-Robots-Tag: noindex, nofollow` + `robots: { index: false, follow: false }` (while keeping `/` readable in `robots.txt` so Googlebot reads the `noindex` header without caching a 24h `Disallow: /` block) and return an empty `sitemap.ts` until `v1.0.0` launches.
   - Once `>= v1.0.0` stable ships on canonical production (`APP_VERSION >= 1.0.0`), automatically enable `index: true, follow: true, max-image-preview: "large", max-snippet: -1, max-video-preview: -1`, full `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, `src/app/opengraph-image.tsx`, and XSS-escaped Schema.org JSON-LD (`replace(/</g, "\\u003c")`) on public landing pages while keeping private/account routes (`/api/`, `/dashboard`, `/profile`, `/backoffice`, `/auth/`) `noindex, nofollow`.
3. **Mandatory App Router Resilience Boundaries:** Always maintain `src/app/not-found.tsx`, `src/app/error.tsx`, `src/app/global-error.tsx`, and route `loading.tsx` skeletons built exclusively with official `shadcn` components.

---

## 7. Hardened `next.config.ts` & Bundle Optimization

1. Enable `reactStrictMode: true` and `poweredByHeader: false`.
2. Configure `images: { formats: ["image/avif", "image/webp"], remotePatterns: [...] }` for vetted OAuth avatar hosts and `experimental: { optimizePackageImports: [...] }` for icon/chart packages.
3. Emit defense-in-depth HTTP headers (`Strict-Transport-Security`, `Content-Security-Policy` without `'unsafe-eval'` in production, `Cross-Origin-Opener-Policy: same-origin`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-DNS-Prefetch-Control: off`, `Referrer-Policy`, `Permissions-Policy`) and `no-store` caching on `/api/:path*`.
4. Verify all Next.js App Router modules continuously through `pnpm check:nextjs` (`scripts/verify-nextjs-best-practices.mjs`), `pnpm check:security` (`scripts/verify-security.mjs`), `pnpm lint` (`@next/eslint-plugin-next` `core-web-vitals` with `--max-warnings=0`), `pnpm typecheck` (`next typegen && tsc --noEmit`), and 100% automated test coverage across unit (`test/unit`), component (`test/component`), Route Handler integration (`test/integration`), and full-reader E2E (`test/e2e`) suites.
5. **Opt-In Pre-Release AI Security Auditing (Vercel Labs Deepsec):** Run full-repo agentic audits before releases via `pnpm security:deepsec` (`pnpm dlx deepsec init --max-cost-usd 10 --max-duration 30m`) or `eggy vercel deepsec` (free `pnpm deepsec scan` first, then budgeted `process`/`revalidate` and `export --format md-dir --out .deepsec/findings`). Keep `.deepsec/` strictly gitignored (`scripts/verify-security.mjs` & `eggy commit` fail closed if tracked) and never run unbudgeted AI scans in per-commit hooks or PR CI.
