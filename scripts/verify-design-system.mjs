/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const LOCKED_PRESET = {"presetCode":"b44FiwNyC","componentsStyle":"base-maia","baseColor":"neutral","iconLibrary":"lucide","iconPackage":"lucide-react","radiusRem":"0.625rem","menuColor":"default","menuAccent":"subtle","monorepo":false,"pointer":true,"rtl":false};
const COMPONENT_JSON_PATHS = ["components.json"];
const FORBIDDEN_DEP_PREFIXES = ["@headlessui/","@mui/","@chakra-ui/","@mantine/","@radix-ui/","@hugeicons/react","@tabler/icons-react","@phosphor-icons/react","@remixicon/react"];
const FORBIDDEN_DEP_EXACT = new Set(["antd", "daisyui", "react-icons"]);

const errors = [];

function fail(msg) {
  errors.push(msg);
}

function collectFiles(dirPath, ext) {
  const out = [];
  if (!existsSync(dirPath)) return out;
  for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === "dist") continue;
    const full = join(dirPath, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(full, ext));
    } else if (entry.name.endsWith(ext)) {
      out.push(full);
    }
  }
  return out;
}

if (!existsSync(join(ROOT_DIR, "eggy/DESIGN_SYSTEM.md"))) {
  fail("Missing required eggy/DESIGN_SYSTEM.md.");
}

for (const lockName of ["package-lock.json", "yarn.lock"]) {
  if (existsSync(join(ROOT_DIR, lockName))) {
    fail(`${lockName}: forbidden lockfile; use pnpm exclusively.`);
  }
}

for (const [docPath, marker] of [
  ["AGENTS.md", "eggy/DESIGN_SYSTEM.md"],
  ["CLAUDE.md", "@eggy/DESIGN_SYSTEM.md"],
  ["GEMINI.md", "@eggy/DESIGN_SYSTEM.md"],
  [".github/copilot-instructions.md", "eggy/DESIGN_SYSTEM.md"],
]) {
  const full = join(ROOT_DIR, docPath);
  if (existsSync(full)) {
    const txt = readFileSync(full, "utf8");
    if (!txt.includes(marker)) {
      fail(`${docPath}: must reference '${marker}'.`);
    }
  }
}

const presentComponentConfigs = COMPONENT_JSON_PATHS.filter((p) => existsSync(join(ROOT_DIR, p)));
for (const relPath of presentComponentConfigs) {
  const cfg = JSON.parse(readFileSync(join(ROOT_DIR, relPath), "utf8"));
  const checks = [
    ["style", cfg.style, LOCKED_PRESET.componentsStyle],
    ["tailwind.baseColor", cfg.tailwind?.baseColor, LOCKED_PRESET.baseColor],
    ["tailwind.cssVariables", cfg.tailwind?.cssVariables, true],
    ["iconLibrary", cfg.iconLibrary, LOCKED_PRESET.iconLibrary],
    ["rtl", Boolean(cfg.rtl), LOCKED_PRESET.rtl],
    ["menuColor", cfg.menuColor, LOCKED_PRESET.menuColor],
    ["menuAccent", cfg.menuAccent, LOCKED_PRESET.menuAccent],
  ];
  for (const [key, actual, expected] of checks) {
    if (actual !== expected) {
      fail(`${relPath}: '${key}' must be ${JSON.stringify(expected)} (got ${JSON.stringify(actual)}).`);
    }
  }
}

