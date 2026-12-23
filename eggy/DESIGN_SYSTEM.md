# UI Design System Specification (Non-Negotiable)

This document defines the **immutable, zero-exception UI Design System** for this repository (`src`). Every AI coding agent and human contributor modifying any frontend, component, layout, chart, or stylesheet **MUST** obey every rule in this specification without exception.

---

## 1. Canonical `shadcn` Preset (`b44FiwNyC`)

The UI is permanently locked to the following official `shadcn` preset configuration:

```sh
pnpm dlx shadcn@latest init --preset b44FiwNyC --template next --pointer
```

### Locked Preset Matrix (Zero Deviation Allowed)

| Parameter | Locked Value | Enforced Configuration / Token |
| --- | --- | --- |
| **Preset Token** | `b44FiwNyC` | Official `shadcn` Base62 preset code |
| **Style** | `maia` (`base-maia`) | `"style": "base-maia"` in `components.json` |
| **Base** | `base` (`@base-ui/react`) | All interactive primitives use `@base-ui/react` |
| **Base Color** | `neutral` | `"baseColor": "neutral"` in `components.json` |
| **Theme** | `pink` | Semantic `--primary` / `--primary-foreground` tokens from `pink` |
| **Chart Color** | `pink` | `--chart-1` through `--chart-5` ramp from `pink` |
| **Heading** | `outfit` | `--font-heading` locked to `outfit` |
| **Font** | `outfit` | Primary `--font-sans` / body font locked to `outfit` |
| **Icon Library** | `lucide` (`lucide-react`) | `"iconLibrary": "lucide"`; use `lucide-react` exclusively |
| **Radius** | `default` (`0.625rem`) | `--radius: 0.625rem` with derived radius scale |
| **Menu** | `default` | `"menuColor": "default"` in `components.json` |
| **Menu Accent** | `subtle` | `"menuAccent": "subtle"` in `components.json` |
| **Template** | `next` | Official `shadcn` `next` application template |
| **Create a Monorepo** | `false` | Single-package project layout |
| **Use Pointer on Buttons** | `true` | `button:not(:disabled), [role="button"]:not(:disabled) { cursor: pointer; }` |
| **Enable RTL Support** | `false` | `"rtl": false` — **zero RTL providers, toggles, `rtl:*` modifiers, or logical RTL class bloat** |

Never edit `components.json` or global CSS variables to weaken, replace, or drift from any value in the table above.

---

## 2. Mandatory 3-Tier Component Resolution Rule

Whenever you build, modify, or refactor any UI, you **MUST** follow this strict three-step decision hierarchy in order:

### Tier 1 — Official `shadcn` Component First (Mandatory)
1. Always check whether an official `shadcn` component exists for the UI element.
2. Install missing official `shadcn` components via the CLI so they inherit preset `b44FiwNyC` automatically:
   ```sh
   pnpm dlx shadcn@latest add <component>
   ```
3. **Raw HTML interactive elements (`<button>`, `<input>`, `<select>`, `<textarea>`, `<label>`) are strictly forbidden in application views.** Always use the official `shadcn` components (`<Button>`, `<Input>`, `<Select>`, `<Textarea>`, `<Label>`, `<Checkbox>`, `<Switch>`, etc.).
4. **Official `shadcn` Semantic Toast (`richColors`) & Progress Primitives:** Use official `shadcn` `sonner` (`<Toaster richColors />`) bound to OKLCH semantic preset variables in `globals.css` (`toast.success` -> `--toast-success-*`, `toast.warning` -> `--toast-warning-*`, `toast.error` / `toast.danger` -> `--toast-danger-*` harmonized with `--destructive`, inheriting `--font-sans` and `--radius` in Light and Dark mode) for toast notifications, and `progress` (`<Progress />`) for route/action loading indicators. Never mutate upstream official `shadcn` primitives inside `src/components/ui`.

### Tier 2 — Official `shadcn` Alternative Composition (Mandatory Fallback)
If `shadcn` does not ship an exact 1-to-1 named component for a specific UI need, you **MUST** compose the closest official `shadcn` primitives (`Card`, `Badge`, `Button`, `Alert`, `Tabs`, `Accordion`, `Dialog`, `DropdownMenu`, `Select`, `Tooltip`, `ScrollArea`, `Separator`, `Chart`, etc.) without overriding preset colors, radii, fonts, or menu behavior.

