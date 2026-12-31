import type { SurgynexProduct } from "./surgynex-data";

export const SITE_URL = "https://surgynex.com";
export const SITE_NAME = "Surgynex";
export const ORG_NAME = "Surgynex";
export const PARENT_ORG_NAME = "BABELL GROUP";
export const PARENT_ORG_URL = "https://babellgroup.com";
export const CONTACT_EMAIL = "contact@surgynex.com";
export const CONTACT_PHONE = "+91-98453-25913";

export const ORG_ID = `${SITE_URL}/#organization`;
export const PARENT_ORG_ID = `${PARENT_ORG_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-surgynex.png`;
export const ORG_LOGO_URL = `${SITE_URL}/icon-512.png`;
export const HERO_IMAGE_URL = `${SITE_URL}/assets/surgynex-hero.jpg`;

export const INDEXNOW_KEY = "7f4e9c2a8b1d6e0f3a5c8d2e9b4f1a6c";

/**
 * Add verified brand entity profiles here as soon as they are published
 * (LinkedIn, GitHub, Crunchbase, X, YouTube, Google Business Profile)
 * to strengthen Google Knowledge Graph entity disambiguation.
 */
export const ORG_SAME_AS: string[] = [
  PARENT_ORG_URL,
  SITE_URL,
  "https://lab.surgynex.com/",
  "https://www.producthunt.com/products/surgynex",
  "https://launchbuff.com/products/surgynex-ikj6rx",
  "https://programmerneeds.com/tools/surgynex",
];

export const SITE_ROUTES = [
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
] as const;

