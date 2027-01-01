/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import assert from "node:assert/strict"
import { describe, test } from "node:test"
import * as React from "react"
import { renderToStaticMarkup } from "react-dom/server"

import DocsSlugPage, {
  generateMetadata as generateSlugMetadata,
  generateStaticParams,
} from "@/app/[...slug]/page"
import DocsError from "@/app/error"
import GlobalError from "@/app/global-error"
import RootLayout, {
  metadata as rootMetadata,
  viewport as rootViewport,
} from "@/app/layout"
import DocsLoading from "@/app/loading"
import NotFound from "@/app/not-found"
import DocsHomePage, { metadata as homeMetadata } from "@/app/page"
import PrivacyPage, {
  dynamic as privacyDynamic,
  metadata as privacyMetadata,
} from "@/app/privacy/page"
import TermsPage, {
  dynamic as termsDynamic,
  metadata as termsMetadata,
} from "@/app/terms/page"
import { AppProviders } from "@/components/app-providers"
import {
  clearNonEssentialPreferenceStorage,
  CookiePreferencesActionLink,
  isBrowserGlobalPrivacyControlEnabled,
  readStoredPreferenceFlag,
  writeStoredPreferenceFlag,
} from "@/components/cookie-preferences-action-link"
import { CodeBlockCard } from "@/components/docs/code-block-card"
import { resolveDocIcon } from "@/components/docs/doc-nav-icons"
import { DocsMarkdownArticle } from "@/components/docs/docs-markdown-article"
import {
  DocsRightTocContent,
  DocsRightTocRail,
} from "@/components/docs/docs-right-toc"
import {
  buildSearchHeadingHref,
  DocsSearchDialog,
  fetchSearchManifestEntries,
  normalizeSearchManifestEntries,
  resetCachedSearchManifestEntries,
} from "@/components/docs/docs-search-dialog"
import { DocsShell } from "@/components/docs/docs-shell"
import {
  EggyBrandIcon,
  EggyBrandMark,
  EggyOgBrandBadge,
} from "@/components/eggy-brand-mark"
import { FeedbackActionLink } from "@/components/feedback-action-dialog"
import { HistoryBackButton } from "@/components/history-back-button"
import {
  LegalPageHeader,
  toggleLegalPageTheme,
} from "@/components/legal-page-header"
import { SiteLegalFooter } from "@/components/site-legal-footer"
import { StatutoryIndonesianAnnex } from "@/components/statutory-indonesian-annex"
import { ThemeProvider } from "@/components/theme-provider"
import * as ThirdPartyBrandIcons from "@/components/third-party-brand-icons"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Badge, badgeVariants } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { SONNER_PRESET_STYLE, Toaster } from "@/components/ui/sonner"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tabs,
  TabsContent,
  TabsList,
  tabsListVariants,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  type DocBlock,
  getAllDocs,
  getDocBySlug,
  getDocNavGroups,
  getDocSearchEntries,
} from "@/lib/docs-server"