### Tier 3 — Custom Component Strictly Bound to Preset `b44FiwNyC` (Last Resort Only)
Only when **neither Tier 1 nor Tier 2** can fulfill the requirement may you create a new reusable primitive in `src/components/ui`:
- Built on `@base-ui/react` primitives + `class-variance-authority` (`cva`) + `cn` + `data-slot="<slot>"`.
- Styled **exclusively** with semantic CSS variables (`bg-background`, `bg-card`, `bg-popover`, `bg-primary`, `bg-secondary`, `bg-muted`, `bg-accent`, `bg-destructive`, `text-foreground`, `text-muted-foreground`, `border-border`, `ring-ring`, `--chart-1..5`), `outfit` / `outfit` typography, `lucide-react` icons, and `base-maia` geometry.

---

## 3. Strictly Forbidden Anti-Patterns

`scripts/verify-design-system.mjs` automatically enforces these invariants in CI and `.githooks/pre-commit`:

1. **Forbidden Rival UI / Icon Libraries:** Never install competing UI kits (`@mui/*`, `@chakra-ui/*`, `antd`, `@mantine/*`, `@headlessui/*`, `daisyui`) or non-`lucide` icon packs.
2. **Forbidden Hardcoded Color Palettes:** Never use raw Tailwind color palette classes (`bg-pink-*`, `text-emerald-*`, `border-blue-*`, `bg-zinc-*`, etc.) in application components; always use semantic preset tokens.
3. **Forbidden Raw Interactive HTML Controls:** Never use raw `<button>`, `<input>`, `<select>`, `<textarea>`, or `<label>` elements in application views.
4. **Forbidden RTL Code & Bloat (`enable rtl support = false`):** Never set `"rtl": true`, never add `DirectionProvider` / `direction.tsx` / LTR-RTL toggles, and never introduce `rtl:*`, `ltr:*`, `ps-*`, `pe-*`, `ms-*`, `me-*`, `text-start`, or `text-end` classes. Use standard lean LTR Tailwind utilities (`pl-*`, `pr-*`, `ml-*`, `mr-*`, `left-*`, `right-*`, `text-left`, `text-right`).
5. **Forbidden Token Drift:** Never alter `outfit` / `outfit` fonts, `--radius: 0.625rem`, `neutral` + `pink` / `pink` tokens, or `pointer: true` behavior.

---

## 4. Mandatory Full-Stack UI, Layout, Optical Typography & Interaction Standards

Every scaffolded application (Landing Page, Auth Pages, Dashboard Shell, Profile, and Legal Pages — see `eggy/FULLSTACK_APP_BLUEPRINT.md` and `eggy/scaffolding/fullstack-ui-blocks.tsx`) **MUST** uphold these production UX standards:

1. **Sticky Header Hygiene — Zero Env Badges, Zero Double Naming & Theme Toggle Placement (`sticky top-0`):**
   - Every public/standalone page (Landing Page, `/login`, `/signup`, `/forgot`, `/reset`, `/terms`, `/privacy`, `not-found.tsx`, `error.tsx`) and every authenticated Dashboard/Backoffice view (`DashboardPageHeader` with `SidebarTrigger`, `Breadcrumb`, contextual actions, and `MobileRightActivityTrigger`) **MUST** render a sticky top header (`sticky top-0 z-20/z-30 border-b bg-background/95 backdrop-blur-sm`).
   - **Zero Environment / Stage Indicators in Any Header:** NEVER render runtime stage/environment badges (`local`, `dev`, `stg`, `hot`, `prod`, `LOCAL`, `DEV`, `STG`, `HOT`, `PROD`) or environment switcher dropdowns anywhere inside `<header>` (left or right) or beside auth/public brand headers. Runtime stage metadata belongs **exclusively** in the bottom row of the Left `<SidebarFooter>` (`v<version>` left + lowercase stage right, hidden when collapsed and hidden on `prod`).
   - **Zero Double Naming in Dashboard Header Left (`<Breadcrumb>`):** Whenever a Left `<Sidebar>` already renders the Brand Mark + App/Surface Name in `<SidebarHeader>`, the center pane's top-left `<Breadcrumb>` **MUST NEVER** repeat the app/surface name (e.g. never `Backoffice / Overview`, `Eggy Studio / Spaces`, or `Eggy Docs / ...`) — render only the active view/section hierarchy.
   - **Theme Toggle Placement:** Standalone/public/auth/legal/docs headers place the target-action Dark/Light Theme Toggle (`MoonIcon` / `SunIcon`) at the far right of the sticky header; authenticated workspace/backoffice shells with a bottom-left account dropdown place it inside that bottom-left dropdown menu.
