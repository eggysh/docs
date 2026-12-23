"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { EggyBrandIcon, EggyBrandMark } from "@/components/eggy-brand-mark"
import {
  GitHubBrandIcon,
  NpmBrandIcon,
} from "@/components/third-party-brand-icons"
import { SiteLegalFooter } from "@/components/site-legal-footer"
import { resolveDocIcon } from "@/components/docs/doc-nav-icons"
import {
  DocsRightTocContent,
  DocsRightTocRail,
} from "@/components/docs/docs-right-toc"
import { DocsSearchDialog } from "@/components/docs/docs-search-dialog"
import {
  APP_VERSION,
  EGGY_DOCS_STAGE_URLS,
  EGGY_LOCAL_DOCS_URL,
  EGGY_STUDIO_STAGE_URLS,
  getStatusUrl,
  getSupportUrl,
  resolveRuntimeStageLabel,
  resolveStudioLandingNavigationUrl,
  type RuntimeStageLabel,
} from "@/lib/site-config"
import type {
  DocHeadingItem,
  DocNavGroup,
  DocPageSummary,
  DocSearchEntry,
} from "@/lib/docs-server"
import {
  ActivityIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ExternalLinkIcon,
  GlobeIcon,
  LifeBuoyIcon,
  ListTreeIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "lucide-react"

function subscribeNoop(): () => void {
  return () => {}
}

function useRuntimeStage(fallbackStage: RuntimeStageLabel): RuntimeStageLabel {
  return React.useSyncExternalStore(
    subscribeNoop,
    () =>
      typeof window !== "undefined"
        ? resolveRuntimeStageLabel(window.location.hostname)
        : fallbackStage,
    () => fallbackStage
  )
}

const STAGE_ITEMS: ReadonlyArray<{
  stage: RuntimeStageLabel
  label: string
  host: string
  origin: string
}> = [
  {
    stage: "PROD",
    label: "Production",
    host: "docs.eggy.sh",
    origin: EGGY_DOCS_STAGE_URLS.PROD,
  },
  {
    stage: "STG",
    label: "Staging",
    host: "docs-stg.eggy.sh",
    origin: EGGY_DOCS_STAGE_URLS.STG,
  },
  {
    stage: "HOT",
    label: "Hotfix",
    host: "docs-hot.eggy.sh",
    origin: EGGY_DOCS_STAGE_URLS.HOT,
  },
  {
    stage: "DEV",
    label: "Development",
    host: "docs-dev.eggy.sh",
    origin: EGGY_DOCS_STAGE_URLS.DEV,
  },
]

function DocsLeftSidebar({
  navGroups,
  stageLabel,
  onOpenSearch,
}: {
  navGroups: DocNavGroup[]
  stageLabel: RuntimeStageLabel
  onOpenSearch: () => void
}) {
  const pathname = usePathname()
  const { openMobile, setOpenMobile, open, setOpen } = useSidebar()
  const studioOrigin = EGGY_STUDIO_STAGE_URLS[stageLabel]

  function handleNavClick() {
    if (openMobile) {
      setOpenMobile(false)
      return
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(orientation: portrait)").matches &&
      open
    ) {
      setOpen(false)
    }
  }

  function handleLandingBrandClick(
    event: React.MouseEvent<HTMLAnchorElement>
  ) {
    handleNavClick()
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      typeof window === "undefined"
    ) {
      return
    }
    const navUrl = resolveStudioLandingNavigationUrl(
      stageLabel,
      window.location.hostname
    )
    if (navUrl !== studioOrigin) {
      event.preventDefault()
      window.location.assign(navUrl)
    }
  }

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader className="gap-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip="Back to Landing Page"
              nativeButton={false}
              render={
                <a
                  href={studioOrigin}
                  onClick={handleLandingBrandClick}
                />
              }
            >
              <EggyBrandMark size="sidebar" />
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">Eggy Docs</span>
                <span className="truncate text-xs text-muted-foreground">
                  Documentation Suite
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <div className="px-1 group-data-[collapsible=icon]:hidden">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-between text-muted-foreground"
            onClick={onOpenSearch}
          >
            <span className="flex items-center gap-2">
              <SearchIcon className="size-3.5" />
              <span>Search docs...</span>
            </span>
            <Badge variant="secondary" className="font-mono text-[10px]">
              ⌘K
            </Badge>
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarMenu>
              {group.items.map((item) => {
                const Icon = resolveDocIcon(item.slug)
                const isActive =
                  item.slug === "/"
                    ? pathname === "/"
                    : pathname === item.slug
                return (
                  <SidebarMenuItem key={item.slug}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.title}
                      nativeButton={false}
                      render={<Link href={item.slug} onClick={handleNavClick} />}
                    >
                      <Icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}

        <SidebarGroup>
          <SidebarGroupLabel>Ecosystem</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip={`Eggy Studio (${studioOrigin})`}
                nativeButton={false}
                render={
                  <a
                    href={studioOrigin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                  />
                }
              >
                <EggyBrandIcon />
                <span className="flex-1 truncate">Eggy Studio</span>
                <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="GitHub @eggysh"
                nativeButton={false}
                render={
                  <a
                    href="https://github.com/eggysh"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                  />
                }
              >
                <GitHubBrandIcon />
                <span className="flex-1 truncate">GitHub @eggysh</span>
                <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="NPM @eggysh"
                nativeButton={false}
                render={
                  <a
                    href="https://www.npmjs.com/org/eggysh"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                  />
                }
              >
                <NpmBrandIcon />
                <span className="flex-1 truncate">NPM @eggysh</span>
                <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip={`Support (${getSupportUrl("/", stageLabel)})`}
                nativeButton={false}
                render={
                  <a
                    href={getSupportUrl("/", stageLabel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                  />
                }
              >
                <LifeBuoyIcon />
                <span className="flex-1 truncate">Support</span>
                <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip={`Status (${getStatusUrl("/", stageLabel)})`}
                nativeButton={false}
                render={
                  <a
                    href={getStatusUrl("/", stageLabel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                  />
                }
              >
                <ActivityIcon />
                <span className="flex-1 truncate">Status</span>
                <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center justify-between px-2 pb-0.5 font-mono text-[11px] text-muted-foreground group-data-[collapsible=icon]:hidden">
          <span>{APP_VERSION}</span>
          {stageLabel !== "PROD" && <span>{stageLabel.toLowerCase()}</span>}
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

export interface DocsShellProps {
  currentPage: DocPageSummary
  headings: DocHeadingItem[]
  navGroups: DocNavGroup[]
  searchEntries: DocSearchEntry[]
  previous: DocPageSummary | null
  next: DocPageSummary | null
  initialStage: RuntimeStageLabel
  children: React.ReactNode
}

export function DocsShell({
  currentPage,
  headings,
  navGroups,
  searchEntries,
  previous,
  next,
  initialStage,
  children,
}: DocsShellProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const stageLabel = useRuntimeStage(initialStage)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [mobileTocOpen, setMobileTocOpen] = React.useState(false)

  const currentSlugPath = currentPage.slug === "/" ? "" : currentPage.slug
  const visibleStageItems =
    stageLabel === "LOCAL"
      ? [
          {
            stage: "LOCAL" as const,
            label: "Local",
            host: "localhost:3002",
            origin: EGGY_LOCAL_DOCS_URL,
          },
          ...STAGE_ITEMS,
        ]
      : STAGE_ITEMS

  return (
    <SidebarProvider>
      <DocsSearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        entries={searchEntries}
      />

      <DocsLeftSidebar
        navGroups={navGroups}
        stageLabel={stageLabel}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <SidebarInset className="@container/main min-w-0 max-w-full overflow-x-clip">
        <header className="sticky top-0 z-20 flex h-14 min-h-14 shrink-0 flex-nowrap items-center justify-between gap-2 overflow-x-clip border-b bg-background/95 backdrop-blur-sm transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 group-has-data-[collapsible=icon]/sidebar-wrapper:min-h-12 supports-backdrop-filter:bg-background/80 md:rounded-t-xl">
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden px-3 @lg/main:px-4">
            <SidebarTrigger className="-ml-1 shrink-0" />
            <Separator
              orientation="vertical"
              className="mr-1 shrink-0 data-vertical:h-4 data-vertical:self-auto @lg/main:mr-2"
            />
            <Breadcrumb className="min-w-0 flex-1 overflow-hidden">
              <BreadcrumbList className="min-w-0 flex-nowrap overflow-hidden">
                <BreadcrumbItem className="hidden shrink-0 sm:inline-flex">
                  <BreadcrumbLink render={<Link href="/" />}>
                    Eggy Docs
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden shrink-0 sm:inline-flex" />
                <BreadcrumbItem className="hidden shrink-0 md:inline-flex">
                  <span className="text-muted-foreground">
                    {currentPage.group}
                  </span>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden shrink-0 md:inline-flex" />
                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbPage className="truncate">
                    {currentPage.title}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {stageLabel !== "PROD" && (
              <Badge variant="secondary" className="hidden shrink-0 font-mono text-[10px] sm:inline-flex">
                {stageLabel}
              </Badge>
            )}
          </div>

          <div className="ml-auto flex shrink-0 flex-nowrap items-center justify-end gap-1.5 px-3 @lg/main:gap-2 @lg/main:px-4">
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label="Search documentation"
                    onClick={() => setSearchOpen(true)}
                  >
                    <SearchIcon />
                  </Button>
                }
              />
              <TooltipContent>Search documentation (⌘K)</TooltipContent>
            </Tooltip>

            <Sheet open={mobileTocOpen} onOpenChange={setMobileTocOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon-sm"
                    className="xl:hidden"
                    aria-label="Open on this page sub-navigation"
                  >
                    <ListTreeIcon />
                  </Button>
                }
              />
              <SheetContent
                side="right"
                className="flex w-72 flex-col p-0 sm:max-w-xs"
              >
                <SheetHeader className="sr-only">
                  <SheetTitle>On this page</SheetTitle>
                  <SheetDescription>
                    Sub-navigation for jumping and scrolling up or down the current page.
                  </SheetDescription>
                </SheetHeader>
                <DocsRightTocContent
                  headings={headings}
                  onNavigate={() => setMobileTocOpen(false)}
                />
              </SheetContent>
            </Sheet>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label="Switch documentation environment"
                    className="hidden sm:inline-flex"
                  >
                    <GlobeIcon data-icon="inline-start" />
                    <span className="font-mono text-xs">{stageLabel}</span>
                  </Button>
                }
              />
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Documentation Environments</DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  {visibleStageItems.map((envItem) => (
                    <DropdownMenuItem
                      key={envItem.stage}
                      render={
                        <a
                          href={`${envItem.origin}${currentSlugPath}`}
                          className="flex w-full items-center justify-between gap-2"
                        />
                      }
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-foreground">
                          {envItem.label}
                        </div>
                        <div className="truncate font-mono text-[11px] text-muted-foreground">
                          {envItem.host}
                        </div>
                      </div>
                      {stageLabel === envItem.stage && (
                        <CheckIcon className="size-4 shrink-0 text-primary" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={() =>
                      setTheme(resolvedTheme === "dark" ? "light" : "dark")
                    }
                    aria-label="Toggle color theme"
                  >
                    <MoonIcon className="dark:hidden" />
                    <SunIcon className="hidden dark:block" />
                  </Button>
                }
              />
              <TooltipContent>
                <span className="dark:hidden">Switch to dark theme (shortcut: D)</span>
                <span className="hidden dark:inline">Switch to light theme (shortcut: D)</span>
              </TooltipContent>
            </Tooltip>
          </div>
        </header>

        <div className="flex min-w-0 flex-1 items-start">
          <main
            id="main-content"
            className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10 xl:px-12"
          >
            <div className="mx-auto w-full max-w-3xl min-w-0">
              <div className="mb-8 space-y-3 border-b pb-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{currentPage.group}</Badge>
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {APP_VERSION}
                  </Badge>
                </div>
                <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
                  {currentPage.title}
                </h1>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {currentPage.description}
                </p>
              </div>

              <article className="min-w-0">{children}</article>

              {(previous || next) && (
                <nav
                  aria-label="Pagination"
                  className="mt-12 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2"
                >
                  {previous ? (
                    <Link
                      href={previous.slug}
                      className="group block min-w-0 focus-visible:outline-none"
                    >
                      <Card className="h-full transition-colors group-hover:border-primary/40 group-hover:bg-accent/40 group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50">
                        <CardHeader>
                          <CardDescription className="flex items-center gap-1.5 text-xs">
                            <ArrowLeftIcon className="size-3.5" />
                            <span>Previous</span>
                          </CardDescription>
                          <CardTitle className="truncate text-sm sm:text-base">
                            {previous.title}
                          </CardTitle>
                        </CardHeader>
                      </Card>
                    </Link>
                  ) : (
                    <div className="hidden sm:block" />
                  )}

                  {next && (
                    <Link
                      href={next.slug}
                      className="group block min-w-0 focus-visible:outline-none"
                    >
                      <Card className="h-full text-right transition-colors group-hover:border-primary/40 group-hover:bg-accent/40 group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50">
                        <CardHeader>
                          <CardDescription className="flex items-center justify-end gap-1.5 text-xs">
                            <span>Next</span>
                            <ArrowRightIcon className="size-3.5" />
                          </CardDescription>
                          <CardTitle className="truncate text-sm sm:text-base">
                            {next.title}
                          </CardTitle>
                        </CardHeader>
                      </Card>
                    </Link>
                  )}
                </nav>
              )}
            </div>
          </main>

          <DocsRightTocRail headings={headings} />
        </div>

        <SiteLegalFooter variant="dashboard" stage={stageLabel} />
      </SidebarInset>
    </SidebarProvider>
  )
}