describe("All 14 custom UI components under docs/src/components/**", () => {
  test("renders AppProviders, ThemeProvider, EggyBrandMark, FeedbackActionLink, HistoryBackButton, LegalPageHeader, and SiteLegalFooter", () => {
    const providerHtml = renderToStaticMarkup(
      <AppProviders>
        <ThemeProvider>
          <div data-probe="providers">Ready</div>
        </ThemeProvider>
      </AppProviders>
    )
    assert.match(providerHtml, /data-probe="providers"/)

    for (const size of ["sm", "md", "lg", "sidebar"] as const) {
      const markHtml = renderToStaticMarkup(<EggyBrandMark size={size} />)
      assert.match(markHtml, /bg-primary text-primary-foreground/)
    }
    assert.match(
      renderToStaticMarkup(<EggyBrandIcon className="test-brand-icon" />),
      /bg-transparent/
    )
    assert.match(
      renderToStaticMarkup(<EggyOgBrandBadge size={64} iconSize={38} />),
      /<svg/
    )

    for (const surface of [
      "docs-shell",
      "docs-footer",
      "docs-legal",
      "docs-error",
    ] as const) {
      const feedbackHtml = renderToStaticMarkup(
        <FeedbackActionLink
          surface={surface}
          label="Feedback"
          defaultEmail="reader@example.com"
        />
      )
      assert.match(feedbackHtml, /https:\/\/support\.eggy\.sh\/\?tab=ticket/)
      assert.match(feedbackHtml, />Feedback<\/a>/)
    }

    const defaultBackHtml = renderToStaticMarkup(
      <HistoryBackButton fallbackHref="/" label="Return" />
    )
    assert.match(defaultBackHtml, /Return/)
    const iconBackHtml = renderToStaticMarkup(
      <TooltipProvider>
        <HistoryBackButton fallbackHref="/" iconOnly ariaLabel="Go back" />
      </TooltipProvider>
    )
    assert.match(iconBackHtml, /aria-label="Go back"/)

    const termsHeaderHtml = renderToStaticMarkup(
      <TooltipProvider>
        <LegalPageHeader kind="terms" initialStage="PROD" />
      </TooltipProvider>
    )
    assert.match(termsHeaderHtml, /Eggy Terms of Service/)
    assert.match(termsHeaderHtml, /href="\/privacy"/)

    const privacyHeaderHtml = renderToStaticMarkup(
      <TooltipProvider>
        <LegalPageHeader kind="privacy" initialStage="STG" />
      </TooltipProvider>
    )
    assert.match(privacyHeaderHtml, /Eggy Privacy Policy/)
    assert.match(privacyHeaderHtml, /href="\/terms"/)

    const cookieInlineHtml = renderToStaticMarkup(
      <CookiePreferencesActionLink renderInlineForTest />
    )
    assert.match(cookieInlineHtml, /aria-label="Cookie preferences"/)
    assert.match(cookieInlineHtml, />Cookie<\/a>/)
    assert.match(cookieInlineHtml, /Cookie Confirmation/)
    assert.match(cookieInlineHtml, /Sec-GPC Honored/)
    assert.equal(readStoredPreferenceFlag(), false)
    assert.equal(isBrowserGlobalPrivacyControlEnabled(), false)

    const standaloneFooterHtml = renderToStaticMarkup(
      <SiteLegalFooter variant="standalone" stage="PROD" />
    )
    assert.match(standaloneFooterHtml, /Eggy Docs\. All rights reserved\./)
    assert.match(standaloneFooterHtml, /https:\/\/eggy\.sh\/surface\?to=dashboard/)
    assert.match(standaloneFooterHtml, /Terms of Service/)
    assert.match(standaloneFooterHtml, /Privacy Policy/)
    assert.match(standaloneFooterHtml, />Cookie<\/a>/)

    const dashboardFooterHtml = renderToStaticMarkup(
      <SiteLegalFooter variant="dashboard" stage="DEV" />
    )
    assert.match(dashboardFooterHtml, /md:rounded-b-xl/)
    assert.match(
      dashboardFooterHtml,
      /https:\/\/dev\.eggy\.sh\/surface\?to=dashboard/
    )
  })

  test("renders every exported brand icon in third-party-brand-icons.tsx and doc-nav-icons.tsx", () => {
    const iconEntries = Object.entries(ThirdPartyBrandIcons).filter(
      ([name, val]) => /^[A-Z].*BrandIcon$/.test(name) && typeof val === "function"
    ) as Array<[string, ThirdPartyBrandIcons.BrandIconComponent]>

    assert.ok(
      iconEntries.length >= 45,
      `Expected >= 45 exported *BrandIcon components, got ${iconEntries.length}`
    )
    for (const [name, BrandComp] of iconEntries) {
      const svgHtml = renderToStaticMarkup(<BrandComp className="probe-icon" />)
      assert.match(svgHtml, /<svg/, `${name} must render an <svg> element`)
      assert.match(svgHtml, /bg-transparent/, `${name} must stay bg-transparent`)
    }

    assert.equal(
      ThirdPartyBrandIcons.resolveExternalLinkBrandIcon(
        "https://github.com/eggysh/docs"
      ),
      ThirdPartyBrandIcons.GitHubBrandIcon
    )
    assert.equal(
      ThirdPartyBrandIcons.resolveExternalLinkBrandIcon(
        "https://www.npmjs.com/package/@eggysh/cli"
      ),
      ThirdPartyBrandIcons.NpmBrandIcon
    )
    assert.equal(
      ThirdPartyBrandIcons.resolveExternalLinkBrandIcon(
        "https://eggy.sh/create"
      ),
      EggyBrandIcon
    )
    assert.equal(
      ThirdPartyBrandIcons.resolveExternalLinkBrandIcon("not a url"),
      null
    )

    assert.equal(
      ThirdPartyBrandIcons.resolveProviderNameBrandIcon("Supabase PostgreSQL"),
      ThirdPartyBrandIcons.SupabaseBrandIcon
    )
    assert.equal(
      ThirdPartyBrandIcons.resolveProviderNameBrandIcon("CodeRabbit"),
      ThirdPartyBrandIcons.CodeRabbitBrandIcon
    )
    assert.equal(
      ThirdPartyBrandIcons.resolveProviderNameBrandIcon("Unknown Custom Vendor"),
      null
    )

    assert.equal(
      resolveDocIcon("/cli/slack"),
      ThirdPartyBrandIcons.SlackBrandIcon
    )
    for (const doc of getAllDocs()) {
      const NavIcon = resolveDocIcon(doc.slug)
      const navSvg = renderToStaticMarkup(<NavIcon />)
      assert.match(navSvg, /<svg/, `Icon for ${doc.slug} must render <svg>`)
    }
    const FallbackIcon = resolveDocIcon("/unmapped/slug")
    assert.match(renderToStaticMarkup(<FallbackIcon />), /<svg/)
  })

  test("renders CodeBlockCard, DocsMarkdownArticle, DocsRightToc, DocsSearchDialog, and DocsShell", async () => {
    const codeHtml = renderToStaticMarkup(
      <TooltipProvider>
        <CodeBlockCard code="eggy commit --check" lang="sh" />
      </TooltipProvider>
    )
    assert.match(codeHtml, /eggy commit --check/)
    assert.match(codeHtml, />Bash</)

    const syntheticBlocks: DocBlock[] = [
      {
        type: "heading",
        level: 2,
        id: "sec-two",
        text: "Section Two",
        tokens: [{ type: "text", value: "Section Two" }],
      },
      {
        type: "heading",
        level: 3,
        id: "sec-three",
        text: "Section Three",
        tokens: [{ type: "code", value: "eggy push" }],
      },
      {
        type: "heading",
        level: 4,
        id: "sec-four",
        text: "Section Four",
        tokens: [
          {
            type: "strong",
            value: "release/v*",
            children: [{ type: "code", value: "release/v*" }],
          },
        ],
      },
      { type: "hr" },
      {
        type: "paragraph",
        tokens: [
          { type: "text", value: "Visit " },
          {
            type: "link",
            label: "GitHub Repo",
            href: "https://github.com/eggysh/docs",
          },
          { type: "text", value: " and " },
          {
            type: "link",
            label: "eggy task",
            href: "/cli/delivery",
            isCode: true,
          },
          { type: "em", value: " today" },
        ],
      },
      { type: "code", lang: "ts", code: "const ok = true" },
      {
        type: "blockquote",
        title: "Security Note",
        paragraphs: [[{ type: "text", value: "Zero PATs stored." }]],
      },
      {
        type: "table",
        headers: [
          [{ type: "text", value: "Provider" }],
          [{ type: "text", value: "Package" }],
          [{ type: "text", value: "Role" }],
        ],
        rows: [
          [
            [{ type: "strong", value: "GitHub" }],
            [{ type: "code", value: "@eggysh/gitops" }],
            [
              { type: "text", value: "Action (" },
              { type: "code", value: "mode: auto | token | release" },
              { type: "text", value: ")" },
            ],
          ],
        ],
      },
      {
        type: "list",
        ordered: true,
        items: [
          {
            tokens: [{ type: "text", value: "Step 1" }],
            codeBlocks: [{ lang: "sh", code: "pnpm verify" }],
            subItems: {
              ordered: false,
              items: [[{ type: "text", value: "Sub-bullet" }]],
            },
          },
        ],
      },
    ]

    const summaries = getAllDocs().slice(1, 3)
    const articleHtml = renderToStaticMarkup(
      <TooltipProvider>
        <DocsMarkdownArticle
          blocks={syntheticBlocks}
          isHomePage
          guideCards={summaries}
        />
      </TooltipProvider>
    )
    assert.match(articleHtml, /id="sec-two"/)
    assert.match(articleHtml, /id="sec-three"/)
    assert.match(articleHtml, /id="sec-four"/)
    assert.match(articleHtml, /<strong[^>]*><code[^>]*>release\/v\*<\/code><\/strong>/)
    assert.match(articleHtml, /data-slot="separator"/)
    assert.match(articleHtml, /Security Note/)
    assert.match(articleHtml, /data-slot="table"/)
    assert.match(articleHtml, /min-w-\[660px\]/)
    assert.match(articleHtml, /min-w-40/)
    assert.match(articleHtml, /line-clamp-2/)
    assert.equal(articleHtml.includes("wrap-anywhere"), false)
    assert.match(articleHtml, /Explore Eggy Documentation/)

    const tocFilledHtml = renderToStaticMarkup(
      <TooltipProvider>
        <DocsRightTocRail
          headings={[
            { id: "overview", text: "Overview", level: 2 },
            { id: "flags", text: "Flags", level: 3 },
          ]}
        />
      </TooltipProvider>
    )
    assert.match(tocFilledHtml, /On this page/)
    assert.match(tocFilledHtml, /href="#overview"/)
    assert.match(tocFilledHtml, /href="#flags"/)

    const tocEmptyHtml = renderToStaticMarkup(
      <TooltipProvider>
        <DocsRightTocContent headings={[]} />
      </TooltipProvider>
    )
    assert.match(tocEmptyHtml, /jump to the top or bottom/)

    assert.equal(buildSearchHeadingHref("/", "platform-architecture"), "/#platform-architecture")
    assert.equal(
      buildSearchHeadingHref("/guides/gitflow", "3-tier-zero-sync-commit-protocol"),
      "/guides/gitflow#3-tier-zero-sync-commit-protocol"
    )
    const normalizedManifest = normalizeSearchManifestEntries({
      pages: [
        {
          slug: "/",
          title: "Eggy Documentation",
          description: "Overview",
          headings: [{ id: "platform-architecture", text: "Platform Architecture", level: 2 }],
        },
        {
          slug: "/guides/gitflow",
          title: "GitFlow",
          description: "Branches",
          headings: [{ id: "rules", text: "Rules", level: 2 }],
        },
        {
          slug: "/cli/deps",
          title: "eggy deps",
          description: "Dependabot pool",
          headings: [{ id: "status", text: "Status", level: 2 }],
          keywords: "eggy deps no-local-verify",
        },
        { slug: "", title: "Invalid" },
        null,
      ],
    })
    assert.equal(normalizedManifest.length, 3)
    assert.equal(normalizedManifest[0]?.group, "Overview")
    assert.match(normalizedManifest[0]?.keywords ?? "", /platform architecture/)
    assert.equal(normalizedManifest[1]?.group, "Core Guides")
    assert.equal(normalizedManifest[2]?.group, "CLI Commands")
    assert.equal(normalizedManifest[2]?.keywords, "eggy deps no-local-verify")
    assert.deepEqual(normalizeSearchManifestEntries(null), [])
    assert.deepEqual(normalizeSearchManifestEntries({ pages: "bad" }), [])

    resetCachedSearchManifestEntries()
    let fetchCalls = 0
    const fetchedEntries = await fetchSearchManifestEntries((async () => {
      fetchCalls += 1
      return Response.json({
        pages: [{ slug: "/cli/deps", title: "eggy deps", description: "Deps", headings: [] }],
      })
    }) as typeof fetch)
    assert.equal(fetchCalls, 1)
    assert.equal(fetchedEntries.length, 1)
    const cachedEntries = await fetchSearchManifestEntries((async () => {
      fetchCalls += 1
      return Response.json({ pages: [] })
    }) as typeof fetch)
    assert.equal(fetchCalls, 1)
    assert.equal(cachedEntries.length, 1)
    resetCachedSearchManifestEntries()
    await assert.rejects(
      () =>
        fetchSearchManifestEntries((async () =>
          new Response("error", { status: 503 })) as typeof fetch),
      /HTTP 503/
    )
    resetCachedSearchManifestEntries()

    const searchEntries = getDocSearchEntries()
    const searchClosedHtml = renderToStaticMarkup(
      <DocsSearchDialog
        open={false}
        onOpenChange={() => {}}
        entries={searchEntries}
      />
    )
    assert.equal(typeof searchClosedHtml, "string")

    const searchLazyClosedHtml = renderToStaticMarkup(
      <DocsSearchDialog open={false} onOpenChange={() => {}} />
    )
    assert.equal(typeof searchLazyClosedHtml, "string")
    const searchLazyOpenHtml = renderToStaticMarkup(
      <DocsSearchDialog open onOpenChange={() => {}} />
    )
    assert.equal(typeof searchLazyOpenHtml, "string")

    const quickstartDoc = getDocBySlug("/guides/quickstart")!
    const navGroups = getDocNavGroups()

    const prodShellHtml = renderToStaticMarkup(
      <TooltipProvider>
        <DocsShell
          currentPage={quickstartDoc}
          headings={quickstartDoc.headings}
          navGroups={navGroups}
          previous={quickstartDoc.previous}
          next={quickstartDoc.next}
          initialStage="PROD"
        >
          <p>Quickstart body</p>
        </DocsShell>
      </TooltipProvider>
    )
    assert.match(prodShellHtml, /id="main-content"/)
    assert.match(prodShellHtml, /Quickstart/)
    assert.doesNotMatch(prodShellHtml, />prod<\/span>/)

    const devShellHtml = renderToStaticMarkup(
      <TooltipProvider>
        <DocsShell
          currentPage={quickstartDoc}
          headings={quickstartDoc.headings}
          navGroups={navGroups}
          previous={null}
          next={quickstartDoc.next}
          initialStage="DEV"
        >
          <p>Dev stage body</p>
        </DocsShell>
      </TooltipProvider>
    )
    assert.match(devShellHtml, />dev<\/span>/)
  })
})