2. **Universal Standardized `SiteLegalFooter` & Smart `HistoryBackButton`:**
   - Every page and boundary (`Dashboard/Docs Shell`, `Landing`, `/login`, `/signup`, `/forgot`, `/reset`, `/terms`, `/privacy`, `not-found.tsx`, `error.tsx`, and `global-error.tsx`) **MUST** render the standardized `<SiteLegalFooter />` (`variant="dashboard" | "standalone"`, `© {new Date().getFullYear()} {SITE_NAME}. All rights reserved. — {APP_VERSION}`, plain em-dash version with **zero** `<Badge />` or custom internal taglines, plus clean text-only sibling surface links, `Terms of Service`, `Privacy Policy`, and `Feedback`).
   - `/terms` and `/privacy` **MUST** use `HistoryBackButton` (`router.back()` when same-origin history exists, falling back to `/`) so clicking Back always returns the user to their exact previous page.
3. **Mandatory Collapsible Right Activity Sidebar (`defaultOpen={false}`, Collapsed by Default) on Workspace/Backoffice Shells vs. 3-Pane TOC Rail on Documentation Surfaces:**
   - Every authenticated workspace, dashboard, or backoffice shell **MUST** wrap `<SidebarInset>` with a collapsible Right Activity Sidebar (`<Sidebar side="right" variant="inset" collapsible="icon">`, `defaultOpen={false}`) displaying **Notifications** at top (`BellIcon`) and **Chatbox / AI Chat** at bottom (`BotIcon` + `Soon` badge even before chatbox is ready), paired with `<MobileRightActivityTrigger />` in the top-right header.
   - Documentation reader surfaces (`docs.eggy.sh`) retain their dedicated 3-pane `On this page` Right TOC sub-navigation rail (Section 4.10).
4. **Dual-Surface Root UX (Brand -> Landing Page), Clean Left Sidebar Footer, & Strict `shadcn` `variant="inset"` Backdrop/Radius Integrity:**
   - Clicking the top-left Brand Mark in the authenticated Dashboard Sidebar switches `root_surface=landing` and navigates to the Landing Page (`/`), while clicking `"Open Dashboard"` switches `root_surface=dashboard` and opens the primary workspace view directly.
   - Sidebar bottom metadata displays `v<version>` aligned left and lowercase runtime stage (`local`, `dev`, `stg`, `hot`) aligned right without cards, badges, or dot separators — and hides the stage label completely in `production`.
   - Every root `app/layout.tsx` in an app using `<Sidebar variant="inset">` **MUST** declare `has-data-[variant=inset]:bg-sidebar` on both `<html>` and `<body>` so elastic overscroll never reveals a contrasting `bg-background` gap, never override `<SidebarInset>` with `min-h-svh`/`rounded-none`/`m-0`, and always apply `md:rounded-t-xl` on the sticky inset `<header>` and `md:rounded-b-xl` on `<SiteLegalFooter variant="dashboard">`.
4. **100% Pure `shadcn/ui` Primitives + `Outfit` 1px Optical Baseline (`data-font-sans="outfit"`):**
   - Keep `Button`, `Badge`, `TabsTrigger`, `SidebarMenuButton`, `SelectTrigger`, `SelectItem`, and `DropdownMenuItem` **100% faithful to upstream `shadcn/ui`** (never add custom `pt-0 pb-1`, `pt-1.5 pb-2.5`, or `leading-none` padding overrides inside component `.tsx` files). Because Google Font `Outfit` sits ~1px below geometric center inside pills, badges, tabs, and buttons, set `data-font-sans="outfit"` on `<html>` and apply an `@layer utilities` `1px` rule in `globals.css` covering `:is([data-slot="button"], .group\/button):not([data-size^="icon"]):not([data-variant="link"]):not(.font-mono):not(.h-auto)`, `:is([data-slot="badge"], .group\/badge):not([data-variant="link"]):not(.font-mono)`, `[data-slot="sidebar-menu-badge"]`, `[data-slot="tabs-trigger"]`, `[data-slot="select-trigger"]`, `[data-slot="sidebar-menu-button"]`, `[data-slot="dropdown-menu-item"]`, and `[data-slot="select-item"]` (plus `--tw-translate-y: 1px; translate: var(--tw-translate-x, 0) var(--tw-translate-y, 1px);` on inline `:is(svg, [data-slot="avatar"]):not(.absolute *)`).