export type JsonLdNode = Record<string, unknown>;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageHeadConfig {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  ogType?: "website" | "article";
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  jsonLd?: JsonLdNode[];
}

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}/`;
}

export function serializeJsonLd(graph: JsonLdNode[]): string {
  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };
  return JSON.stringify(payload).replace(/<\/script/gi, "<\\/script");
}

export function organizationSchema(): JsonLdNode {
  return {
    "@type": ["MedicalOrganization", "Corporation"],
    "@id": ORG_ID,
    name: ORG_NAME,
    alternateName: [
      "SURGYNEX",
      "Surgynex Precision Robotics",
      "Surgynex Spine Robotics",
      "Surgynex by BABELL GROUP",
    ],
    legalName: "BABELL GROUP — Surgynex Surgical Robotics Division",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: ORG_LOGO_URL,
      contentUrl: ORG_LOGO_URL,
      width: 512,
      height: 512,
      caption: "Surgynex Spine Surgical Navigation & Robotic Guidance",
    },
    image: DEFAULT_OG_IMAGE,
    description:
      "Surgynex (surgynex.com) is a spine surgical navigation, 6-DOF robotic arm guidance, and 100% offline intraoperative medical imaging platform engineered in Bengaluru, India under BABELL GROUP.",
    disambiguatingDescription:
      "Surgynex (spelled with a 'y', surgynex.com) is an Indian medical robotics and spine surgical navigation manufacturer under BABELL GROUP in Bengaluru, specializing in 6-DOF robotic pedicle screw guidance, CT-free 2D-to-3D spine CBCT, XVR registration, 30 FPS fluoroscopy, and multi-brand DROC software—distinct from unrelated tissue allograft or biologics companies.",
    parentOrganization: {
      "@type": "Organization",
      "@id": PARENT_ORG_ID,
      name: PARENT_ORG_NAME,
      url: PARENT_ORG_URL,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "B-Block, Devgere, Kumbalagodu, Kengeri",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560060",
      addressCountry: "IN",
    },
    areaServed: ["IN", "US", "EU", "AE", "SG", "JP", "GB", "AU"],
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "technical support",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: [
      "Spine Surgical Navigation",
      "6-DOF Robotic Arm Surgical Guidance",
      "Pedicle Screw Placement Robotics",
      "Intraoperative 2D-to-3D Spine Cone-Beam CT (CBCT)",
      "Tracker-Free 2D/3D X-Ray Volume Registration (XVR)",
      "Real-Time C-Arm Fluoroscopy & Digital Subtraction Angiography (DSA)",
      "Multi-Brand Flat-Panel Detector Digital Radiography (DROC)",
      "Clinical Laboratory Information Management System (LIMS)",
      "Offline Air-Gapped Medical Software with Ed25519 Licensing",
    ],
    sameAs: ORG_SAME_AS,
    subjectOf: [
      {
        "@type": "NewsArticle",
        url: "https://exceptional.technology/surgynex-offline-spine-surgery-robot-bengaluru/",
        name: "No Pre-Op CT, No Cloud: Inside Surgynex, Bengaluru's Offline Spine-Surgery Robot",
        datePublished: "2026-12-11",
        publisher: {
          "@type": "Organization",
          name: "Exceptional Technology",
          url: "https://exceptional.technology",
        },
      },
    ],
  };
}

export function websiteSchema(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Surgynex — Spine Surgical Navigation & Robotic Arm Guidance",
    alternateName: ["Surgynex", "SURGYNEX", "surgynex.com"],
    description:
      "Official platform of Surgynex by BABELL GROUP: spine surgical navigation with 6-DOF robotic arm guidance, CT-free 2D-to-3D axial spine reconstruction, XVR registration, 30 FPS Live C-arm fluoroscopy, and multi-brand DROC.",
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema(
  config: Pick<PageHeadConfig, "path" | "title" | "description" | "image">,
  pageType: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" = "WebPage",
): JsonLdNode {
  const url = canonicalUrl(config.path);
  return {
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name: config.title,
    description: config.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: config.image ?? DEFAULT_OG_IMAGE,
    },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function productSchema(product: SurgynexProduct, path: string, imageUrl?: string): JsonLdNode {
  const url = canonicalUrl(path);
  const schemaTypes =
    product.id === "robotics" || product.id === "xvr"
      ? ["MedicalDevice", "SoftwareApplication"]
      : "SoftwareApplication";

  return {
    "@type": schemaTypes,
    "@id": `${url}#product`,
    name: product.name,
    alternateName: product.subtitle,
    category: product.category,
    applicationCategory: "MedicalApplication",
    applicationSubCategory: product.category,
    operatingSystem: "Windows 10, Windows 11 (64-bit Offline Workstation)",
    softwareRequirements: "Offline Windows 10/11 Workstation with CUDA/DirectX GPU",
    url,
    image: imageUrl ?? DEFAULT_OG_IMAGE,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: ORG_NAME,
    },
    manufacturer: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    featureList: product.highlights,
    ...(product.fileSize ? { fileSize: product.fileSize } : {}),
    ...(product.download ? { downloadUrl: product.download } : {}),
  };
}

export function surgynexLabSchema(): JsonLdNode {
  return {
    "@type": "SoftwareApplication",
    "@id": "https://lab.surgynex.com/#software",
    name: "Surgynex Lab",
    alternateName: "Surgynex Lab Clinical LIMS",
    applicationCategory: "HealthApplication",
    applicationSubCategory: "Clinical Laboratory Information Management System (LIMS)",
    operatingSystem: "Web, Windows, macOS, Linux, iOS, Android",
    url: "https://lab.surgynex.com/",
    image: "https://lab.surgynex.com/og-surgynex-lab.png",
    description:
      "Multi-tenant clinical LIMS for hospital labs and diagnostic centers by Surgynex (a Babell Group company): patient registration, split billing, 196 verified pathology tests, live auto-calculations, sex- and infant-aware flagging, PBKDF2 passkey-signed A4 PDF reports, and free WhatsApp Web dispatch with a rolling 2,000-patient active cap.",
    brand: {
      "@type": "Brand",
      name: ORG_NAME,
    },
    publisher: { "@id": ORG_ID },
    offers: {
      "@type": "Offer",
      price: "699",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: "https://lab.surgynex.com/#onboarding",
      description:
        "Affordable monthly hospital LIMS starting at ₹699/month with Admin, Reception, and Doctor portals.",
    },
    featureList: [
      "Multi-tenant cloud LIMS with strict per-hospital data isolation",
      "Role-based portals for Admin, Reception, and Doctor",
      "196-item verified pathology test catalog (183 tests, 12 profiles, 1 bill-only)",
      "Patient registration, split Cash/Online/Others billing, and backdated entries (1900 to today)",
      "Live auto-calculations for CBC indices, LFT, RFT, and Lipid Profile",
      "Sex- and infant-aware Low, High, and Critical result flagging verified server-side",
      "PBKDF2-SHA256 hashed doctor passkey authorization with brute-force lockouts",
      "Authentic A4 PDF reports with QR validation, Sample ID barcode, and handwritten signature block",
      "Free WhatsApp Web and email report dispatch",
      "Rolling 2,000-patient active storage cap with zero monthly resets",
    ],
  };
}

