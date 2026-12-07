import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import {
  CONTACT_EMAIL,
  DEFAULT_OG_IMAGE,
  INDEXNOW_KEY,
  PARENT_ORG_NAME,
  PARENT_ORG_URL,
  SITE_ROUTES,
  SITE_URL,
  buildPageHead,
  canonicalUrl,
  faqSchema,
  organizationSchema,
  websiteSchema,
} from "./seo";
import { SURGYNEX_FAQS } from "./surgynex-data";

const ROOT = resolve(process.cwd());
const PUBLIC_DIR = resolve(ROOT, "public");

describe("Surgynex SEO architecture", () => {
  it("normalizes canonical URLs cleanly with trailing slashes matching GitHub Pages", () => {
    expect(canonicalUrl("/")).toBe("https://surgynex.com/");
    expect(canonicalUrl("/products/spine-robotics")).toBe(
      "https://surgynex.com/products/spine-robotics/",
    );
    expect(canonicalUrl("/about/")).toBe("https://surgynex.com/about/");
  });

  it("emits complete OpenGraph, Twitter, canonical, and valid JSON-LD graph", () => {
    const head = buildPageHead({
      path: "/about",
      title: "About Surgynex",
      description: "About Surgynex Spine Surgical Navigation by BABELL GROUP.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ],
      jsonLd: [organizationSchema(), websiteSchema(), faqSchema(SURGYNEX_FAQS, "/about")],
    });

    expect(head.links).toContainEqual({
      rel: "canonical",
      href: "https://surgynex.com/about/",
    });
    expect(head.meta).toContainEqual({ property: "og:image", content: DEFAULT_OG_IMAGE });
    expect(head.meta).toContainEqual({ property: "og:site_name", content: "Surgynex" });
    expect(head.meta).toContainEqual({ name: "twitter:card", content: "summary_large_image" });

    expect(head.scripts).toHaveLength(1);
    const parsed = JSON.parse(head.scripts[0]!.children) as {
      "@context": string;
      "@graph": Array<Record<string, unknown>>;
    };
    expect(parsed["@context"]).toBe("https://schema.org");
    expect(parsed["@graph"].length).toBeGreaterThanOrEqual(4);
  });

  it("configures MedicalOrganization entity with contact@surgynex.com and BABELL GROUP", () => {
    const org = organizationSchema();
    expect(org["email"]).toBe("contact@surgynex.com");
    expect(CONTACT_EMAIL).toBe("contact@surgynex.com");
    expect(org["url"]).toBe(SITE_URL);
    expect(org["parentOrganization"]).toMatchObject({
      name: PARENT_ORG_NAME,
      url: PARENT_ORG_URL,
    });
    expect(String(org["disambiguatingDescription"])).toContain("surgynex.com");
  });

  it("ships all required crawl, AI-search, IndexNow, and GitHub Pages files in public/", () => {
    const requiredFiles = [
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
    ];

    for (const file of requiredFiles) {
      expect(existsSync(resolve(PUBLIC_DIR, file)), `missing public/${file}`).toBe(true);
    }

    const cname = readFileSync(resolve(PUBLIC_DIR, "CNAME"), "utf8").trim();
    expect(cname).toBe("surgynex.com");

    const indexNowKey = readFileSync(resolve(PUBLIC_DIR, `${INDEXNOW_KEY}.txt`), "utf8").trim();
    expect(indexNowKey).toBe(INDEXNOW_KEY);

    const robots = readFileSync(resolve(PUBLIC_DIR, "robots.txt"), "utf8");
    expect(robots).toContain("Sitemap: https://surgynex.com/sitemap.xml");
    expect(robots).toContain("User-agent: Googlebot");
    expect(robots).toContain("User-agent: Bingbot");

    const sitemap = readFileSync(resolve(PUBLIC_DIR, "sitemap.xml"), "utf8");
    for (const route of SITE_ROUTES) {
      expect(sitemap).toContain(`<loc>${canonicalUrl(route)}</loc>`);
    }

    const llms = readFileSync(resolve(PUBLIC_DIR, "llms.txt"), "utf8");
    const llmsFull = readFileSync(resolve(PUBLIC_DIR, "llms-full.txt"), "utf8");
    expect(llms).toContain("contact@surgynex.com");
    expect(llmsFull).toContain("contact@surgynex.com");
    expect(llms).not.toContain("omniide.com");
    expect(llmsFull).not.toContain("omniide.com");
  });
});