const cssCandidates = [
  "packages/ui/src/styles/globals.css",
  "src/app/globals.css",
  "app/globals.css",
  "src/index.css",
];
for (const cssRel of cssCandidates) {
  const cssFull = join(ROOT_DIR, cssRel);
  if (!existsSync(cssFull)) continue;
  const css = readFileSync(cssFull, "utf8");
  if (!css.includes(`--radius: ${LOCKED_PRESET.radiusRem};`)) {
    fail(`${cssRel}: '--radius' must remain '${LOCKED_PRESET.radiusRem}'.`);
  }
  if (LOCKED_PRESET.pointer && !css.includes("cursor: pointer;")) {
    fail(`${cssRel}: missing pointer cursor rule ('use pointer on buttons = true').`);
  }
  if (!css.includes('[data-slot="table-container"]')) {
    fail(`${cssRel}: missing universal '[data-slot="table-container"]' horizontal scrollability guard. See DESIGN_SYSTEM.md.`);
  }
  if (!css.includes('[data-slot="popover-content"]')) {
    fail(`${cssRel}: missing '[data-slot="popover-content"]' overflow guard. See DESIGN_SYSTEM.md.`);
  }
  if (LOCKED_PRESET.monorepo && cssRel === "packages/ui/src/styles/globals.css") {
    if (!css.includes("@source") || !css.includes("apps/")) {
      fail(`${cssRel}: must declare Tailwind v4 '@source' scanning workspace 'apps/' templates.`);
    }
    if (/^@source\s+["'][^"']*apps\/(?:\*\*|web\/\*\*)\/\*\.\{ts,tsx\}["']/m.test(css)) {
      fail(`${cssRel}: '@source' must target explicit source folders ('apps/*/app', 'apps/*/components') instead of 'apps/**/*' so '.next/dev/types/*.ts' never triggers HMR reload loops.`);
    }
  }
}

const pkgCandidates = ["package.json", "apps/web/package.json", "packages/ui/package.json"];
for (const pkgRel of pkgCandidates) {
  const pkgFull = join(ROOT_DIR, pkgRel);
  if (!existsSync(pkgFull)) continue;
  const pkg = JSON.parse(readFileSync(pkgFull, "utf8"));
  const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
  for (const dep of Object.keys(deps)) {
    if (FORBIDDEN_DEP_EXACT.has(dep) || FORBIDDEN_DEP_PREFIXES.some((p) => dep.startsWith(p))) {
      fail(`${pkgRel}: forbidden UI/icon dependency '${dep}'. See DESIGN_SYSTEM.md.`);
    }
  }
}

const appDirs = LOCKED_PRESET.monorepo
  ? ["apps/web/app", "apps/web/components"]
  : ["src/app", "src/components", "app", "components"];
const rawControlRe = /<(button|input|select|textarea|label|table)(?=[\s/>])/g;
const hardcodedPaletteRe =
  /\b(?:bg|text|border|ring|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:\d{2,3}|950)\b/g;
