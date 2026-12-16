---
trigger: model_decision
description: "Load when editing the workstation hero image, perspective 3D spine monitor overlay, SpineRevealStage, or the SurgynexIntroCurtain brand preloader."
---

# Workstation Hero Stage & Architectural Brand Preloader

## 1. Perspective-Matched Live 3D Spine Monitor Overlay
Across the site, the operating-room workstation photo (`surgynex-hero.webp`, natural ratio `1376:768`) displays an animated 3D spine reveal inside the physical bezel using `SpineRevealStage` (`compact` mode, `src/components/spine-reveal-stage.tsx:L66-L100`). Never ship an unpopulated black monitor on flagship views.

**Exact Monitor Calibration (requires `aspect-[1376/768]` parent):**
- Anchor coordinates & CSS 3D plane (`src/routes/index.tsx:L200-L215`, `:L247-L263`, `:L618-L633`, `src/components/product-detail-page.tsx:L100-L116`, `src/routes/products.index.tsx:L134-L150`):
  - `left: "52.2%"`, `top: "21.4%"`, `width: "12.0%"`, `height: "18.2%"`
  - `transform: "perspective(800px) rotateY(-14deg) skewY(3.4deg)"`, `transformOrigin: "left bottom"`
- **Aspect-Ratio Crop Pitfall:** Never apply these percentages inside a mismatched container aspect ratio (e.g., `16:10` with `object-cover` shifts horizontal percentages and misaligns the 3D spine over the bezel). When a grid enforces `aspect-[16/10]` (such as `src/routes/products.index.tsx:L125-L128`), wrap the workstation image + overlay inside an inner `absolute inset-y-0 left-1/2 h-full aspect-[1376/768] -translate-x-1/2` stage so percentages remain pixel-locked.
- **Mobile Hero Above-the-Fold Geometry (`src/routes/index.tsx:L186-L312`):** Keep the mobile `< lg` hero stacked (`h-[236px]` top un-zoomed right-anchored `1376/768` hardware stage + compact copy below on daylight `#F5F5F3`) so the live 3D monitor, 6-DOF robotic arm, headline, and BOTH CTA buttons (`Request a demo` and `Explore robotics`) fit inside `390x844` without clipping. Never crop away the C-arm/robotic arm or obscure the monitor with dark gradients.

## 2. Frame-0 Brand Preloader (`SurgynexIntroCurtain`)
Users hit strict failures when preloader timing used `performance.now()` (slow iPhone handshakes caused instant 0ms disappearance) or mounted too late (causing flash of homepage content).

**Hard Preloader Rules:**
- **Zero Flash Guard:** `src/routes/__root.tsx:L112-L119` runs a synchronous inline `<head>` script checking `sessionStorage.getItem('surgynexIntroSeen') === '1'` and applying `html.intro-seen` before paint; `html.intro-seen .sgx-preloader { display: none !important; }` (`src/styles.css:L118`) hides repeat in-session visits cleanly. Keep `suppressHydrationWarning` on `<html lang="en">` (`src/routes/__root.tsx:L112`) to prevent SSR client class hydration warnings.
- **Timing Mechanism:** Keep `SurgynexIntroCurtain` (`src/components/surgynex-intro.tsx:L18-L83`) CSS-driven via `onAnimationEnd={finishIntro}` on `.sgx-preloader__panel--top` (`:L68`) with a `FALLBACK_UNMOUNT_MS = 1650` timer (`:L5`) measured from mount—**never `performance.now()`**.
- **Homepage Only & Crawler Safe:** Mount `<SurgynexIntroCurtain />` solely in `src/routes/index.tsx:L177` with `role="presentation" aria-hidden="true"` (`src/components/surgynex-intro.tsx:L62-L63`) and zero UA sniffing (`scripts/audit-prerender-seo.mjs:L155`). Never block sub-routes.
