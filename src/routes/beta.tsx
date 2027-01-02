import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FlaskConical,
  HardDrive,
  Laptop,
  Lock,
  Mail,
  Radio,
  ShieldCheck,
  Wifi,
  Zap,
} from "lucide-react";

import { ContactBand } from "@/components/surgynex-site";
import {
  ORG_ID,
  SITE_URL,
  buildPageHead,
  canonicalUrl,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo";
import { drocImg, quantumJndV7ProofImg, spineProofImg } from "@/lib/surgynex-data";

const FLAGSHIP_DOWNLOAD_URL =
  "https://github.com/OMNI-IDE-in/surgynex-site/releases/download/v2.0/Surgynex_DROC_Production_Setup.exe";
const FLAGSHIP_FILE_SIZE = "148.2 MB";
const FLAGSHIP_FILE_BYTES = "155,362,151 bytes";
const FLAGSHIP_RELEASE_TAG = "v2.0";
const FLAGSHIP_UPDATED_DATE = "2 Jan 2027";

const BETA_DOWNLOAD_URL =
  "https://github.com/OMNI-IDE-in/surgynex-site/releases/download/v1.0.0/Surgynex_DROC_Production_Setup.exe";
const BETA_FILENAME = "Surgynex_DROC_Production_Setup.exe";
const BETA_FILE_SIZE = "148.4 MB";
const BETA_FILE_BYTES = "155,593,731 bytes";
const BETA_RELEASE_TAG = "v1.0.0";
const BETA_UPDATED_DATE = "30 Dec 2026";
const BETA_FEEDBACK_MAILTO =
  "mailto:contact@surgynex.com?subject=" +
  encodeURIComponent("Surgynex DROC Beta Feedback — InnoCare Yushan V17C / V14C") +
  "&body=" +
  encodeURIComponent(
    "Hi Surgynex Engineering Team,\n\nDetector Model (V17C / V14C):\nWindows Version:\nWireless Direct AP + AED Test Notes:\n\n",
  );
const BETA_MOBILE_EMAIL_HREF =
  "mailto:?subject=" +
  encodeURIComponent("Surgynex DROC Beta Installer (Windows 10/11 64-bit)") +
  "&body=" +
  encodeURIComponent(
    `Open this email on your Windows 10/11 workstation to download Surgynex DROC Beta (${BETA_FILE_SIZE}) with zero-touch native InnoCare Yushan V17C & V14C support over Wireless Direct AP + AED:\n\n${BETA_DOWNLOAD_URL}\n\nBeta Portal: https://surgynex.com/beta/\n— SURGYNEX`,
  );

const BETA_TITLE = "Surgynex DROC Beta | InnoCare Yushan V17C & V14C Support";
const BETA_DESC =
  "Download the Surgynex DROC beta Windows installer with full, zero-touch native compatibility for InnoCare Yushan V17C and V14C over Wireless Direct AP + AED.";

const drocPublicImg = `${SITE_URL}/assets/omni-cero-droc.png`;

export const Route = createFileRoute("/beta")({
  head: () =>
    buildPageHead({
      path: "/beta",
      title: BETA_TITLE,
      description: BETA_DESC,
      keywords: [
        "Surgynex DROC beta",
        "InnoCare Yushan V17C",
        "InnoCare Yushan V14C",
        "Yushan V17C Wireless Direct AP AED",
        "Surgynex_DROC_Production_Setup.exe",
        "zero-touch FPD acquisition Windows",
      ],
      imageAlt:
        "Surgynex DROC Beta with zero-touch InnoCare Yushan V17C and V14C Wireless Direct AP + AED support",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Beta", path: "/beta" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema({
          path: "/beta",
          title: BETA_TITLE,
          description: BETA_DESC,
          image: drocPublicImg,
        }),
        {
          "@type": "SoftwareApplication",
          "@id": `${canonicalUrl("/beta")}#software`,
          name: "Surgynex DROC Beta (InnoCare Yushan V17C & V14C)",
          softwareVersion: BETA_RELEASE_TAG,
          applicationCategory: "MedicalApplication",
          applicationSubCategory: "Digital Radiography Acquisition",
          operatingSystem: "Windows 10, Windows 11 (64-bit Offline Workstation)",
          url: canonicalUrl("/beta"),
          downloadUrl: BETA_DOWNLOAD_URL,
          fileSize: BETA_FILE_SIZE,
          dateModified: "2026-12-30",
          image: drocPublicImg,
          description: BETA_DESC,
          publisher: { "@id": ORG_ID },
          featureList: [
            "Zero-touch native InnoCare Yushan V17C flat-panel detector compatibility",
            "Zero-touch native InnoCare Yushan V14C flat-panel detector compatibility",
            "Wireless Direct AP + AED (Automatic Exposure Detection) verified end-to-end",
            "Symphony v3.0 multi-scale contrast enhancement and metal halo elimination",
            "100% offline Windows 10/11 execution with Ed25519 node-locked licensing",
          ],
        },
      ],
    }),
  component: BetaPage,
});