describe("All 21 untouched shadcn/ui primitives under docs/src/components/ui/*.tsx", () => {
  test("renders all 21 official shadcn base-maia b44FiwNyC primitives cleanly", () => {
    assert.equal(typeof badgeVariants({ variant: "secondary" }), "string")
    assert.equal(typeof buttonVariants({ variant: "outline" }), "string")
    assert.equal(typeof tabsListVariants({ variant: "default" }), "string")
    assert.equal(typeof SONNER_PRESET_STYLE, "object")

    const primitivesMarkup = renderToStaticMarkup(
      <TooltipProvider>
        <SidebarProvider>
          <Sidebar variant="inset" collapsible="icon">
            <SidebarHeader>
              <SidebarInput placeholder="Filter..." />
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                <SidebarGroupAction aria-label="Group action">+</SidebarGroupAction>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton isActive>Overview</SidebarMenuButton>
                      <SidebarMenuAction aria-label="Item action">*</SidebarMenuAction>
                      <SidebarMenuBadge>20</SidebarMenuBadge>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/guides/quickstart">
                            Quickstart
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuSkeleton showIcon />
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              <SidebarSeparator />
            </SidebarContent>
            <SidebarFooter>v0.0.1</SidebarFooter>
            <SidebarRail />
          </Sidebar>

          <SidebarInset className="min-w-0">
            <SidebarTrigger />

            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Docs</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Components</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <Alert>
              <AlertTitle>Notice</AlertTitle>
              <AlertDescription>All 21 primitives verified.</AlertDescription>
              <AlertAction>
                <Badge variant="outline">b44FiwNyC</Badge>
              </AlertAction>
            </Alert>

            <Card>
              <CardHeader>
                <CardTitle>Primitive Matrix</CardTitle>
                <CardDescription>Untouched shadcn/ui components</CardDescription>
                <CardAction>
                  <Button size="sm">Action</Button>
                </CardAction>
              </CardHeader>
              <CardContent className="min-w-0 grid-cols-1 space-y-3">
                <Label htmlFor="primitive-input">Search query</Label>
                <Input id="primitive-input" defaultValue="eggy" />
                <Textarea defaultValue="Notes" />
                <Progress value={75}>
                  <ProgressLabel>Completion</ProgressLabel>
                  <ProgressValue />
                </Progress>
                <Separator />
                <Skeleton className="h-4 w-24" />
                <ScrollArea className="h-20">
                  <div>Scrollable content</div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>

                <Tabs defaultValue="one">
                  <TabsList className="overflow-x-auto">
                    <TabsTrigger value="one">Tab One</TabsTrigger>
                    <TabsTrigger value="two">Tab Two</TabsTrigger>
                  </TabsList>
                  <TabsContent value="one">Panel One</TabsContent>
                  <TabsContent value="two">Panel Two</TabsContent>
                </Tabs>

                <div className="w-full min-w-0 max-w-full overflow-hidden rounded-xl border">
                  <Table>
                    <TableCaption>Stage summary</TableCaption>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Stage</TableHead>
                        <TableHead>Host</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>PROD</TableCell>
                        <TableCell>docs.eggy.sh</TableCell>
                      </TableRow>
                    </TableBody>
                    <TableFooter>
                      <TableRow>
                        <TableCell colSpan={2}>Verified</TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </div>

                <Dialog open={false}>
                  <DialogTrigger render={<Button variant="outline" />}>
                    Open Dialog
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Dialog Title</DialogTitle>
                      <DialogDescription>Dialog Description</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <DialogClose render={<Button variant="ghost" />}>
                        Close
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <DropdownMenu open={false}>
                  <DropdownMenuTrigger render={<Button variant="outline" />}>
                    Open Menu
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>Options</DropdownMenuLabel>
                      <DropdownMenuItem>
                        Item <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuCheckboxItem checked>
                        Checked
                      </DropdownMenuCheckboxItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuRadioGroup value="a">
                      <DropdownMenuRadioItem value="a">A</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>Sub Item</DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Popover open={false}>
                  <PopoverTrigger render={<Button variant="outline" />}>
                    Open Popover
                  </PopoverTrigger>
                  <PopoverContent>
                    <PopoverHeader>
                      <PopoverTitle>Popover</PopoverTitle>
                      <PopoverDescription>Details</PopoverDescription>
                    </PopoverHeader>
                  </PopoverContent>
                </Popover>

                <Sheet open={false}>
                  <SheetTrigger render={<Button variant="outline" />}>
                    Open Sheet
                  </SheetTrigger>
                  <SheetContent side="right" className="data-[side=right]:sm:max-w-xs">
                    <SheetHeader>
                      <SheetTitle>Sheet</SheetTitle>
                      <SheetDescription>Drawer content</SheetDescription>
                    </SheetHeader>
                    <SheetFooter>
                      <SheetClose render={<Button variant="ghost" />}>
                        Done
                      </SheetClose>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>

                <Tooltip>
                  <TooltipTrigger render={<Button variant="ghost" />}>
                    Hover
                  </TooltipTrigger>
                  <TooltipContent>Helpful hint</TooltipContent>
                </Tooltip>
              </CardContent>
              <CardFooter>Footer</CardFooter>
            </Card>
            <Toaster />
          </SidebarInset>
        </SidebarProvider>
      </TooltipProvider>
    )

    assert.match(primitivesMarkup, /data-slot="sidebar"/)
    assert.match(primitivesMarkup, /data-slot="breadcrumb"/)
    assert.match(primitivesMarkup, /data-slot="alert"/)
    assert.match(primitivesMarkup, /data-slot="card"/)
    assert.match(primitivesMarkup, /data-slot="table"/)
    assert.match(primitivesMarkup, /data-slot="tabs"/)
  })
})

