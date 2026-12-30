/**
 * Deep SEO Crawler Audit for statically prerendered GitHub Pages output (dist/client/).
 * Simulates Googlebot & Bingbot reading raw HTML with zero JavaScript execution.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const DIST = resolve(process.cwd(), "dist", "client");
const SITE_URL = "https://surgynex.com";
const INDEXNOW_KEY = "7f4e9c2a8b1d6e0f3a5c8d2e9b4f1a6c";

const ROUTES = [
  "/",
  "/products",
  "/products/spine-robotics",
  "/products/xvr",
  "/products/live",
  "/products/droc",
  "/research",
  "/research/omnispine",
  "/research/omnicbct",
  "/research/v7",
  "/compatibility",
  "/beta",
  "/about",
  "/contact",
];

const REQUIRED_STATIC = [
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "llms-full.txt",
  "site.webmanifest",
  "CNAME",
  ".nojekyll",
  "og-surgynex.png",
  "assets/surgynex-hero.jpg",
  `${INDEXNOW_KEY}.txt`,
  "404.html",
];

let failures = 0;
const seenTitles = new Set();
const seenDescs = new Set();

function fail(msg) {
  console.error(`  [FAIL] ${msg}`);
  failures++;
}

function pass(msg) {
  console.log(`  [PASS] ${msg}`);
}

console.log("\n=== 1. Checking GitHub Pages & Discovery Static Assets in dist/client/ ===");
for (const file of REQUIRED_STATIC) {
  const full = resolve(DIST, file);
  if (!existsSync(full)) {
    fail(`Missing static asset in dist/client/: ${file}`);
  } else {
    pass(`Found dist/client/${file}`);
  }
}

console.log(`\n=== 2. Auditing Prerendered Raw HTML for All ${ROUTES.length} Routes (Googlebot / Bingbot) ===`);
for (const route of ROUTES) {
  const htmlPath =
    route === "/"
      ? resolve(DIST, "index.html")
      : resolve(DIST, route.slice(1), "index.html");

  if (!existsSync(htmlPath)) {
    fail(`Missing prerendered HTML for ${route} -> expected ${htmlPath}`);
    continue;
  }

  const html = readFileSync(htmlPath, "utf8");
  const expectedCanonical = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}/`;

  // 1. Title check
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (!titleMatch) {
    fail(`${route}: missing <title>`);
  } else {
    const title = titleMatch[1].trim();
    if (seenTitles.has(title)) fail(`${route}: duplicate <title> "${title}"`);
    seenTitles.add(title);
    if (title.length < 25 || title.length > 78) {
      fail(`${route}: suboptimal title length (${title.length} chars): "${title}"`);
    }
  }

  // 2. Meta description check
  const descMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/i);
  if (!descMatch) {
    fail(`${route}: missing <meta name="description">`);
  } else {
    const desc = descMatch[1].trim();
    if (seenDescs.has(desc)) fail(`${route}: duplicate meta description`);
    seenDescs.add(desc);
  }

  // 3. Canonical check
  const canonRegex = new RegExp(
    `<link[^>]*rel="canonical"[^>]*href="${expectedCanonical.replace(/\//g, "\\/")}"`,
    "i",
  );
  if (!canonRegex.test(html)) {
    fail(`${route}: missing or mismatched canonical (expected ${expectedCanonical})`);
  }

  // 4. OpenGraph & Twitter check
  if (!html.includes('property="og:image"')) fail(`${route}: missing og:image`);
  if (!html.includes('property="og:site_name"')) fail(`${route}: missing og:site_name`);
  if (!html.includes('name="twitter:card"')) fail(`${route}: missing twitter:card`);

  // 5. Exactly one H1
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) {
    fail(`${route}: expected exactly 1 <h1>, found ${h1Count}`);
  }

  // 6. Valid JSON-LD check
  const ldMatches = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  let graphTypes = [];
  if (ldMatches.length === 0) {
    fail(`${route}: missing JSON-LD <script type="application/ld+json">`);
  } else {
    for (const m of ldMatches) {
      try {
        const parsed = JSON.parse(m[1]);
        if (parsed["@context"] !== "https://schema.org" || !Array.isArray(parsed["@graph"])) {
          fail(`${route}: JSON-LD missing @context or @graph`);
        } else {
          graphTypes.push(
            ...parsed["@graph"].map((n) => (Array.isArray(n["@type"]) ? n["@type"].join("+") : n["@type"])),
          );
          const org = parsed["@graph"].find((n) => String(n["@id"] || "").includes("#organization"));
          if (org && org.email !== "contact@surgynex.com") {
            fail(`${route}: Organization email mismatch (${org.email})`);
          }
        }
      } catch (err) {
        fail(`${route}: invalid JSON-LD JSON (${err.message})`);
      }
    }
  }

  // 7. No legacy email leak
  if (html.toLowerCase().includes("contact@omniide.com")) {
    fail(`${route}: legacy email contact@omniide.com still present in HTML`);
  }

  // 8. Ensure ZERO UA-cloaking script exists in static HTML and preloader stays presentation-only
  if (html.includes("navigator.userAgent")) {
    fail(`${route}: User-Agent sniffing detected in static HTML (Google anti-cloaking violation risk)`);
  }
  if (route !== "/" && html.includes('id="sgx-preloader"')) {
    fail(`${route}: preloader should only exist on homepage, not sub-routes`);
  }
  if (route === "/" && html.includes('id="sgx-preloader"') && !html.includes('aria-hidden="true"')) {
    fail(`${route}: preloader missing aria-hidden="true"`);
  }

  // 9. Enforce zero internal links without trailing slashes (prevent 301 redirect crawl chains)
  const internalHrefs = [...html.matchAll(/href="(\/(?:products|research|compatibility|beta|about|contact)(?:\/[^"#?]*)?)(?:\?[^"]*)?"/gi)];
  for (const m of internalHrefs) {
    const rawHref = m[0];
    const pathPart = m[1];
    if (rawHref.includes("?product=")) {
      fail(`${route}: internal link uses crawlable query param instead of hash (${rawHref})`);
    }
    if (!pathPart.endsWith("/")) {
      fail(`${route}: internal link missing trailing slash (${rawHref}) — causes 301 redirect on GitHub Pages`);
    }
  }

  // 10. Check no unrendered error fallback
  if (html.includes("This page didn't load")) {
    fail(`${route}: rendered ErrorComponent fallback!`);
  }

  console.log(
    `  [OK] ${route.padEnd(26)} | title=${titleMatch?.[1]?.length ?? 0}ch | h1=${h1Count} | schemas=[${graphTypes.join(", ")}]`,
  );
}

console.log("\n=== Summary ===");
if (failures > 0) {
  console.error(`Audit FAILED with ${failures} issue(s).`);
  process.exit(1);
} else {
  console.log(`ALL ${ROUTES.length} PRERENDERED ROUTES + STATIC GITHUB PAGES SEO ASSETS PASSED 100%!`);
}
