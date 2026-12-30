---
trigger: model_decision
description: "Load when modifying package scripts, Vite/TanStack Start config, SSR server.ts, GitHub Actions CI, offline installers, or clinical hardware specifications."
---

# Build Pipeline, Pages Deployment & Clinical Data Integrity

## 1. Vite + TanStack Start SSR & Prerender Rules
- **Static Prerender (`vite.config.ts:L43-L68`):** Prerendering compiles all 14 `pages` routes into `dist/client/<route>/index.html` (`autoSubfolderIndex: true`, `crawlLinks: false`, `failOnError: true`). Notice SSR route list (`vite.config.ts:L52-L67`) uses logical route paths alongside `SITE_ROUTES` (`src/lib/seo.ts:L34-L49`). If you add a new route, add it to BOTH arrays, `public/sitemap.xml`, `scripts/audit-prerender-seo.mjs`, and `scripts/submit-indexnow.mjs:L11`.
- **Asset Inlining (`vite.config.ts:L16`):** `assetsInlineLimit: 16384` (16 KB) automatically base64-inlines `surgynex-lockup.webp` (15,184 bytes) for zero-latency preloader & navbar paint. Keep WebP clinical assets compressed in `src/assets/`.
- **Edge Compression & Catastrophic SSR Errors (`src/server.ts:L21-L64`):** Hosting compresses responses at the edge—**never** add gzip/brotli compression or `content-encoding` headers in `src/server.ts`. Keep `normalizeCatastrophicSsrResponse` (`:L23`) intact because h3 swallows unhandled throws as HTTP 500 JSON (`{"unhandled":true,"message":"HTTPError"}`).

## 2. CI/CD & Cross-Platform Build Commands
- **Workflow (`.github/workflows/deploy-pages.yml:L17-L65`):** Clones `main` (`git clone --depth 1` SHA-256 native), runs Node 22 `npm install --no-audit --no-fund`, `npx tsc --noEmit`, `npm test`, `npm run build`, `npm run seo:audit`, then deploys `dist/client` via `actions/deploy-pages@v4`.
- **Windows PowerShell 5.1:** Workspace shell does NOT support `&&` or `||`. Chain gated commands with `; if ($LASTEXITCODE -eq 0) { ... }`. Never rely on POSIX `rm -rf`, `head`, or `grep`; use PowerShell cmdlets or `node`.
- **Vite Plugin Warning:** Vite 8 logs an informational note about `vite-tsconfig-paths`; leave `vite.config.ts` untouched unless migrating deliberately.

## 3. Clinical Domain & Installer Distribution Guardrails
- **Installer Download Hygiene:** Raw GitHub Release `.exe` binaries (`Surgynex_Live_Setup.exe`, `Surgynex_DROC_Production_Setup.exe`, etc. in `src/lib/surgynex-data.ts`) belong ONLY inside `DownloadModal` (`src/components/surgynex-site.tsx:L592`), `/products/<slug>/` detail pages (`src/components/product-detail-page.tsx:L64`), and the dedicated `/beta/` client testing portal (`src/routes/beta.tsx`)—never place direct `.exe` download links on `/` or `/products/` marketing index cards where they hurt Chrome Safe Browsing / SEO signals.
- **Unchanging Clinical Facts (`src/lib/surgynex-data.ts:L95-L977`):**
  - Core platforms: `#1` `Surgynex Spine Robotics` (CT-free `512x512x320` axial in `0.64 s`, `< 0.5 mm` 6-DOF arm), `Surgynex XVR` (`< 0.8 mm` MTRE, `< 18 ms` inference), `Surgynex Live` (`30 FPS` DSA, ClearView & TrueTissue V7 `+33.5% SNR` across `36` cases, `94.5 FPS` CPU), `Surgynex DROC` (`11` FPD brands, `4` generator series, `4` dry laser film imagers, Symphony v3.0 `0.02%` metal halo, FLFS full-spine stitching).
  - Never fabricate regulatory clearances (FDA/CDSCO) or clinical metrics not backed by `src/lib/surgynex-data.ts`. Preserve Ed25519 100% offline licensing claims accurately.
