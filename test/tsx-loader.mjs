/**
 * Copyright (c) 2026 Eggy
 * @author Muhammad Rendra <https://github.com/mnrendra>
 * @license MIT
 */
import { existsSync, readFileSync, statSync } from "node:fs"
import { createRequire, registerHooks } from "node:module"
import { dirname, extname, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const require = createRequire(import.meta.url)
const nextSwc = require("next/dist/build/swc")

const TEST_DIR = dirname(fileURLToPath(import.meta.url))
const DOCS_ROOT = resolve(TEST_DIR, "..")
const SRC_ROOT = resolve(DOCS_ROOT, "src")

const virtualUrl = (name) =>
  pathToFileURL(resolve(TEST_DIR, `__virtual_${name}__.mjs`)).href

const VIRTUAL_MODULES = new Map([
  [virtualUrl("server-only"), "export default {};\n"],
  [
    virtualUrl("next-headers"),
    `export async function cookies() {
  return { get: () => undefined, getAll: () => [], has: () => false, set: () => {}, delete: () => {} };
}
export async function headers() {
  return new Headers();
}
`,
  ],
  [
    virtualUrl("next-cache"),
    `export function revalidatePath() {}
export function revalidateTag() {}
export function unstable_noStore() {}
`,
  ],
  [
    virtualUrl("next-server"),
    `export class NextResponse extends Response {
  static json(body, init) {
    return Response.json(body, init);
  }
}
`,
  ],
  [
    virtualUrl("next-og"),
    `export class ImageResponse extends Response {
  constructor(element, options = {}) {
    super("PNG", {
      status: 200,
      headers: { "content-type": "image/png" },
    });
    this.element = element;
    this.options = options;
  }
}
`,
  ],
  [
    virtualUrl("next-font-google"),
    `function createFontStub(defaultVar) {
  return function fontLoader(options = {}) {
    return {
      className: "mock-font",
      variable: options.variable || defaultVar,
      style: { fontFamily: "sans-serif" },
    };
  };
}
export const Outfit = createFontStub("--font-sans");
export const Geist_Mono = createFontStub("--font-mono");
`,
  ],
  [
    virtualUrl("next-image"),
    `import * as React from "react";
export default function Image({ src, alt = "", ...rest }) {
  return React.createElement("img", { src: typeof src === "string" ? src : "", alt, ...rest });
}
`,
  ],
  [
    virtualUrl("next-script"),
    `export default function Script() { return null; }\n`,
  ],
  [
    virtualUrl("next-dynamic"),
    `import * as React from "react";
export default function dynamic(_loader, options) {
  return function DynamicPlaceholder() {
    return options && typeof options.loading === "function" ? React.createElement(options.loading) : null;
  };
}
`,
  ],
  [
    virtualUrl("next-navigation"),
    `export function useRouter() {
  return {
    push: () => {},
    replace: () => {},
    back: () => {},
    forward: () => {},
    refresh: () => {},
    prefetch: () => {},
  };
}
export function usePathname() {
  return "/";
}
export function useSearchParams() {
  return new URLSearchParams();
}
export function redirect(url) {
  throw new Error("NEXT_REDIRECT:" + url);
}
export function notFound() {
  throw new Error("NEXT_NOT_FOUND");
}
`,
  ],
  [
    virtualUrl("next-link"),
    `import * as React from "react";
export default function Link({ href, children, prefetch: _prefetch, scroll: _scroll, replace: _replace, ...rest }) {
  const resolvedHref = typeof href === "string" ? href : href?.pathname || "/";
  return React.createElement("a", { href: resolvedHref, ...rest }, children);
}
`,
  ],
  [
    virtualUrl("next-themes"),
    `export function useTheme() {
  return {
    theme: "dark",
    resolvedTheme: "dark",
    systemTheme: "dark",
    themes: ["light", "dark"],
    setTheme: () => {},
  };
}
export function ThemeProvider({ children }) {
  return children;
}
`,
  ],
])

function isExistingFile(filePath) {
  if (!existsSync(filePath)) return false
  try {
    return statSync(filePath).isFile()
  } catch {
    return false
  }
}

function tryResolveCandidate(basePath) {
  const candidates = [
    basePath,
    `${basePath}.tsx`,
    `${basePath}.ts`,
    `${basePath}.mjs`,
    `${basePath}.js`,
    `${basePath}.css`,
    resolve(basePath, "index.tsx"),
    resolve(basePath, "index.ts"),
    resolve(basePath, "index.mjs"),
    resolve(basePath, "index.js"),
  ]
  for (const candidate of candidates) {
    if (isExistingFile(candidate)) {
      return candidate
    }
  }
  return null
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "server-only") {
      return { url: virtualUrl("server-only"), shortCircuit: true }
    }
    if (specifier === "next/headers") {
      return { url: virtualUrl("next-headers"), shortCircuit: true }
    }
    if (specifier === "next/cache") {
      return { url: virtualUrl("next-cache"), shortCircuit: true }
    }
    if (specifier === "next/server") {
      return { url: virtualUrl("next-server"), shortCircuit: true }
    }
    if (specifier === "next/og") {
      return { url: virtualUrl("next-og"), shortCircuit: true }
    }
    if (specifier === "next/font/google") {
      return { url: virtualUrl("next-font-google"), shortCircuit: true }
    }
    if (specifier === "next/image") {
      return { url: virtualUrl("next-image"), shortCircuit: true }
    }
    if (specifier === "next/script") {
      return { url: virtualUrl("next-script"), shortCircuit: true }
    }
    if (specifier === "next/dynamic") {
      return { url: virtualUrl("next-dynamic"), shortCircuit: true }
    }
    if (specifier === "next/navigation") {
      return { url: virtualUrl("next-navigation"), shortCircuit: true }
    }
    if (specifier === "next/link") {
      return { url: virtualUrl("next-link"), shortCircuit: true }
    }
    if (specifier === "next-themes") {
      return { url: virtualUrl("next-themes"), shortCircuit: true }
    }

    if (specifier.startsWith("@/")) {
      const subPath = specifier.slice(2)
      const found = tryResolveCandidate(resolve(SRC_ROOT, subPath))
      if (found) {
        return { url: pathToFileURL(found).href, shortCircuit: true }
      }
    }

    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parentDir = dirname(fileURLToPath(context.parentURL))
      const rawTarget = resolve(parentDir, specifier)
      const found =
        tryResolveCandidate(rawTarget) ||
        (specifier.endsWith(".js")
          ? tryResolveCandidate(rawTarget.slice(0, -3))
          : null)
      if (found) {
        return { url: pathToFileURL(found).href, shortCircuit: true }
      }
    }

    return nextResolve(specifier, context)
  },

  load(url, context, nextLoad) {
    if (VIRTUAL_MODULES.has(url)) {
      return {
        format: "module",
        source: VIRTUAL_MODULES.get(url),
        shortCircuit: true,
      }
    }

    if (url.startsWith("file:")) {
      const filePath = fileURLToPath(url)
      const ext = extname(filePath)
      if (ext === ".css") {
        return {
          format: "module",
          source: "export default {};\n",
          shortCircuit: true,
        }
      }
      if (ext === ".ts" || ext === ".tsx") {
        const source = readFileSync(filePath, "utf8")
        const transpiled = nextSwc.transformSync(source, {
          filename: filePath,
          sourceMaps: "inline",
          jsc: {
            parser: {
              syntax: "typescript",
              tsx: ext === ".tsx",
            },
            target: "es2022",
            transform: {
              react: {
                runtime: "automatic",
              },
            },
          },
          module: {
            type: "es6",
          },
        })
        return {
          format: "module",
          source: transpiled.code,
          shortCircuit: true,
        }
      }
    }

    return nextLoad(url, context)
  },
})
