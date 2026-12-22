export interface ParsedDocPage {
  title: string
  description: string
  slug: string
  order: number
  body: string
  sourcePath: string
}

export interface ExtractedHeading {
  level: 2 | 3
  text: string
  id: string
}

export function resolveDocsStageFromHost(hostnameOrRef?: string): "LOCAL" | "DEV" | "STG" | "HOT" | "PROD"
export function readDocsVersion(options?: {
  env?: NodeJS.ProcessEnv
  version?: string
  useGitHistory?: boolean
}): string
export function escapeHtml(raw: unknown): string
export function parseFrontmatterDocument(raw: string, relPath: string): ParsedDocPage
export function loadAndValidateDocs(contentDir?: string): ParsedDocPage[]
export function slugifyHeading(text: string): string
export function extractMarkdownHeadings(markdown: string): ExtractedHeading[]
export function renderSafeMarkdownHtml(markdown: string): string
export function buildDocumentationSite(options?: {
  contentDir?: string
  distDir?: string
  publicDir?: string
  publicOnly?: boolean
  env?: NodeJS.ProcessEnv
  version?: string
  useGitHistory?: boolean
}): {
  site: string
  package: string
  version: string
  release_version: string
  pageCount: number
  pages: Array<{
    title: string
    description: string
    slug: string
    order: number
    sourcePath: string
    headings: ExtractedHeading[]
  }>
}