const VERIFIED_STATS = [
  {
    value: "V17C · V14C",
    label: "InnoCare Yushan",
    detail: "Zero-touch native detector support",
  },
  {
    value: "AP + AED",
    label: "Wireless Direct",
    detail: "Cable-free exposure detection sync",
  },
  {
    value: "End-to-End",
    label: "Verified Pipeline",
    detail: "Capture to Symphony™ v3.0 & DICOM",
  },
  {
    value: "100% Offline",
    label: "Air-Gapped Runtime",
    detail: "Zero cloud · Ed25519 node-locked",
  },
] as const;

const BETA_HIGHLIGHTS = [
  {
    num: "01",
    icon: Wifi,
    title: "Zero-Touch Wireless Direct AP",
    desc: "Native pairing directly over the detector's Wireless Direct access point. Launch Surgynex DROC and connect without manual SDK setup or extra configuration files.",
  },
  {
    num: "02",
    icon: Radio,
    title: "Automatic Exposure Detection (AED)",
    desc: "Full AED trigger sync validated for cable-free exposures, keeping mobile carts and DR rooms moving cleanly with zero generator tether required for detection.",
  },
  {
    num: "03",
    icon: ShieldCheck,
    title: "Verified End-to-End",
    desc: "Validated from live detector connection and X-ray trigger through 16-bit image ingestion, Symphony™ v3.0 processing, preview, and hospital DICOM export.",
  },
] as const;

const DETECTOR_CARDS = [
  {
    model: "InnoCare Yushan V17C",
    tag: "Primary Verified",
    mode: "Wireless Direct AP + AED",
    driver: "Zero-touch native integration",
    status: "End-to-end verified in beta",
  },
  {
    model: "InnoCare Yushan V14C",
    tag: "Verified",
    mode: "Wireless Direct AP + AED",
    driver: "Zero-touch native integration",
    status: "End-to-end verified in beta",
  },
] as const;

const QUICK_START_STEPS = [
  {
    step: "01",
    title: "Download & install on Windows",
    desc: `Run ${BETA_FILENAME} (${BETA_FILE_SIZE}) on a Windows 10 or Windows 11 64-bit workstation with 4 GB RAM min (8 GB recommended) and an AVX2 CPU.`,
  },
  {
    step: "02",
    title: "Join the detector Wireless Direct AP",
    desc: "Power on your InnoCare Yushan V17C or V14C panel and connect the workstation to its Wireless Direct AP network. Zero-touch discovery handles the rest.",
  },
  {
    step: "03",
    title: "Test AED capture & send feedback",
    desc: "Verify exposure trigger, 16-bit acquisition, Symphony™ v3.0 processing, and PACS export. Share field notes or logs directly with our Bengaluru team.",
  },
] as const;

const RELEASE_SPECS: Array<{ label: string; value: string; mono?: boolean }> = [
  { label: "Installer Package", value: BETA_FILENAME, mono: true },
  { label: "Release Channel", value: `Beta Testing · ${BETA_RELEASE_TAG} (${BETA_UPDATED_DATE})` },
  { label: "Download Size", value: `${BETA_FILE_SIZE} (${BETA_FILE_BYTES})`, mono: true },
  { label: "Newly Verified Panels", value: "InnoCare Yushan V17C & V14C" },
  { label: "Connection Mode", value: "Wireless Direct AP + AED (Zero-Touch Native)" },
  { label: "Operating System", value: "Windows 10 / Windows 11 (64-bit)" },
  { label: "Workstation Hardware", value: "4 GB RAM min (8 GB rec) · Intel / AMD AVX2 CPU" },
  { label: "Security & Licensing", value: "100% Offline · Ed25519 Hardware Node-Locked" },
];

