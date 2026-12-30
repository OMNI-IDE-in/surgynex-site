---
description: Core repository guidelines, verified file map, PowerShell/CI commands, and hard production invariants for Surgynex Precision Robotics.
---

# Surgynex Precision Robotics (`surgynex.com`)

**Surgynex** (`https://surgynex.com/`) is the flagship spine surgical navigation, CT-free 2D-to-3D CBCT, and 6-DOF robotic arm guidance platform engineered in Bengaluru, India under parent company **BABELL GROUP** (`https://babellgroup.com`). Official support/sales email: `contact@surgynex.com` (never use legacy `omniide.com` addresses). All clinical software runs 100% offline on Windows 10/11 64-bit workstations with Ed25519 hardware-bound licensing.

## Stack & Verified File Map

| Layer | File Path & Anchor | Responsibility |
| :--- | :--- | :--- |
| Router & Canonical Mode | `src/router.tsx:L5` | TanStack Router (`trailingSlash: "always"` at `:L12`) |
| Root Shell & Fonts | `src/routes/__root.tsx:L76` | Google Sans Flex/Code head links, inline `intro-seen` guard `:L115` |
| SSR Entry | `src/server.ts:L23` | Nitro/h3 SSR handler; edge-compression invariant `:L47` |
| Design Tokens & Intro CSS | `src/styles.css:L7` | Antigravity `#FFFFFF`/`#0B0C10`/`#121317` tokens, `.sgx-preloader` `:L118` |
| Brand Shell & Nav | `src/components/surgynex-site.tsx:L37` | `AnnouncementBar` `:L58`, `SiteHeader` `:L94`, `SiteFooter` `:L300`, `ContactBand` `:L547` |
| Brand Logo | `src/components/surgynex-logo.tsx:L3` | Preserved official lockup (`src/assets/surgynex-lockup.webp`) |
| Brand Preloader | `src/components/surgynex-intro.tsx:L18` | Frame-0 CSS `onAnimationEnd` curtain (`1.45s` reveal, `aria-hidden`) |
| Hero 3D Reveal Stage | `src/components/spine-reveal-stage.tsx:L9` | Interactive & compact perspective-matched 3D spine slider |
| Hero Particle Field | `src/components/ambient-particle-field.tsx:L36` | HiDPI reduced-motion-safe `<canvas>` backdrop (`light`/`dark`) |
| Homepage | `src/routes/index.tsx:L93` | `STUDIO_TABS` `:L93`, Workstation Hero `:L183`, Band 4 cards `:L610` |
| Clinical Catalog & Data | `src/lib/surgynex-data.ts:L73` | 4 products, 11 FPDs, C-arms, research cohorts, `SURGYNEX_FAQS` `:L952` |
| Beta Testing Portal | `src/routes/beta.tsx:L1` | `/beta/` Surgynex DROC Beta download (InnoCare Yushan V17C/V14C AP+AED) |
| SEO & JSON-LD Engine | `src/lib/seo.ts:L3` | `canonicalUrl` `:L71`, `organizationSchema` `:L85`, `buildPageHead` `:L321` |
| Build & SEO Pipelines | `vite.config.ts:L43` | 14-route prerender (`autoSubfolderIndex: true`), `assetsInlineLimit` `:L16` |
| Deploy & SEO Scripts | `scripts/audit-prerender-seo.mjs:L1` | Crawler HTML/canonical/link audit; `scripts/submit-indexnow.mjs:L1` |
| GitHub Pages Workflow | `.github/workflows/deploy-pages.yml:L1` | Node 22 CI: `tsc`, `npm test`, `npm run build`, `seo:audit`, Pages deploy |

## Verified Commands (Windows PowerShell 5.1)

> Shell uses `;` (never `&&` or `||`). Use `; if ($LASTEXITCODE -eq 0) { ... }` to chain checked commands.

- **Local Dev (`:8080`)**: `npm run dev`
- **Typecheck**: `npx tsc --noEmit`
- **Unit & SEO Tests**: `npm test` (`vitest run` on `src/lib/seo.test.ts` and `src/test/app-routing.test.tsx`)
- **Production Build + 14-Route Prerender**: `npm run build` (`vite build && node scripts/postbuild-ghpages.mjs`)
- **Deep Prerender SEO Audit**: `npm run seo:audit`
- **Full Pre-Push Gate**: `npx tsc --noEmit; if ($LASTEXITCODE -eq 0) { npm test }; if ($LASTEXITCODE -eq 0) { npm run build }; if ($LASTEXITCODE -eq 0) { npm run seo:audit }`
- **IndexNow Ping (after live deploy)**: `npm run seo:indexnow`

## Hard Invariants (Do Not Break)

1. **GitHub Pages Trailing-Slash Symmetry**: Keep `trailingSlash: "always"` in `src/router.tsx:L12`. Every internal `<Link to="...">` and `sitemap.xml` URL MUST end with `/`. Contact prefill links use `#product=...` hash (`hash`), NEVER `?product=` query strings.
2. **SEO & Schema Parity**: Exactly one `<h1>` per route. Never add `@type: "Product"` to `SoftwareApplication` nodes (`src/lib/seo.ts:L220`). Keep `navigator.userAgent` cloaking out of static HTML (`scripts/audit-prerender-seo.mjs:L156`).
3. **Hero Monitor & Brand Continuity**: Keep the un-zoomed `aspect-[1376/768]` workstation + perspective-matched `SpineRevealStage compact` monitor overlay aligned on desktop and mobile (`src/routes/index.tsx:L200`, `src/components/product-detail-page.tsx:L93`). Preserve `src/assets/surgynex-lockup.webp` and the 3 footer launch badges unless explicitly instructed.
4. **Remote Push Discipline**: Never run `git push` without explicit user instruction.

## Living Context Maintenance Rule (Mandatory)

- Always consult this `AGENTS.md` and `.agents/rules/*.md` **before** scanning the repository broadly.
- Whenever a task alters architecture, adds/moves/renames core files, updates build/test commands, or resolves a non-obvious production bug/invariant, **update `AGENTS.md` or the matching `.agents/rules/*.md` playbook before finishing**—keeping `AGENTS.md` concise and pushing deep procedures into `.agents/rules/*.md`.

## On-Demand Playbooks (`.agents/rules/`)

Load the relevant playbook before touching deep subsystem files:

- `.agents/rules/seo-canonical-ghpages.md` — Prerendering, canonicals, JSON-LD, Search Console & IndexNow rules
- `.agents/rules/hero-stage-and-preloader.md` — Workstation 3D monitor alignment & 1.45s iPhone-safe preloader
- `.agents/rules/antigravity-design-system.md` — Antigravity tokens, typography, mobile header/drawer & layout contracts
- `.agents/rules/build-deploy-clinical-data.md` — Build/CI deploy, Vite inline limits, edge SSR & clinical copy bounds