export function faqSchema(
  faqs: ReadonlyArray<{ q: string; a: string }>,
  path: string,
): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": `${canonicalUrl(path)}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function techArticleSchema(params: {
  path: string;
  headline: string;
  description: string;
  image?: string;
  keywords: string[];
  about: string[];
  datePublished?: string;
  dateModified?: string;
}): JsonLdNode {
  const url = canonicalUrl(params.path);
  return {
    "@type": "TechArticle",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    url,
    headline: params.headline,
    description: params.description,
    image: params.image ?? DEFAULT_OG_IMAGE,
    inLanguage: "en",
    keywords: params.keywords.join(", "),
    about: params.about,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    datePublished: params.datePublished ?? "2026-01-15",
    dateModified: params.dateModified ?? "2026-12-04",
  };
}

export function videoSchema(params: {
  id: string;
  name: string;
  description: string;
  contentUrl: string;
  thumbnailUrl: string;
  uploadDate?: string;
}): JsonLdNode {
  return {
    "@type": "VideoObject",
    "@id": `${SITE_URL}/#${params.id}`,
    name: params.name,
    description: params.description,
    contentUrl: params.contentUrl,
    embedUrl: SITE_URL,
    thumbnailUrl: [params.thumbnailUrl],
    uploadDate: params.uploadDate ?? "2026-01-15T00:00:00+05:30",
    publisher: { "@id": ORG_ID },
  };
}

export function buildPageHead(config: PageHeadConfig) {
  const url = canonicalUrl(config.path);
  const ogImage = config.image ?? DEFAULT_OG_IMAGE;
  const ogImageAlt =
    config.imageAlt ?? "Surgynex Spine Surgical Navigation & 6-DOF Robotic Arm Guidance Platform";
  const robots = config.noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const graph: JsonLdNode[] = [];
  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    graph.push(breadcrumbSchema(config.breadcrumbs));
  }
  if (config.jsonLd && config.jsonLd.length > 0) {
    graph.push(...config.jsonLd);
  }

  const meta: Array<Record<string, string>> = [
    { title: config.title },
    { name: "description", content: config.description },
    { name: "robots", content: robots },
    { name: "googlebot", content: robots },
    { name: "bingbot", content: robots },
    { name: "author", content: `${ORG_NAME} · ${PARENT_ORG_NAME}` },
    ...(config.keywords && config.keywords.length > 0
      ? [{ name: "keywords", content: config.keywords.join(", ") }]
      : []),
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_US" },
    { property: "og:type", content: config.ogType ?? "website" },
    { property: "og:url", content: url },
    { property: "og:title", content: config.title },
    { property: "og:description", content: config.description },
    { property: "og:image", content: ogImage },
    { property: "og:image:secure_url", content: ogImage },
    { property: "og:image:type", content: ogImage.endsWith(".jpg") ? "image/jpeg" : "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: ogImageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: config.title },
    { name: "twitter:description", content: config.description },
    { name: "twitter:image", content: ogImage },
    { name: "twitter:image:alt", content: ogImageAlt },
  ];

  const links: Array<Record<string, string>> = [
    { rel: "canonical", href: url },
    { rel: "alternate", hrefLang: "en", href: url },
    { rel: "alternate", hrefLang: "x-default", href: url },
  ];

  const scripts =
    graph.length > 0
      ? [
          {
            type: "application/ld+json",
            children: serializeJsonLd(graph),
          },
        ]
      : [];

  return {
    meta,
    links,
    scripts,
  };
}
