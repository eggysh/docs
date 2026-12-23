/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const WEB_ROOT = ".";
const APP_DIR_CANDIDATES = ["src/app","app"];
const NEXT_CONFIG_CANDIDATES = ["next.config.ts","next.config.mjs"];
const LEGACY_PAGES_DIRS = ["src/pages","pages"];
const IS_MONOREPO = false;

const errors = [];

function fail(msg) {
  errors.push(msg);
}

function collectSourceFiles(dirPath) {
  const out = [];
  if (!existsSync(dirPath)) return out;
  for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
    if (
      entry.name === "node_modules" ||
      entry.name === ".next" ||
      entry.name === "dist" ||
      entry.name === ".turbo"
    ) {
      continue;
    }
    const full = join(dirPath, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectSourceFiles(full));
    } else if (/\.(?:ts|tsx|mts|mjs)$/.test(entry.name) && !entry.name.endsWith(".d.ts")) {
      out.push(full);
    }
  }
  return out;
}

function hasTopDirective(source, directive) {
  const lines = source.split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("//") || line.startsWith("/*") || line.startsWith("*")) {
      continue;
    }
    return (
      line === `"${directive}"` ||
      line === `"${directive}";` ||
      line === `'${directive}'` ||
      line === `'${directive}';`
    );
  }
  return false;
}

if (!existsSync(join(ROOT_DIR, "eggy/NEXTJS_BEST_PRACTICES.md"))) {
  fail("Missing required eggy/NEXTJS_BEST_PRACTICES.md.");
}

for (const lockName of ["package-lock.json", "yarn.lock"]) {
  if (existsSync(join(ROOT_DIR, lockName))) {
    fail(`${lockName}: forbidden lockfile; use pnpm exclusively.`);
  }
}

const docMarkers = [
  ["AGENTS.md", "eggy/NEXTJS_BEST_PRACTICES.md"],
  ["CLAUDE.md", "@eggy/NEXTJS_BEST_PRACTICES.md"],
  ["GEMINI.md", "@eggy/NEXTJS_BEST_PRACTICES.md"],
  [".github/copilot-instructions.md", "eggy/NEXTJS_BEST_PRACTICES.md"],
  ...(IS_MONOREPO ? [["apps/web/AGENTS.md", "eggy/NEXTJS_BEST_PRACTICES.md"]] : []),
];
for (const [docPath, marker] of docMarkers) {
  const full = join(ROOT_DIR, docPath);
  if (existsSync(full)) {
    const txt = readFileSync(full, "utf8");
    if (!txt.includes(marker)) {
      fail(`${docPath}: must reference '${marker}'.`);
    }
  }
}

for (const pagesRel of LEGACY_PAGES_DIRS) {
  if (existsSync(join(ROOT_DIR, pagesRel))) {
    fail(`${pagesRel}: legacy Pages Router directory is forbidden; use Next.js App Router exclusively.`);
  }
}

for (const cfgRel of NEXT_CONFIG_CANDIDATES) {
  const cfgFull = join(ROOT_DIR, cfgRel);
  if (!existsSync(cfgFull)) continue;
  const txt = readFileSync(cfgFull, "utf8");
  if (!/reactStrictMode\s*:\s*true/.test(txt)) {
    fail(`${cfgRel}: must enable 'reactStrictMode: true'.`);
  }
  if (!/poweredByHeader\s*:\s*false/.test(txt)) {
    fail(`${cfgRel}: must set 'poweredByHeader: false'.`);
  }
  if (!txt.includes("Strict-Transport-Security")) {
    fail(`${cfgRel}: must configure 'Strict-Transport-Security' security header.`);
  }
  if (!txt.includes("Content-Security-Policy")) {
    fail(`${cfgRel}: must configure 'Content-Security-Policy' security header.`);
  }
}

const activeAppDirRel = APP_DIR_CANDIDATES.find((rel) => existsSync(join(ROOT_DIR, rel)));
if (activeAppDirRel) {
  const activeAppDirFull = join(ROOT_DIR, activeAppDirRel);
  const rootLayoutFull = join(activeAppDirFull, "layout.tsx");

  if (existsSync(rootLayoutFull)) {
    const layoutTxt = readFileSync(rootLayoutFull, "utf8");
    if (!layoutTxt.includes("metadataBase")) {
      fail(`${activeAppDirRel}/layout.tsx: must configure 'metadataBase' for canonical & Open Graph URLs.`);
    }
    for (const requiredBoundary of [
      "not-found.tsx",
      "error.tsx",
      "global-error.tsx",
      "loading.tsx",
      "robots.ts",
      "sitemap.ts",
    ]) {
      if (!existsSync(join(activeAppDirFull, requiredBoundary))) {
        fail(`${activeAppDirRel}/${requiredBoundary}: missing required Next.js App Router resilience/SEO boundary.`);
      }
    }
  }

  for (const appFile of collectSourceFiles(activeAppDirFull)) {
    const relPath = relative(ROOT_DIR, appFile);
    if (/(?:^|\/)((?:page|layout)\.tsx)$/.test(relPath)) {
      const src = readFileSync(appFile, "utf8");
      if (hasTopDirective(src, "use client")) {
        fail(`${relPath}: 'page.tsx' and 'layout.tsx' must remain Server Components (move 'use client' to leaf components).`);
      }
    }
  }

  const scanDirs = IS_MONOREPO
    ? [WEB_ROOT]
    : ["src", "app", "components", "hooks", "lib"];
  const scannedFiles = new Set();
  for (const relDir of scanDirs) {
    for (const f of collectSourceFiles(join(ROOT_DIR, relDir))) {
      scannedFiles.add(f);
    }
  }
  const legacyNextImportRe = /from\s+["']next\/(?:router|head|document)["']/;
  const clientServerImportRe =
    /^\s*import\s+(?!type\b)[^"']*?from\s+["'](?:@workspace\/core\/server|server-only|[^"']*-server(?:\.[jt]s)?)["']/m;
  for (const srcFile of scannedFiles) {
    const relPath = relative(ROOT_DIR, srcFile);
    if (relPath.includes("components/ui/") || relPath.startsWith("packages/ui/")) {
      continue;
    }
    const src = readFileSync(srcFile, "utf8");
    const legacyMatch = src.match(legacyNextImportRe);
    if (legacyMatch) {
      fail(`${relPath}: forbidden legacy import '${legacyMatch[0]}'; use Next.js App Router APIs.`);
    }
    if (hasTopDirective(src, "use client")) {
      if (clientServerImportRe.test(src)) {
        fail(`${relPath}: '"use client"' modules must never import server-only modules ('@workspace/core/server' or '*-server').`);
      }
    }
    if (/\/lib\/[^/]+-server\.ts$/.test(relPath) && !/import\s+["']server-only["']/.test(src)) {
      fail(`${relPath}: server data-access modules ('lib/*-server.ts') must include 'import "server-only"'.`);
    }
    if (hasTopDirective(src, "use server")) {
      const nonAsyncExportRe = /^export\s+(?:const|let|var|class|function(?!\s+async))\b/m;
      const syncFuncExportRe = /^export\s+function\s+/m;
      if (nonAsyncExportRe.test(src) || syncFuncExportRe.test(src)) {
        fail(`${relPath}: '"use server"' modules must only export 'async function' Server Actions.`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error("Next.js App Router best-practices verification failed:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("Next.js App Router best practices verified cleanly.");