const rtlBloatRe =
  /\b(?:rtl:|ltr:|DirectionProvider|useDirection)|(?:^|[\s"':])(?:-?(?:ps|pe|ms|me)-\d|text-(?:start|end)|slide-(?:in-from|out-to)-(?:start|end)-)/m;
const physicalLtrRe = /\b(?:pl|pr|ml|mr)-\d|\btext-(?:left|right)\b/g;

let usesInsetSidebar = false;
for (const dirRel of appDirs) {
  for (const fullPath of collectFiles(join(ROOT_DIR, dirRel), ".tsx")) {
    const relPath = relative(ROOT_DIR, fullPath);
    if (relPath.includes("components/ui/")) continue;
    const content = readFileSync(fullPath, "utf8");
    if (content.includes('variant="inset"')) {
      usesInsetSidebar = true;
    }
    const insetTagMatch = content.match(/<SidebarInset\b[^>]*>/);
    if (insetTagMatch && /\b(?:min-h-svh|min-h-screen|rounded-none|m-0)\b/.test(insetTagMatch[0])) {
      fail(`${relPath}: <SidebarInset> must not set min-h-svh, min-h-screen, rounded-none, or m-0; preserve official shadcn inset margins and rounded-xl corners. See DESIGN_SYSTEM.md.`);
    }
    if (insetTagMatch && !/\bmin-w-0\b/.test(insetTagMatch[0])) {
      fail(`${relPath}: <SidebarInset> must declare 'min-w-0' so wide tables/code blocks scroll cleanly without expanding past the viewport. See DESIGN_SYSTEM.md.`);
    }
    if (/<SidebarGroupLabel\b[^>]*>\s*(?:Surfaces|Ecosystem)\s*<\/SidebarGroupLabel>/i.test(content)) {
      fail(`${relPath}: redundant left-sidebar 'Surfaces'/'Ecosystem' group is forbidden because <SiteLegalFooter /> already renders sibling surfaces. See DESIGN_SYSTEM.md.`);
    }
    if (/<TabsList\b[^>]*\bflex-wrap\b/.test(content)) {
      fail(`${relPath}: <TabsList> must scroll horizontally ('overflow-x-auto') instead of wrapping with 'flex-wrap'. See DESIGN_SYSTEM.md.`);
    }
    const rawMatch = content.match(rawControlRe);
    if (rawMatch) {
      fail(`${relPath}: raw HTML control '${rawMatch[0]}>' is forbidden; use official shadcn components.`);
    }
    const colorMatch = content.match(hardcodedPaletteRe);
    if (colorMatch) {
      fail(`${relPath}: hardcoded Tailwind palette '${colorMatch[0]}' is forbidden; use semantic preset tokens.`);
    }
    const labelRe = /<(?:Field)?Label\b[^>]*>([\s\S]*?)<\/(?:Field)?Label>/g;
    let lm;
    while ((lm = labelRe.exec(content)) !== null) {
      const inner = lm[1].trim().replace(/^<[A-Z][A-Za-z0-9]*Icon\b[^>]*\/>\s*/, "");
      if (/<(?:InlineCode|code|strong|em|b|i|a)\b/.test(inner) && !/^<span\b[\s\S]*<\/span>$/.test(inner)) {
        const line = content.slice(0, lm.index).split("\n").length;
        fail(`${relPath}:${line}: wrap mixed text + inline tags inside '<Label><span>...</span></Label>' to prevent flex-column splitting.`);
      }
    }
    const headerBlockRe = /<header\b[\s\S]*?<\/header>/g;
    let hm;
    while ((hm = headerBlockRe.exec(content)) !== null) {
      if (/<Badge\b[^>]*>\s*\{(?:stage|stageLabel|activeStage)\}\s*<\/Badge>/.test(hm[0])) {
        const line = content.slice(0, hm.index).split("\n").length;
        fail(`${relPath}:${line}: environment/stage <Badge> is forbidden inside <header>; show lowercase stage only in the left <SidebarFooter>. See DESIGN_SYSTEM.md.`);
      }
    }
    if (!LOCKED_PRESET.rtl) {
      const rtlMatch = content.match(rtlBloatRe);
      if (rtlMatch) {
        fail(`${relPath}: RTL code/class '${rtlMatch[0].trim()}' is forbidden ('enable rtl support = false').`);
      }
    } else {
      const ltrMatch = content.match(physicalLtrRe);
      if (ltrMatch) {
        fail(`${relPath}: physical LTR class '${ltrMatch[0]}' is forbidden when 'enable rtl support = true'.`);
      }
    }
  }
}

if (usesInsetSidebar) {
  const layoutFull = join(ROOT_DIR, "src/app/layout.tsx");
  if (existsSync(layoutFull)) {
    const layoutSrc = readFileSync(layoutFull, "utf8");
    const insetBgMatches = layoutSrc.match(/has-data-\[variant=inset\]:bg-sidebar/g) ?? [];
    if (insetBgMatches.length < 2) {
      fail("src/app/layout.tsx: root <html> and <body> must BOTH include 'has-data-[variant=inset]:bg-sidebar' so overscroll never exposes bg-background.");
    }
  }
}

if (!LOCKED_PRESET.rtl && existsSync(join(ROOT_DIR, "packages/ui/src/components/direction.tsx"))) {
  fail("packages/ui/src/components/direction.tsx: must not exist when 'enable rtl support = false'.");
}

if (errors.length > 0) {
  console.error(`UI Design System preset (${LOCKED_PRESET.presetCode}) verification failed:`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`UI Design System preset (${LOCKED_PRESET.presetCode}) verified cleanly.`);