describe("All 9 Next.js App Router views & boundaries under docs/src/app/**", () => {
  test("renders RootLayout, DocsHomePage, DocsSlugPage, TermsPage, PrivacyPage, DocsLoading, NotFound, DocsError, and GlobalError", async () => {
    assert.ok(rootMetadata.metadataBase instanceof URL)
    assert.deepEqual(rootMetadata.authors, [
      { name: "Muhammad Rendra", url: "https://github.com/mnrendra" },
    ])
    assert.equal(rootMetadata.creator, "Muhammad Rendra")
    assert.equal(rootViewport.width, "device-width")
    const layoutHtml = renderToStaticMarkup(
      <RootLayout>
        <div id="child-view">Content</div>
      </RootLayout>
    )
    assert.match(layoutHtml, /has-data-\[variant=inset\]:bg-sidebar/)
    assert.match(layoutHtml, /Skip to main content/)
    assert.match(layoutHtml, /id="child-view"/)

    assert.ok(homeMetadata.alternates?.canonical === "/")
    const homeHtml = renderToStaticMarkup(<DocsHomePage />)
    assert.match(homeHtml, /application\/ld\+json/)
    assert.match(homeHtml, /Eggy Documentation/)
    assert.match(homeHtml, /Explore Eggy Documentation/)

    const staticParams = generateStaticParams()
    assert.equal(staticParams.length, 20)

    const foundMeta = await generateSlugMetadata({
      params: Promise.resolve({ slug: ["guides", "gitflow"] }),
    })
    assert.equal(foundMeta.title, "3-Tier Zero-Sync-Commit GitFlow")
    assert.equal(foundMeta.alternates?.canonical, "/guides/gitflow")

    const missingMeta = await generateSlugMetadata({
      params: Promise.resolve({ slug: ["missing", "route"] }),
    })
    assert.equal(missingMeta.title, "Page Not Found")

    const slugJsx = await DocsSlugPage({
      params: Promise.resolve({ slug: ["cli", "delivery"] }),
    })
    const slugHtml = renderToStaticMarkup(slugJsx)
    assert.match(slugHtml, /eggy task, commit, push, status &amp; sync/)
    assert.match(slugHtml, /5 Strict Eggy Task Rules/)

    await assert.rejects(
      () =>
        DocsSlugPage({
          params: Promise.resolve({ slug: ["does", "not", "exist"] }),
        }),
      /NEXT_NOT_FOUND/
    )

    assert.equal(termsDynamic, "force-static")
    assert.equal(termsMetadata.title, "Terms of Service")
    const termsHtml = renderToStaticMarkup(<TermsPage />)
    assert.match(termsHtml, /MIT Open-Source Documentation License/)
    assert.match(termsHtml, /Eggy Docs Terms of Service/)
    assert.match(termsHtml, /Governed by the Eggy Terms of Service\./)
    assert.match(termsHtml, /Eggy Terms of Service/)
    assert.equal(termsHtml.includes("Eggy Studio Terms of Service"), false)

    assert.equal(privacyDynamic, "force-static")
    assert.equal(privacyMetadata.title, "Privacy Policy")
    const privacyHtml = renderToStaticMarkup(<PrivacyPage />)
    assert.match(privacyHtml, /Public Zero-Account Reading Posture/)
    assert.match(privacyHtml, /Eggy Docs Privacy Policy/)
    assert.match(privacyHtml, /Governed by the Eggy Privacy Policy\./)
    assert.match(privacyHtml, /Eggy Privacy Policy/)
    assert.equal(privacyHtml.includes("Eggy Studio Privacy Policy"), false)

    const loadingHtml = renderToStaticMarkup(<DocsLoading />)
    assert.match(loadingHtml, /data-slot="skeleton"/)

    const notFoundHtml = renderToStaticMarkup(<NotFound />)
    assert.match(notFoundHtml, /Documentation Page Not Found/)
    assert.match(notFoundHtml, /Return to Eggy Docs/)

    const errorHtml = renderToStaticMarkup(
      <DocsError error={new Error("Synthetic render failure")} reset={() => {}} />
    )
    assert.match(errorHtml, /Unable to Render Documentation Page/)
    assert.match(errorHtml, /Try Again/)

    const globalErrorHtml = renderToStaticMarkup(
      <GlobalError error={new Error("Critical root error")} reset={() => {}} />
    )
    assert.match(globalErrorHtml, /Eggy Docs Encountered an Error/)
    assert.match(globalErrorHtml, /Reload Docs/)

    assert.match(termsHtml, /Laws of the Republic of Singapore|laws of the Republic of Singapore/)
    assert.match(termsHtml, /Ketentuan Layanan Eggy Docs/)
    assert.match(privacyHtml, /Kebijakan Privasi Eggy Docs/)
    assert.match(
      renderToStaticMarkup(<StatutoryIndonesianAnnex kind="terms" />),
      /Hukum Republik Singapura/
    )
    assert.match(
      renderToStaticMarkup(<StatutoryIndonesianAnnex kind="privacy" />),
      /UU PDP No\. 27 Tahun 2022/
    )
  })

  test("enforces Planet49 preference cleanup on LegalPageHeader theme toggle and runtime Sec-GPC: 1 lock", async () => {
    const prevWindow = (globalThis as Record<string, unknown>).window
    const prevDocument = (globalThis as Record<string, unknown>).document
    const prevNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator")

    const storage = new Map<string, string>([["theme", "dark"]])
    let cookieJar = ""
    const dispatched: Array<{ type: string; detail?: unknown }> = []

    const mockWindow = {
      location: { protocol: "https:", hostname: "docs.eggy.sh" },
      localStorage: {
        getItem: (k: string) => storage.get(k) ?? null,
        setItem: (k: string, v: string) => storage.set(k, v),
        removeItem: (k: string) => storage.delete(k),
      },
      dispatchEvent: (ev: Event & { detail?: unknown }) => {
        dispatched.push({ type: ev.type, detail: ev.detail })
        return true
      },
    }
    const mockDocument = {
      get cookie() {
        return cookieJar
      },
      set cookie(val: string) {
        const pair = val.split(";")[0] ?? ""
        if (val.includes("Max-Age=0")) {
          const key = pair.split("=")[0]
          cookieJar = cookieJar
            .split(";")
            .map((s) => s.trim())
            .filter((s) => s && !s.startsWith(`${key}=`))
            .join("; ")
        } else {
          cookieJar = pair
        }
      },
    }

    try {
      ;(globalThis as Record<string, unknown>).window = mockWindow
      ;(globalThis as Record<string, unknown>).document = mockDocument
      Object.defineProperty(globalThis, "navigator", {
        value: { globalPrivacyControl: false },
        configurable: true,
      })

      // 1. Without preference consent, LegalPageHeader theme toggle clears localStorage.theme
      let chosenTheme = ""
      toggleLegalPageTheme("dark", (next) => {
        chosenTheme = next
        storage.set("theme", next)
      })
      await Promise.resolve()
      assert.equal(chosenTheme, "light")
      assert.equal(storage.has("theme"), false)

      // 2. Opting in stores v1.p1 and retains theme storage
      writeStoredPreferenceFlag(true)
      assert.equal(readStoredPreferenceFlag(), true)
      storage.set("theme", "dark")
      toggleLegalPageTheme("light", (next) => {
        chosenTheme = next
        storage.set("theme", next)
      })
      await Promise.resolve()
      assert.equal(chosenTheme, "dark")
      assert.equal(storage.get("theme"), "dark")

      // 3. When browser signals Sec-GPC: 1 (globalPrivacyControl: true), runtime locks preferences off
      Object.defineProperty(globalThis, "navigator", {
        value: { globalPrivacyControl: true },
        configurable: true,
      })
      assert.equal(isBrowserGlobalPrivacyControlEnabled(), true)
      assert.equal(readStoredPreferenceFlag(), false)
      writeStoredPreferenceFlag(true)
      assert.match(cookieJar, /eggy_cookie_consent=v1\.p0\.a0\./)
      assert.equal(storage.has("theme"), false)
      const gpcInlineHtml = renderToStaticMarkup(
        <CookiePreferencesActionLink renderInlineForTest />
      )
      assert.match(gpcInlineHtml, /aria-checked="false"/)
      assert.match(gpcInlineHtml, /disabled/)
      clearNonEssentialPreferenceStorage()
    } finally {
      if (prevWindow === undefined) delete (globalThis as Record<string, unknown>).window
      else (globalThis as Record<string, unknown>).window = prevWindow
      if (prevDocument === undefined) delete (globalThis as Record<string, unknown>).document
      else (globalThis as Record<string, unknown>).document = prevDocument
      if (prevNavigator) Object.defineProperty(globalThis, "navigator", prevNavigator)
    }
  })
})