function BetaPage() {
  const [copied, setCopied] = useState(false);

  const copyDownloadUrl = async () => {
    try {
      await navigator.clipboard.writeText(FLAGSHIP_DOWNLOAD_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Daylight Editorial Beta Hero */}
      <section className="border-b border-[#212226]/[0.06] bg-white">
        <div className="mx-auto max-w-[1320px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24 lg:px-10 lg:pt-20 lg:pb-28">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F0F1F5] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121317]">
                <span className="size-1.5 rounded-full bg-[#216E39]" aria-hidden="true" />
                Flagship Beta · {FLAGSHIP_UPDATED_DATE}
              </div>

              <h1 className="mt-5 font-display-hero text-[40px] leading-[1.03] text-[#121317] sm:text-[54px] lg:text-[62px]">
                Surgynex DROC Beta
              </h1>

              <p className="mt-4 font-display-section text-[21px] leading-[1.2] text-[#45474D] sm:text-[26px]">
                Zero-touch native support for InnoCare Yushan V17C &amp; V14C.
              </p>

              <p className="mt-5 max-w-xl text-[15.5px] leading-[1.65] text-[#45474D] sm:text-[16.5px]">
                Now shipping with our new proprietary lab imaging engine (highest achieved quality,{" "}
                <span className="font-medium text-[#121317]">QUANTUM-JND v7.2 OMEGA-GOLD</span>) and
                full end-to-end{" "}
                <span className="font-medium text-[#121317]">Wireless Direct AP + AED</span>{" "}
                support on Windows.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <a
                    href={FLAGSHIP_DOWNLOAD_URL}
                    download={BETA_FILENAME}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#121317] px-7 text-[15px] font-[450] text-white transition-colors hover:bg-[#2F3034] sm:w-fit"
                  >
                    <Zap className="size-4 shrink-0 text-[#7EE7A0]" aria-hidden="true" />
                    Flagship Version Release v7.2 ({FLAGSHIP_FILE_SIZE})
                  </a>
                  <span className="inline-flex w-fit items-center rounded-full bg-[#216E39]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[#216E39]">
                    New Version · Stable
                  </span>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={BETA_DOWNLOAD_URL}
                    download={BETA_FILENAME}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#212226]/[0.08] bg-[#F0F1F5] px-6 text-[14px] font-[450] text-[#121317] transition-colors hover:bg-[#E6EAF0] sm:w-auto"
                  >
                    <Download className="size-4 shrink-0" aria-hidden="true" />
                    Download for Windows ({BETA_FILE_SIZE} · v6.0)
                  </a>

                  <button
                    type="button"
                    onClick={copyDownloadUrl}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#212226]/[0.08] bg-white px-5 text-[14px] font-[450] text-[#121317] transition-colors hover:bg-[#F8F9FC] sm:w-auto cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="size-4 text-[#216E39]" aria-hidden="true" />
                        Copied installer link
                      </>
                    ) : (
                      <>
                        <Copy className="size-4" aria-hidden="true" />
                        Copy link
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#6B7280]">
                <span className="inline-flex items-center gap-1.5">
                  <Laptop className="size-3.5 text-[#121317]" aria-hidden="true" />
                  Windows 10/11 64-bit
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HardDrive className="size-3.5 text-[#121317]" aria-hidden="true" />
                  {BETA_FILE_SIZE}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FlaskConical className="size-3.5 text-[#216E39]" aria-hidden="true" />
                  Flagship v7.2 · {FLAGSHIP_FILE_SIZE}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="size-3.5 text-[#121317]" aria-hidden="true" />
                  100% Offline Ed25519
                </span>
              </div>

              {/* Mobile-first Windows Workstation Handoff */}
              <div className="mt-6 rounded-[20px] border border-[#212226]/[0.08] bg-[#F8F9FC] p-4 md:hidden">
                <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121317]">
                  <Laptop className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Testing on a mobile device?</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#45474D]">
                  This installer runs on Windows 10/11 64-bit workstations. Email the link to your
                  hospital PC or laptop to download directly.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={BETA_MOBILE_EMAIL_HREF}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#121317] px-4 text-xs font-[450] text-white transition-colors hover:bg-[#2F3034]"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    Email link to my PC
                  </a>
                </div>
              </div>
            </div>

            {/* Hardware Preview Showcase Card */}
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] border border-[#121317]/[0.08] bg-[#0B0C10] shadow-[0_24px_60px_-15px_rgba(11,12,16,0.16)] sm:rounded-[32px]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-5 py-3.5 sm:px-6">
                  <span className="font-mono text-[11px] text-[#9CA3AF]">
                    {BETA_FILENAME}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#216E39]/25 px-2.5 py-0.5 text-[10.5px] font-medium text-[#7EE7A0]">
                    <CheckCircle2 className="size-3" aria-hidden="true" />
                    Verified End-to-End
                  </span>
                </div>
                <img
                  src={drocImg}
                  alt="Surgynex DROC Beta console running InnoCare Yushan V17C and V14C acquisition"
                  className="h-auto w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#121317] px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#9CA3AF]">
                      Active Beta Hardware
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      InnoCare Yushan V17C &amp; V14C
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1 text-[11.5px] font-medium text-white">
                    <Wifi className="size-3.5 text-[#3279F9]" aria-hidden="true" />
                    Wireless Direct AP + AED
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Beta Verification Strip */}
      <section className="bg-white pt-10 sm:pt-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 divide-y divide-[#212226]/[0.06] rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-5 sm:p-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {VERIFIED_STATS.map((item, idx) => (
              <div
                key={item.label}
                className={`py-3 ${
                  idx % 2 === 0 ? "pr-4" : "pl-4"
                } lg:py-0 ${
                  idx === 0
                    ? "lg:pl-0 lg:pr-6"
                    : idx === VERIFIED_STATS.length - 1
                      ? "lg:pl-6 lg:pr-0"
                      : "lg:px-6"
                }`}
              >
                <div className="font-display text-[22px] font-[450] tracking-[-0.02em] text-[#121317] sm:text-[28px]">
                  {item.value}
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.07em] text-[#121317]">
                  {item.label}
                </div>
                <div className="mt-0.5 text-xs text-[#6B7280]">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proprietary Lab Engine Proof Showcase: QUANTUM-JND v7.2 OMEGA-GOLD */}
      <section className="bg-white px-4 pt-12 sm:px-8 sm:pt-16">
        <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[24px] border border-[#212226]/[0.08] bg-[#F8F9FC] sm:rounded-[32px]">
          <div className="flex flex-col gap-4 border-b border-[#212226]/[0.06] px-6 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:py-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#216E39]">
                New Proprietary Lab Engine · {FLAGSHIP_RELEASE_TAG} ({FLAGSHIP_UPDATED_DATE})
              </p>
              <h2 className="mt-2 font-display-section text-[28px] leading-[1.08] text-[#121317] sm:text-[38px]">
                Highest achieved image quality in our lab.
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#45474D]">
                Side-by-side benchmark comparing Previous v6.0 APEX, the new QUANTUM-JND v7.2
                OMEGA-GOLD engine (1.13s processing), and hospital reference imaging across real
                hand PA, chest vasculature, spine trabeculae, and fine-detail phantoms.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={FLAGSHIP_DOWNLOAD_URL}
                download={BETA_FILENAME}
                className="inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-[#121317] px-6 text-[14px] font-[450] text-white transition-colors hover:bg-[#2F3034]"
              >
                <Zap className="size-4 text-[#7EE7A0]" aria-hidden="true" />
                Flagship Version Release v7.2
              </a>
              <span className="inline-flex items-center rounded-full bg-[#216E39]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[#216E39]">
                New Version · Stable
              </span>
            </div>
          </div>
          <div className="bg-[#0B0C10] p-3 sm:p-6">
            <img
              src={quantumJndV7ProofImg}
              alt="QUANTUM-JND v7.2 OMEGA-GOLD vs Previous v6.0 APEX vs Hospital Benchmark radiographic proof"
              className="mx-auto h-auto w-full max-w-5xl rounded-2xl object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Obsidian Spotlight: Zero-Touch InnoCare Yushan Support */}
      <section className="bg-white px-4 pt-12 pb-6 sm:px-8 sm:pt-16">
        <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[24px] bg-[#0B0C10] px-6 py-12 sm:rounded-[36px] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#9CA3AF]">
                What&apos;s New in This Beta · {BETA_RELEASE_TAG}
              </p>
              <h2 className="mt-3 font-display-section text-[30px] leading-[1.08] text-white sm:text-[42px]">
                Full, zero-touch native compatibility with InnoCare Yushan.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#9CA3AF] sm:text-[16px]">
                Plug in nothing extra. Both Yushan panels connect natively over Wireless Direct AP
                with live AED exposure synchronization verified from acquisition through DICOM
                output.
              </p>
            </div>
            <a
              href={BETA_DOWNLOAD_URL}
              download={BETA_FILENAME}
              className="inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-[450] text-[#121317] transition-colors hover:bg-[#F0F1F5]"
            >
              <Download className="size-4" aria-hidden="true" />
              Get beta installer
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {DETECTOR_CARDS.map((card) => (
              <article
                key={card.model}
                className="rounded-[24px] border border-white/[0.1] bg-white/[0.04] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-[22px] font-[450] text-white sm:text-[26px]">
                    {card.model}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#216E39]/25 px-3 py-1 text-[11px] font-medium text-[#7EE7A0]">
                    <CheckCircle2 className="size-3" aria-hidden="true" />
                    {card.tag}
                  </span>
                </div>
                <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-4 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="uppercase tracking-[0.06em] text-[#9CA3AF]">Transport</dt>
                    <dd className="mt-1 font-medium text-white">{card.mode}</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.06em] text-[#9CA3AF]">Integration</dt>
                    <dd className="mt-1 font-medium text-white">{card.driver}</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.06em] text-[#9CA3AF]">Status</dt>
                    <dd className="mt-1 font-medium text-[#7EE7A0]">{card.status}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {BETA_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="rounded-[24px] border border-white/[0.08] bg-white/[0.03] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#9CA3AF]">{item.num}</span>
                    <Icon className="size-4 text-[#3279F9]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-[19px] font-[450] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#9CA3AF]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-Step Quick Start for Testing Teams */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Client Rollout Guide
              </p>
              <h2 className="mt-2 font-display-section text-[30px] leading-[1.08] text-[#121317] sm:text-[40px]">
                Up and testing in three steps.
              </h2>
            </div>
            <Link
              to="/compatibility/"
              className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F0F1F5] px-4 py-2 text-xs font-medium text-[#121317] transition-colors hover:bg-[#E6EAF0]"
            >
              Full compatibility matrix
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {QUICK_START_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-7"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-white font-mono text-xs font-medium text-[#121317] border border-[#212226]/[0.06]">
                  {item.step}
                </span>
                <h3 className="mt-5 font-display text-[21px] font-[450] text-[#121317]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#45474D]">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Release Details & Direct Download Card */}
          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 rounded-[28px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-6 sm:p-9 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display-section text-[26px] text-[#121317] sm:text-[32px]">
                  Release &amp; System Details
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#216E39] border border-[#212226]/[0.06]">
                  <Zap className="size-3" aria-hidden="true" />
                  Beta {BETA_RELEASE_TAG}
                </span>
              </div>

              <div className="mt-5 divide-y divide-[#212226]/[0.08]">
                {RELEASE_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <span className="text-[11.5px] font-medium uppercase tracking-[0.07em] text-[#6B7280]">
                      {spec.label}
                    </span>
                    <span
                      className={`text-sm font-medium text-[#121317] sm:text-right break-words ${
                        spec.mono ? "font-mono text-[12.5px]" : ""
                      }`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Baseline Symphony Proof + Feedback Card */}
            <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] border border-[#212226]/[0.08] bg-[#F8F9FC]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212226]/[0.06] px-5 py-3.5 text-xs">
                  <span className="font-medium text-[#121317]">Symphony™ v3.0 Included</span>
                  <span className="rounded-full bg-[#216E39]/10 px-2.5 py-0.5 font-medium text-[#216E39]">
                    0.02% Halo · +78% CNR
                  </span>
                </div>
                <div className="bg-[#0B0C10] p-3">
                  <img
                    src={spineProofImg}
                    alt="Surgynex Symphony v3.0 metal implant halo suppression proof"
                    className="h-auto w-full rounded-xl object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-5 py-4 text-xs">
                  <span className="text-[#45474D]">Includes FLFS full-spine auto-stitching</span>
                  <Link
                    to="/products/droc/"
                    className="inline-flex shrink-0 items-center gap-1 font-medium text-[#121317] hover:underline"
                  >
                    DROC Overview
                    <ArrowRight className="size-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                  Beta Testing Support
                </p>
                <h3 className="mt-2 font-display text-[22px] font-[450] text-[#121317]">
                  Share Yushan V17C / V14C test results
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#45474D]">
                  Running this build on a hospital panel or mobile cart? Send observations, edge
                  cases, or pairing notes directly to our engineering team.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={BETA_FEEDBACK_MAILTO}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#121317] px-5 text-xs font-[450] text-white transition-colors hover:bg-[#2F3034]"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    Email feedback
                  </a>
                  <Link
                    to="/contact/"
                    hash={`product=${encodeURIComponent("SURGYNEX DROC Beta")}`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-xs font-[450] text-[#121317] border border-[#212226]/[0.08] transition-colors hover:bg-[#F0F1F5]"
                  >
                    Contact form
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
