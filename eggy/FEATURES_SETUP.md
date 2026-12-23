# Zero-Cost Documentation Hosting & QA Setup — `@eggysh/docs` (`docs.eggy.sh`)

1. **GitHub CLI Authentication (`$0`):**
   - Run `gh auth login` (or export `GH_TOKEN` / `GITHUB_TOKEN` in CI — never pass tokens via CLI arguments).
2. **Vercel Next.js 16 Hosting (`$0` Hobby Free Tier — `vercel.json` -> `pnpm run build`):**
   - Builds deterministically via `node src/build-docs.mjs --public-only && next build` (emitting `public/{search-manifest,version,health}.json` and serving the strict `shadcn` `b44FiwNyC` 3-pane documentation UI across every stage).
   - Attach single-level TLS subdomains on `eggy.sh`: `docs.eggy.sh` (`main`), `docs-stg.eggy.sh` (`release/v*`), `docs-hot.eggy.sh` (`hotfix/v*`), and `docs-dev.eggy.sh` (`dev`).
3. **Eggy GitHub App (`https://github.com/apps/eggysh`), CodeRabbit (`Free`), & Codecov (`Free`):**
   - Keep `.github/eggy.json`, `.coderabbit.yaml`, `codecov.yml`, and `.github/workflows/{ci,codeql,release}.yml` active.