5. **Strict Cursor & Selectable Text Hygiene, Full-Circle Brand/Avatars & Far-Right Theme Toggle:**
   - Non-clickable / non-action text (headings, paragraphs, descriptions, non-interactive badges, cards, `BreadcrumbPage`, sidebar version metadata, and non-toggle form `<Label>` / `<FieldLabel>` captions) **MUST** remain drag-selectable and copyable with a vertical text I-beam cursor (`user-select: text` and `label { cursor: text; user-select: text; }` — never apply `select-none` or `cursor-default` to non-action text or `Label`). Only clickable interactive actions (buttons, links, tabs, switches, checkboxes, comboboxes, menu items, and checkbox/switch toggle labels) use `cursor: pointer`.
   - Brand logo marks (`rounded-full bg-primary text-primary-foreground`), sidebar avatars, enlarged `size-12` sidebar profile popover avatars, and `/profile` clickable crop/pan/zoom avatars **MUST** be full circles (`rounded-full`, using `p-1.5` + `[clip-path:circle(50%)]` on hoverable circular avatar triggers so hover overlays never clip flat tangent edges).
   - Keep the Dark/Light Theme Toggle at the **far right** of every header navbar, displaying the **target action icon** (`MoonIcon` in light mode = switch to dark; `SunIcon` in dark mode = switch to light).
6. **System-Wide Synchronous Double-Submit Lock, Granular Per-Action Disabled Scoping, Optimistic Toggle Rollback & Default-Enabled 6-Digit MFA Auto-Verify:**
   - Every `<Button>`, `<form>`, and `/auth/*` OAuth link **MUST** block duplicate clicks/submissions synchronously in `0ms` on the **same** control (via capture-phase `DoubleSubmitGuard`, `Button` Promise `inFlightRef`, and per-action `useRef`/`Set` locks) even during the pre-paint window before React renders the loading state.
   - **Granular Per-Action Disabled Scoping:** When an action enters a loading state, **ONLY** disable controls directly belonging to that specific action (e.g., while verifying a phone OTP code, disable only the 6-digit code input, `Verify`, `Cancel`, and `Resend` — never disable or hide unrelated controls on the same card/page such as `Routing Preference`, other delivery channels, notification switches, sibling list items, or other independent operations).
   - **Optimistic Async `<Switch>` Toggles with Rollback-Before-Enable:** Every async `<Switch>` toggle **MUST** immediately disable ONLY itself AND switch visually to the target state (`checked = nextChecked`) as soon as clicked. If the async request fails, it **MUST** revert visually back to `previousChecked` **first** while still `disabled = true`, wait for the thumb rollback transition (`~160ms`) to settle, and **only then** re-enable (`disabled = false`).
   - Keep the 2FA `Verify` button **enabled by default** (`disabled={verifying}`), auto-verify and immediately disable with a loading spinner upon reaching 6 digits, and in Disable 2FA confirmations center both the 6-digit input field (`mx-auto max-w-xs`) and the `Cancel` + `Confirm` buttons (`justify-center`).
7. **Horizontal-Scrollable `<TabsList>`, Portrait Sidebar Auto-Close & Instant Client-Side View Switching:**
   - Every horizontal `<TabsList>` **MUST** remain single-row and horizontally scrollable in portrait/mobile (`max-w-full justify-start flex-nowrap overflow-x-auto overflow-y-hidden` with `shrink-0` `<TabsTrigger>` items) so overflowing tabs never wrap or spill below the tab bar.
   - Clicking any sidebar menu item in portrait mode **MUST** automatically close (`setOpenMobile(false)`) or collapse (`setOpen(false)`) the sidebar once the target view finishes loading, and dashboard route transitions should switch views instantaneously on the client with a shared SWR snapshot cache (wiped on logout/401) while keeping `page.tsx` and `layout.tsx` as fast `React.cache` Server Component auth guards.
8. **Multi-Column Form Row Control Alignment (`min-h-5` + `min-w-0 content-start`), Flex `<Label>` `<span>` Hygiene & `@container` Queries:**
   - In every multi-column form grid (`grid-cols-*` / `@*:grid-cols-*`), all sibling `<Input>`, `<SelectTrigger>`, and `<InputGroup>` controls on the same row **MUST** align horizontally at the exact same top Y-coordinate (`|topA - topB| <= 1px`). Because `<Badge>` has `h-5` (`20px`) while `<Label>` has `text-sm leading-none` (`14px`), whenever any column in a row renders a `<Badge>` (such as `optional` or `Recommended`) in its label header, **every sibling `<Label>` / `<FieldLabel>` and label-header wrapper in that row MUST declare `min-h-5`**, and every column wrapper MUST declare `min-w-0 content-start`.
   - Because `<Label>` and `<FieldLabel>` use `flex items-center gap-2`, never place mixed text/parentheses and inline tags (`<code>`, `<InlineCode>`, `<strong>`, `<a>`) directly as multiple flex children of `<Label>` — always wrap inline rich prose inside a single `<span>...</span>` child and place parenthetical option notes in the helper text beneath the label.
   - Always apply `w-full min-w-0 *:data-[slot=select-value]:truncate` on `<SelectTrigger>` with `w-auto min-w-(--anchor-width)` on `<SelectContent>`, bound `<DialogContent>` with `max-h-[min(90svh,calc(100vh-2rem))] overflow-y-auto overflow-x-hidden`, and prefer Tailwind v4 `@container` responsive breakpoints (`@xl/main:grid-cols-*`, `@2xl/main:grid-cols-*`) inside dashboard shells.
