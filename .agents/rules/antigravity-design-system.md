---
trigger: model_decision
description: "Load when styling UI components, editing src/styles.css tokens, navigation/drawer/footer layout, ambient particles, badges, or responsive copy."
---

# Antigravity Design System & UI Contracts

## 1. Visual Tokens & Typography (`src/styles.css`, `src/routes/__root.tsx`)
- **Typography (`src/routes/__root.tsx:L95`, `src/styles.css:L8-L11`):** `Google Sans Flex` (`opsz` 6..144, `450` optical display weight on `.font-display-hero` `opsz 144` `-0.03em` and `.font-display-section` `opsz 72` `-0.02em` at `src/styles.css:L95-L113`) + `Google Sans Code` monospace for clinical specs and license blocks.
- **Color Palette (`src/styles.css:L45-L68`):** Pure white `#FFFFFF` primary canvas (`--background`), `#F8F9FC` soft surface mats (`--secondary`), `#F0F1F5` pill fills (`--muted`), `#0B0C10` obsidian monoliths (`--obsidian`), `#121317` primary ink (`--foreground`), `#45474D` body copy, `#216E39` clinical green accents (`--clinical-green`), `#3279F9` precision blue ring/glaze.
- **Ambient Particles (`src/components/ambient-particle-field.tsx:L36`):** Restrict HiDPI `<canvas>` particle fields strictly to the hero perimeter (`theme="light"`) and obsidian closing CTA card (`theme="dark"` in `ContactBand`). Automatically halts animation under `prefers-reduced-motion` (`:L49`).

## 2. Shell, Mobile Drawer & Footer Contracts (`src/components/surgynex-site.tsx`)
- **Single-Line Announcement Bar (`src/components/surgynex-site.tsx:L58`):** Strictly `h-9` (`36px`) single-line strip using mobile-shortened label (`Spine Robotics · Offline 6-DOF`, `:L67`) and desktop full label (`:L70`). Never allow wrapping onto 2+ lines at `390px`.
- **Sticky Header & Opaque Mobile Drawer (`:L94`, `:L216`):** Desktop capsule hover dropdown + pill CTAs; mobile hamburger (`lg:hidden`) opens a `fixed inset-0 z-50 bg-white` full-viewport overlay with body scroll lock (`:L96-L103`) so footer text never bleeds or clips underneath.
- **Brand Lockup & Launch Badges:** Keep `SurgynexBrand` / `SurgynexMark` rendering the official `surgynex-lockup.webp` asset (`src/components/surgynex-logo.tsx:L3-L31`). Preserve all 3 compact footer badges (**Product Hunt**, **LaunchBuff**, **ProgrammerNeeds**, `src/components/surgynex-site.tsx:L449-L495`) plus the responsive inline `<svg viewBox="0 0 1200 220">` `SURGYNEX` wordmark (`:L499-L519`).
- **Mobile Contact Email Wrap (`:L312`, `:L408`):** Use `whitespace-nowrap text-[12.5px] sm:text-[14px]` on `contact@surgynex.com` (`never break-all`) so it never splits mid-TLD in the 2-column mobile footer grid.

## 3. Interactive Controls & Overflow Safety
- **#platform Obsidian Studio Switcher (`src/routes/index.tsx:L353-L370`):** Use a `2x2` grid inside `rounded-2xl bg-white/[0.06]` below `sm:` and single-row `sm:inline-flex sm:rounded-full` capsule track at `>= 640px`. Avoid horizontal `overflow-x-auto` rails that display native Windows scrollbars or clip tab 4 on mobile. Keep concise pill labels (`01 · Spine`, `02 · XVR`, `03 · Live 30 FPS`, `04 · DROC`, `:L96-L141`).
- **Editorial Copy Restraint:** Keep hero eyebrow typographic (`BABELL GROUP · BENGALURU`, `:L278`) without chunky bordered pills, keep `6-DOF` wrapped with `whitespace-nowrap` (`:L289`), and avoid em-dash-heavy AI phrasing.
- **Ed25519 Code Blocks (`src/routes/about.tsx:L189`):** Always include `whitespace-pre-wrap break-words` on `<pre>` license blocks inside `min-w-0` columns so `390px` viewports stay at zero horizontal overflow (`body` width `<= 390px`).