9. **3-Pane Documentation Surface Architecture (Left Main Sidebar + Center Article + Right Scroll Sub-Navigation):**
   - Documentation applications (such as `docs.eggy.sh` across `prod`, `stg`, `hot`, `dev`, and `local`) **MUST** use a strict 3-pane `shadcn` shell locked to preset `b44FiwNyC`:
     - **Left Nav (Main Documentation Navigation):** Official `shadcn` `<Sidebar variant="inset" collapsible="icon">` with grouped navigation sections, `⌘K` Search trigger, portrait/mobile auto-close, and clean footer (`v<version>` left + lowercase stage right, hidden on `prod`).
     - **Center Pane (`<SidebarInset className="@container/main ...">`):** Sticky header with `<SidebarTrigger />`, `<Breadcrumb />`, Search `<Dialog />`, and far-right Dark/Light Theme Toggle (never an environment/stage badge or switcher), plus semantic prose/tables/code cards and `<SiteLegalFooter />`.
     - **Right Nav (Sub-Navigation & Smooth Scroll Up / Down):** Sticky `On this page` rail (`<ScrollArea />`) with reading scroll `<Progress />`, live scroll-spy active heading highlight via `React.useSyncExternalStore` (never synchronous `setState` in `useEffect`), URL `#hash` synchronization, and dedicated Previous/Next Section + Scroll-to-Top / Scroll-to-Bottom controls.
   - **Universal Width & Height Scrollability & Anti-Clipping (Non-Negotiable):**
     - **Never clip wide tables, code blocks, charts, or tall sheets/dialogs/popovers:** Every container whose content can exceed available width or height MUST scroll cleanly (`min-w-0 max-w-full overflow-x-auto` / `overflow-y-auto`, and `<CardContent>` containing `<Table>` MUST declare `min-w-0 grid-cols-1` with `<div className="w-full min-w-0 max-w-full overflow-hidden rounded-2xl border">` around official `<Table>` — NEVER raw `<table>`).
     - Keep `@layer base` slot overflow & `min-width: 0` guards (`[data-slot="table-container"]`, `[data-slot="card-header"]`, `[data-slot="sidebar-inset"]`, `[data-slot="popover-content"]`, `[data-slot="dropdown-menu-content"]`, `[data-slot="select-content"]`) in `src/app/globals.css` while keeping `src/components/ui/*.tsx` untouched.
     - Use direct `<CardAction>` inside `<CardHeader>` for top-right card badges/buttons, use `data-[side=right]:sm:max-w-*` on `<SheetContent>` (never plain `sm:max-w-*` which loses specificity), and keep `<TabsList>` horizontally scrollable (`max-w-full flex-nowrap justify-start overflow-x-auto overflow-y-hidden`, never `flex-wrap`).
   - **Zero Redundant Left-Sidebar `Surfaces` / `Ecosystem` Menus:** NEVER duplicate sibling app links (`Studio`, `Docs`, `Support`, `Status`) in a left `<SidebarGroupLabel>Surfaces</SidebarGroupLabel>` or `<SidebarGroupLabel>Ecosystem</SidebarGroupLabel>` because `<SiteLegalFooter />` already exposes all sibling surfaces.
   - **Top-Left Brand Click MUST Always Navigate to the Landing Page:** Clicking the top-left Brand Mark + App/Surface Name in `<SidebarHeader>` or standalone/legal/error `<header>` MUST ALWAYS navigate to the Eggy Landing Page (`/surface?to=landing` via `resolveStudioLandingNavigationUrl`), never to an in-app `/` index.
   - **100% UI Component Test & Zero-Warning Lint Gate:** While official primitives under `src/components/ui/*.tsx` remain strictly untouched upstream `shadcn` `b44FiwNyC` files, **every** custom UI component (`src/components/**`), **every** `src/components/ui/*.tsx` primitive, and **every** App Router view (`src/app/**`) MUST be rendered and asserted in `test/component/docs-components.component.test.tsx` (`pnpm test:component`), alongside `pnpm check:ui` and `pnpm lint` (`eslint --max-warnings=0 .`).
