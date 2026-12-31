import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Crosshair,
  Download,
  Eye,
  Layers,
  Lock,
  Minus,
  Monitor,
  Plus,
  Scan,
  ShieldCheck,
} from "lucide-react";

import { AmbientParticleField } from "@/components/ambient-particle-field";
import { SpineRevealStage } from "@/components/spine-reveal-stage";
import { SurgynexIntroCurtain } from "@/components/surgynex-intro";
import { ContactBand, useSurgynexModals } from "@/components/surgynex-site";
import {
  DEFAULT_OG_IMAGE,
  HERO_IMAGE_URL,
  SITE_URL,
  buildPageHead,
  organizationSchema,
  productSchema,
  videoSchema,
  webPageSchema,
  websiteSchema,
} from "@/lib/seo";
import {
  SURGYNEX_CBCT_RENDERS,
  SURGYNEX_FAQS,
  SURGYNEX_V7_CASES,
  drocImg,
  liveImg,
  lumbar512Img,
  spineCinematicBoneImage,
  spinePedicleScrewsImage,
  surgicalRoomImage,
  surgynexProducts,
  xvrImg,
} from "@/lib/surgynex-data";
import surgynexLabDashboardImg from "@/assets/surgynex-lab-dashboard.webp";
import surgynexLabReportImg from "@/assets/surgynex-lab-report.webp";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      path: "/",
      title: "Surgynex | Spine Surgical Navigation & 6-DOF Robotic Arm Guidance",
      description:
        "Surgynex by BABELL GROUP unites CT-free 2D-to-3D spine reconstruction, stereotactic 3D navigation, and 6-DOF robotic arm guidance in one 100% offline operating room platform.",
      keywords: [
        "Surgynex",
        "spine surgical navigation",
        "robotic spine surgery platform",
        "6-DOF robotic arm guidance",
        "pedicle screw navigation",
        "CT-free 2D to 3D spine CBCT",
        "Surgynex Spine Robotics",
        "BABELL GROUP Bengaluru",
      ],
      image: DEFAULT_OG_IMAGE,
      imageAlt:
        "Surgynex Spine Surgical Navigation workstation with live 3D spine display and 6-DOF robotic arm",
      jsonLd: [
        organizationSchema(),
        websiteSchema(),
        webPageSchema({
          path: "/",
          title: "Surgynex | Spine Surgical Navigation & 6-DOF Robotic Arm Guidance",
          description:
            "Surgynex by BABELL GROUP unites CT-free 2D-to-3D spine reconstruction, stereotactic 3D navigation, and 6-DOF robotic arm guidance in one 100% offline operating room platform.",
          image: HERO_IMAGE_URL,
        }),
        productSchema(surgynexProducts[0]!, "/products/spine-robotics", HERO_IMAGE_URL),
        videoSchema({
          id: "clinical-fluoroscopy-video",
          name: "Surgynex Live — Real-Time 30 FPS C-Arm Fluoroscopy & DSA",
          description:
            "Live intraoperative 30 FPS C-arm fluoroscopy and real-time digital subtraction angiography powered by Surgynex.",
          contentUrl: `${SITE_URL}/assets/clinical.mp4`,
          thumbnailUrl: `${SITE_URL}/assets/livecarmstreamer.png`,
        }),
      ],
    }),
  component: Index,
});

const STUDIO_TABS = [
  {
    id: "spine",
    pill: "01 · Spine",
    eyebrow: "SURGYNEX SPINE ROBOTICS · FLAGSHIP #1",
    title: "CT-free 2D-to-3D axial reconstruction & 6-DOF trajectory lock.",
    summary:
      "Converts rotating 2D mobile C-arm X-rays into 512×512×320 axial CT slices on local GPU in 0.64 s, locking pedicle screw trajectories to < 0.5 mm precision without preoperative CT.",
    stats: [
      { value: "< 0.5 mm", label: "6-DOF Robotic Accuracy" },
      { value: "0.64 s", label: "512³ Axial GPU Rebuild" },
      { value: "Zero CT", label: "Pre-Op Scan Eliminated" },
    ],
    ctaTo: "/products/spine-robotics/" as const,
    ctaLabel: "Explore Spine Robotics",
  },
  {
    id: "xvr",
    pill: "02 · XVR",
    eyebrow: "SURGYNEX XVR · NEURAL POSE ENGINE",
    title: "Tracker-free 2D/3D X-ray volume registration in under 18 ms.",
    summary:
      "Aligns live intraoperative C-arm fluoroscopy directly to 3D anatomy using neural pose estimation, delivering < 0.8 mm MTRE with or without invasive optical markers.",
    stats: [
      { value: "< 0.8 mm", label: "Target Registration Error" },
      { value: "< 18 ms", label: "Neural GPU Inference" },
      { value: "60 Hz", label: "Optical Hybrid Support" },
    ],
    ctaTo: "/products/xvr/" as const,
    ctaLabel: "Explore Surgynex XVR",
  },
  {
    id: "live",
    pill: "03 · Live 30 FPS",
    eyebrow: "SURGYNEX LIVE · C-ARM FLUOROSCOPY",
    title: "Real-time 30 FPS C-arm video, DSA & sterile tablet view.",
    summary:
      "Upgrades any existing Siemens, GE, Philips, or Ziehm C-arm with motion-corrected Digital Subtraction Angiography, vascular roadmapping, and ClearView V7 denoising.",
    stats: [
      { value: "30 FPS", label: "Uncompressed Live Video" },
      { value: "+33.5%", label: "ClearView V7 SNR Gain" },
      { value: "LAN QR", label: "Sterile Tablet Console" },
    ],
    ctaTo: "/products/live/" as const,
    ctaLabel: "Explore Surgynex Live",
  },
  {
    id: "droc",
    pill: "04 · DROC",
    eyebrow: "SURGYNEX DROC · DIGITAL RADIOGRAPHY",
    title: "One unified offline console across 11 global detector brands.",
    summary:
      "Connects Varex, iRay, CareRay, Vieworks, Canon, and 6 more FPD ecosystems with Symphony™ v3.0 metal-halo elimination and FLFS full-spine auto-stitching.",
    stats: [
      { value: "11 Brands", label: "Native FPD SDK Support" },
      { value: "0.02%", label: "Metal Halo Overshoot" },
      { value: "FLFS", label: "Full-Spine Auto-Stitching" },
    ],
    ctaTo: "/products/droc/" as const,
    ctaLabel: "Explore Surgynex DROC",
  },
] as const;

const PARABOLIC_MEDALLIONS = [
  { icon: Crosshair, label: "6-DOF Lock", offset: "lg:translate-y-[42px]" },
  { icon: Scan, label: "2D→3D CBCT", offset: "lg:translate-y-[22px]" },
  { icon: Layers, label: "512³ Axial", offset: "lg:translate-y-[8px]" },
  { icon: Eye, label: "30 FPS DSA", offset: "lg:translate-y-[0px]" },
  { icon: Cpu, label: "GPU 0.64s", offset: "lg:-translate-y-[6px]" },
  { icon: Activity, label: "TrueTissue V7", offset: "lg:translate-y-[0px]" },
  { icon: Monitor, label: "11 FPDs", offset: "lg:translate-y-[8px]" },
  { icon: Lock, label: "Ed25519", offset: "lg:translate-y-[22px]" },
  { icon: ShieldCheck, label: "100% Offline", offset: "lg:translate-y-[42px]" },
] as const;

function Index() {
  const { openDownloadModal } = useSurgynexModals();
  const [activeStudioId, setActiveStudioId] = useState<(typeof STUDIO_TABS)[number]["id"]>("spine");
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const activeStudio = STUDIO_TABS.find((t) => t.id === activeStudioId) ?? STUDIO_TABS[0]!;

  return (
    <>
      <SurgynexIntroCurtain />

      {/* =====================================================================
          BAND 1: DAYLIGHT PERIMETER + MONUMENTAL HERO STAGE WITH APPROVED
          WORKSTATION & PERSPECTIVE-MATCHED LIVE 3D SPINE MONITOR (PC & MOBILE)
         ===================================================================== */}
      <section className="relative overflow-hidden bg-white px-3 pt-2.5 pb-8 sm:px-6 sm:pt-4 sm:pb-14 lg:px-8">
        <AmbientParticleField theme="light" />

        <div className="relative z-10 mx-auto flex flex-col max-w-[1320px] overflow-hidden rounded-[22px] border border-[#212226]/[0.08] bg-[#F5F5F3] sm:rounded-[32px] lg:h-[calc(100svh-124px)] lg:min-h-[580px] lg:max-h-[760px] lg:flex-row lg:items-center">
          {/* Mobile / Tablet: Clean daylight right-anchored 16:9 hardware stage showing IR camera + live 3D monitor + 6-DOF arm + C-arm */}
          <div className="pointer-events-none relative h-[236px] w-full shrink-0 overflow-hidden bg-[#F5F5F3] sm:h-[330px] lg:hidden" aria-hidden="true">
            <div className="absolute top-0 right-0 aspect-[1376/768] w-[158%] sm:w-[132%]">
              <img
                src={surgicalRoomImage}
                alt=""
                width={1376}
                height={768}
                decoding="sync"
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute overflow-hidden bg-[#10161B] brightness-[0.94] contrast-[1.04]"
                style={{
                  left: "52.2%",
                  top: "21.4%",
                  width: "12.0%",
                  height: "18.2%",
                  transform: "perspective(800px) rotateY(-14deg) skewY(3.4deg)",
                  transformOrigin: "left bottom",
                  boxShadow: "inset 0 0 12px rgba(10,14,18,0.85)",
                }}
              >
                <SpineRevealStage
                  boneImage={spineCinematicBoneImage}
                  screwsImage={spinePedicleScrewsImage}
                  compact
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(125deg, rgba(255,255,255,0.08) 0%, transparent 42%, rgba(10,14,18,0.35) 100%)",
                  }}
                />
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#F5F5F3] to-transparent" />
          </div>

          {/* Desktop: Full-height uncropped 16:9 hero workstation anchored right + perspective-matched live 3D spine inside monitor bezel */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden justify-end lg:flex"
            aria-hidden="true"
          >
            <div className="relative aspect-[1376/768] h-full">
              <img
                src={surgicalRoomImage}
                alt=""
                width={1376}
                height={768}
                decoding="sync"
                fetchPriority="high"
                className="h-full w-full object-contain object-right"
                style={{
                  WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 20%)",
                  maskImage: "linear-gradient(to right, transparent 0%, black 20%)",
                }}
              />
              <div
                className="absolute overflow-hidden bg-[#10161B] brightness-[0.94] contrast-[1.04]"
                style={{
                  left: "52.2%",
                  top: "21.4%",
                  width: "12.0%",
                  height: "18.2%",
                  transform: "perspective(800px) rotateY(-14deg) skewY(3.4deg)",
                  transformOrigin: "left bottom",
                  boxShadow: "inset 0 0 14px rgba(10,14,18,0.85)",
                }}
              >
                <SpineRevealStage
                  boneImage={spineCinematicBoneImage}
                  screwsImage={spinePedicleScrewsImage}
                  compact
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(125deg, rgba(255,255,255,0.08) 0%, transparent 42%, rgba(10,14,18,0.35) 100%)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Hero Copy Block */}
          <div className="relative z-10 flex w-full items-center px-5 pt-4 pb-6 sm:px-8 sm:pt-6 sm:pb-8 lg:px-14 lg:py-12">
            <div className="max-w-[510px]">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6B7280]">
                BABELL GROUP · BENGALURU
              </p>

              <h1 className="mt-2.5 sm:mt-3 font-display-hero text-[40px] leading-[1.02] text-[#121317] sm:text-[54px] lg:text-[72px]">
                Surgynex
              </h1>

              <p className="mt-2 sm:mt-3 font-display-section text-[20px] leading-[1.15] text-[#121317] sm:text-[26px] lg:text-[32px]">
                Sub-millimeter spine navigation &amp;{" "}
                <span className="text-[#45474D]">
                  <span className="whitespace-nowrap">6-DOF</span> robotic guidance.
                </span>
              </p>

              <p className="mt-2.5 sm:mt-4 max-w-[440px] text-[14px] leading-[1.5] text-[#45474D] sm:text-[16px]">
                Turns standard mobile C-arms into CT-free 3D navigation with 100% offline execution.
              </p>

              <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  to="/contact/"
                  className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-full bg-[#121317] px-5 sm:px-7 text-[14px] sm:text-[15px] font-[450] text-white transition-colors hover:bg-[#2F3034]"
                >
                  Request a demo
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/products/spine-robotics/"
                  className="inline-flex h-11 sm:h-12 items-center gap-2 rounded-full border border-[#212226]/[0.1] bg-white px-5 sm:px-6 text-[14px] sm:text-[15px] font-[450] text-[#121317] transition-colors hover:bg-[#F0F1F5]"
                >
                  Explore robotics
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="hidden lg:flex items-center gap-5 border-t border-[#212226]/[0.08] pt-5 mt-7 text-[12px] text-[#45474D]">
                <span>
                  <strong className="font-medium text-[#121317]">&lt; 0.5 mm</strong> accuracy
                </span>
                <span>
                  <strong className="font-medium text-[#121317]">0.64 s</strong> 3D rebuild
                </span>
                <span>
                  <strong className="font-medium text-[#121317]">Zero cloud</strong> dependency
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 2: MONUMENTAL OBSIDIAN INTERACTIVE CLINICAL STUDIO (#platform)
         ===================================================================== */}
      <section id="platform" className="scroll-mt-20 bg-white px-3 py-8 sm:px-6 sm:py-14 lg:px-8">
        <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[24px] bg-[#0B0C10] p-4 sm:rounded-[36px] sm:p-8 lg:p-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#3279F9]/20 opacity-35 blur-3xl"
          />

          {/* Quiet Studio Header + Pill Switchers */}
          <div className="relative z-10 flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9CA3AF]">
                Interactive Surgical Studio
              </p>
              <h2 className="mt-1.5 font-display-section text-[26px] leading-[1.1] text-white sm:text-[34px]">
                One connected operating room workflow.
              </h2>
            </div>

            <div
              className="grid w-full grid-cols-2 gap-1 rounded-2xl bg-white/[0.06] p-1 sm:inline-flex sm:w-fit sm:gap-0 sm:rounded-full lg:shrink-0"
              role="tablist"
              aria-label="Surgynex clinical modes"
            >
              {STUDIO_TABS.map((tab) => {
                const active = tab.id === activeStudio.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStudioId(tab.id)}
                    className={`whitespace-nowrap rounded-xl px-3 py-2 text-[12.5px] font-[450] transition-colors cursor-pointer sm:rounded-full sm:px-4 sm:py-2 sm:text-[13px] ${
                      active
                        ? "bg-white text-[#121317]"
                        : "text-[#9CA3AF] hover:text-white"
                    }`}
                  >
                    {tab.pill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Interactive Content Stage */}
          <div className="relative z-10 mt-6 grid gap-8 lg:mt-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              {activeStudio.id === "spine" ? (
                <SpineRevealStage
                  boneImage={spineCinematicBoneImage}
                  screwsImage={spinePedicleScrewsImage}
                />
              ) : (
                <div className="overflow-hidden rounded-[20px] border border-white/10 bg-black sm:rounded-[28px]">
                  <img
                    src={
                      activeStudio.id === "xvr"
                        ? xvrImg
                        : activeStudio.id === "live"
                          ? liveImg
                          : drocImg
                    }
                    alt={activeStudio.title}
                    className="aspect-[16/10] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9CA3AF]">
                {activeStudio.eyebrow}
              </p>
              <h3 className="mt-3 font-display-section text-[28px] leading-[1.1] text-white sm:text-[36px]">
                {activeStudio.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.55] text-[#9CA3AF] sm:text-[16px]">
                {activeStudio.summary}
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4 border-y border-white/10 py-5">
                {activeStudio.stats.map((st) => (
                  <div key={st.label}>
                    <div className="font-display text-[18px] font-[450] tabular-nums text-white sm:text-[24px] lg:text-[26px]">
                      {st.value}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-[#9CA3AF]">{st.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={activeStudio.ctaTo}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-[450] text-[#121317] transition-colors hover:bg-[#F0F1F5]"
                >
                  {activeStudio.ctaLabel}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={openDownloadModal}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#B7BFD9]/20 px-5 text-[14px] font-[450] text-white backdrop-blur-md transition-colors hover:bg-[#B7BFD9]/30 cursor-pointer"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Installers
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 3: PARABOLIC 9-ICON MODALITY ARC + MANIFESTO + HAIRLINE KPI STRIP
         ===================================================================== */}
      <section className="bg-white py-20 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          {/* Parabolic Circular Medallions */}
          <div className="grid grid-cols-3 justify-items-center gap-4 pb-12 sm:grid-cols-5 lg:grid-cols-9 lg:pb-20">
            {PARABOLIC_MEDALLIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex flex-col items-center gap-2.5 transition-transform ${item.offset}`}
                >
                  <div className="flex size-14 items-center justify-center rounded-full border border-[#212226]/[0.07] bg-[#F8F9FC] text-[#121317] sm:size-[74px]">
                    <Icon className="size-5 stroke-[1.6] sm:size-6" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-medium text-[#6B7280]">{item.label}</span>
                </div>
              );
            })}
          </div>

          <h2 className="max-w-[840px] font-display-section text-[32px] leading-[1.06] text-[#121317] sm:text-[46px] lg:text-[54px]">
            Engineered around the relationship between C-arm imaging, spine navigation, and 6-DOF
            robotics.
          </h2>
          <p className="mt-5 max-w-[600px] text-[16px] leading-[1.55] text-[#45474D] sm:text-[17.5px]">
            Every step computes locally on Windows 10/11 hospital workstations, eliminating
            preoperative CT radiation, multi-crore O-arm capex, and cloud dependencies inside the
            operating room.
          </p>

          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#212226]/[0.06] pt-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#212226]/[0.06]">
            <div className="py-3 lg:pr-8">
              <div className="font-display text-[36px] font-[450] tabular-nums text-[#121317] sm:text-[44px]">
                &lt; 0.5 mm
              </div>
              <div className="mt-1 text-[13px] text-[#45474D]">6-DOF robotic repeatability</div>
            </div>
            <div className="py-3 lg:px-8">
              <div className="font-display text-[36px] font-[450] tabular-nums text-[#121317] sm:text-[44px]">
                0.64 s
              </div>
              <div className="mt-1 text-[13px] text-[#45474D]">CT-free 512³ axial rebuild</div>
            </div>
            <div className="py-3 lg:px-8">
              <div className="font-display text-[36px] font-[450] tabular-nums text-[#121317] sm:text-[44px]">
                11 Brands
              </div>
              <div className="mt-1 text-[13px] text-[#45474D]">Native flat-panel SDK support</div>
            </div>
            <div className="py-3 lg:pl-8">
              <div className="font-display text-[36px] font-[450] tabular-nums text-[#121317] sm:text-[44px]">
                100%
              </div>
              <div className="mt-1 text-[13px] text-[#45474D]">Offline Ed25519 OR sovereignty</div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 4: SPACIOUS 2-COLUMN ALTERNATING 4-PRODUCT FEATURE EXPLORER
         ===================================================================== */}
      <section className="border-t border-[#212226]/[0.06] bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 pb-14 sm:flex-row sm:items-end sm:pb-20">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                The Surgynex Collection
              </p>
              <h2 className="mt-3 font-display-section text-[32px] leading-[1.08] text-[#121317] sm:text-[42px]">
                Four connected platforms.
              </h2>
            </div>
            <Link
              to="/products/"
              className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-[#212226]/[0.06] bg-[#F0F1F5] px-5 text-[14px] font-[450] text-[#121317] transition-colors hover:bg-[#E6EAF0]"
            >
              View all products
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-20 sm:space-y-32">
            {surgynexProducts.map((product, idx) => {
              const href =
                product.id === "robotics"
                  ? "/products/spine-robotics/"
                  : product.id === "xvr"
                    ? "/products/xvr/"
                    : product.id === "live"
                      ? "/products/live/"
                      : "/products/droc/";
              const isReversed = idx % 2 === 1;
              const isDarkStage = idx % 2 === 1;

              return (
                <article
                  key={product.id}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-2" : ""}`}>
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                      {product.num} · {product.category}
                    </p>
                    <h3 className="mt-3 font-display-section text-[30px] leading-[1.08] text-[#121317] sm:text-[38px] lg:text-[42px]">
                      {product.name}
                    </h3>
                    <p className="mt-4 text-[16px] leading-[1.55] text-[#45474D]">
                      {product.description}
                    </p>

                    <ul className="mt-6 divide-y divide-[#212226]/[0.06] border-y border-[#212226]/[0.06]">
                      {product.highlights.slice(0, 3).map((item, hIdx) => (
                        <li
                          key={item}
                          className="grid grid-cols-[2.25rem_1fr] items-baseline gap-2 py-3.5 text-[14px] text-[#121317]"
                        >
                          <span className="font-mono text-xs text-[#6B7280]">0{hIdx + 1}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Link
                        to={href}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#121317] px-6 text-[14.5px] font-[450] text-white transition-colors hover:bg-[#2F3034]"
                      >
                        Discover {product.name}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                      {product.download ? (
                        <button
                          type="button"
                          onClick={openDownloadModal}
                          className="inline-flex h-11 items-center gap-2 rounded-full border border-[#212226]/[0.06] bg-[#F0F1F5] px-5 text-[14px] font-[450] text-[#121317] transition-colors hover:bg-[#E6EAF0] cursor-pointer"
                        >
                          <Download className="size-4" aria-hidden="true" />
                          Installers
                        </button>
                      ) : null}
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${isReversed ? "lg:order-1" : ""}`}>
                    <Link
                      to={href}
                      className={`group block overflow-hidden rounded-[24px] p-4 sm:rounded-[36px] sm:p-7 ${
                        isDarkStage
                          ? "relative bg-[#0B0C10]"
                          : "border border-[#212226]/[0.06] bg-[#F8F9FC]"
                      }`}
                    >
                      {isDarkStage && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-20 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#3279F9]/20 opacity-35 blur-3xl"
                        />
                      )}
                      {product.id === "robotics" ? (
                        <div className="relative aspect-[1376/768] overflow-hidden rounded-[16px] bg-[#F5F5F3] sm:rounded-[22px]">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                          <div
                            className="absolute overflow-hidden bg-[#10161B] brightness-[0.94] contrast-[1.04]"
                            style={{
                              left: "52.2%",
                              top: "21.4%",
                              width: "12.0%",
                              height: "18.2%",
                              transform: "perspective(800px) rotateY(-14deg) skewY(3.4deg)",
                              transformOrigin: "left bottom",
                              boxShadow: "inset 0 0 12px rgba(10,14,18,0.85)",
                            }}
                          >
                            <SpineRevealStage
                              boneImage={spineCinematicBoneImage}
                              screwsImage={spinePedicleScrewsImage}
                              compact
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-black sm:rounded-[22px]">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 4.5: SURGYNEX LAB (CLOUD CLINICAL LIMS · STARTING AT ₹699/MONTH)
         ===================================================================== */}
      <section className="border-t border-[#212226]/[0.06] bg-[#F8F9FC] py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#121317] border border-[#212226]/[0.08]">
                <span className="size-1.5 rounded-full bg-[#216E39]" aria-hidden="true" />
                Live in Partner Hospitals · Starting at ₹699 / month
              </div>
              <h2 className="mt-4 font-display-section text-[34px] leading-[1.06] text-[#121317] sm:text-[46px]">
                Surgynex Lab.
                <span className="block text-[#45474D]">Diagnostics you can sign your name to.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#45474D] sm:text-[16.5px]">
                A multi-tenant clinical LIMS built for hospital labs and diagnostic centers,
                starting at <span className="font-medium text-[#121317]">₹699/month</span>. Full{" "}
                <span className="font-medium text-[#121317]">Admin, Reception, and Doctor</span>{" "}
                portals with split billing, 196 verified pathology tests, live CBC/LFT/RFT/Lipid
                calculations, PBKDF2 passkey-signed A4 PDF reports with QR validation, and free
                WhatsApp Web dispatch.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href="https://lab.surgynex.com/"
                target="_blank"
                rel="noopener"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#121317] px-7 text-[15px] font-[450] text-white transition-colors hover:bg-[#2F3034]"
              >
                Open Surgynex Lab
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="https://lab.surgynex.com/#onboarding"
                target="_blank"
                rel="noopener"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#212226]/[0.08] bg-white px-6 text-[14.5px] font-[450] text-[#121317] transition-colors hover:bg-[#F0F1F5]"
              >
                Start at ₹699/mo
              </a>
            </div>
          </div>

          {/* Real Product Screenshots */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <a
              href="https://lab.surgynex.com/"
              target="_blank"
              rel="noopener"
              className="group overflow-hidden rounded-[24px] border border-[#212226]/[0.08] bg-white shadow-[0_18px_45px_-20px_rgba(11,12,16,0.14)]"
            >
              <div className="flex items-center justify-between border-b border-[#212226]/[0.06] px-5 py-3 text-xs">
                <span className="font-medium text-[#121317]">
                  Doctor Waiting List &amp; Operations Dashboard
                </span>
                <span className="rounded-full bg-[#216E39]/10 px-2.5 py-0.5 text-[10.5px] font-medium text-[#216E39]">
                  Admin · Doctor · Reception
                </span>
              </div>
              <div className="bg-[#0B0C10]">
                <img
                  src={surgynexLabDashboardImg}
                  alt="Surgynex Lab clinical LIMS waiting list and operations dashboard"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                  loading="lazy"
                />
              </div>
            </a>

            <a
              href="https://lab.surgynex.com/"
              target="_blank"
              rel="noopener"
              className="group overflow-hidden rounded-[24px] border border-[#212226]/[0.08] bg-white shadow-[0_18px_45px_-20px_rgba(11,12,16,0.14)]"
            >
              <div className="flex items-center justify-between border-b border-[#212226]/[0.06] px-5 py-3 text-xs">
                <span className="font-medium text-[#121317]">
                  Passkey-Signed A4 PDF Report &amp; QR Validation
                </span>
                <span className="rounded-full bg-[#F0F1F5] px-2.5 py-0.5 text-[10.5px] font-medium text-[#45474D]">
                  Trend Report V2 · Barcode
                </span>
              </div>
              <div className="bg-[#0B0C10]">
                <img
                  src={surgynexLabReportImg}
                  alt="Surgynex Lab official A4 PDF report preview with QR validation and barcode"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                  loading="lazy"
                />
              </div>
            </a>
          </div>

          {/* Role & Pricing Highlights */}
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {[
              { value: "₹699/mo", label: "Starting Price", sub: "Offline provisioned" },
              { value: "3 Portals", label: "Admin · Doctor · Reception", sub: "Strict RBAC & audit logs" },
              { value: "196 Tests", label: "Verified Catalog", sub: "Auto-calc & critical flags" },
              { value: "2,000 Cap", label: "Rolling Storage", sub: "Zero monthly resets" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#212226]/[0.06] bg-white p-4 sm:p-5"
              >
                <div className="font-display text-2xl font-[450] text-[#121317] sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[#121317]">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#6B7280]">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 5: DUAL-AUDIENCE 50/50 SPLIT
         ===================================================================== */}
      <section className="border-t border-[#212226]/[0.06] bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-14 px-6 text-center md:grid-cols-2 md:gap-12 lg:px-10">
          <div className="flex flex-col items-center">
            <span className="inline-flex rounded-full bg-[#F0F1F5] px-3.5 py-1 text-[12px] font-medium text-[#45474D]">
              For Spine &amp; Neurosurgeons
            </span>
            <h2 className="mt-5 max-w-md font-display-section text-[32px] leading-[1.1] text-[#121317] sm:text-[40px]">
              Precision trajectory lock.{" "}
              <span className="block text-[#45474D]">Built on existing C-arms.</span>
            </h2>
            <Link
              to="/products/spine-robotics/"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-[#121317] px-7 text-[15px] font-[450] text-white transition-colors hover:bg-[#2F3034]"
            >
              Explore Spine Robotics
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col items-center">
            <span className="inline-flex rounded-full bg-[#F0F1F5] px-3.5 py-1 text-[12px] font-medium text-[#45474D]">
              For Hospital Directors &amp; OEMs
            </span>
            <h2 className="mt-5 max-w-md font-display-section text-[32px] leading-[1.1] text-[#121317] sm:text-[40px]">
              Eliminate O-arm capex.{" "}
              <span className="block text-[#45474D]">100% air-gapped sovereignty.</span>
            </h2>
            <Link
              to="/compatibility/"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-full border border-[#212226]/[0.06] bg-[#F0F1F5] px-7 text-[15px] font-[450] text-[#121317] transition-colors hover:bg-[#E6EAF0]"
            >
              Check hardware compatibility
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 6: HAIRLINE-DIVIDED RESEARCH LAB TRIO
         ===================================================================== */}
      <section className="border-t border-[#212226]/[0.06] bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 pb-12 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Surgynex Research Lab · BABELL GROUP
              </p>
              <h2 className="mt-3 font-display-section text-[32px] leading-[1.08] text-[#121317] sm:text-[42px]">
                Foundational imaging physics.
              </h2>
            </div>
            <Link
              to="/research/"
              className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-[#212226]/[0.06] bg-[#F0F1F5] px-5 text-[14px] font-[450] text-[#121317] transition-colors hover:bg-[#E6EAF0]"
            >
              Explore Research Lab
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#212226]/[0.08]">
            <Link to="/research/omnispine/" className="group block md:pr-8">
              <div className="aspect-[16/10] overflow-hidden rounded-[16px] bg-[#0B0C10]">
                <img
                  src={lumbar512Img}
                  alt="SurgynexSpine 512 cubed Lumbar Spine 3D Reconstruction"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                01 · CT-Free Axial Spine
              </p>
              <h3 className="mt-2 font-display text-[24px] font-[450] leading-[1.2] text-[#121317] group-hover:text-[#45474D]">
                SurgynexSpine™ Axial &amp; 3D Engine
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#45474D]">
                Converts rotating 2D mobile C-arm X-rays into 512×512×320 Axial CT slices and 120+
                FPS 3D volumes with zero pre-op CT.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121317]">
                Inspect 3D proofs <ArrowRight className="size-3.5" />
              </span>
            </Link>

            <Link to="/research/omnicbct/" className="group block md:px-8">
              <div className="aspect-[16/10] overflow-hidden rounded-[16px] bg-black">
                <img
                  src={SURGYNEX_CBCT_RENDERS[0]!.image}
                  alt="SurgynexCBCT 3D Cinematic Knee Joint Bone and Cartilage Volume Rendering"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                02 · 9-DOF Mobile C-Arm CBCT
              </p>
              <h3 className="mt-2 font-display text-[24px] font-[450] leading-[1.2] text-[#121317] group-hover:text-[#45474D]">
                SurgynexCBCT™ 3D Spine Engine
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#45474D]">
                Overcomes ±8.5 mm gravity sag and titanium screw starbursts (+2.24 dB canal clarity,
                5.6× SSIM fidelity).
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121317]">
                View 4 renders <ArrowRight className="size-3.5" />
              </span>
            </Link>

            <Link to="/research/v7/" className="group block md:pl-8">
              <div className="aspect-[16/10] overflow-hidden rounded-[16px] bg-black">
                <img
                  src={SURGYNEX_V7_CASES[0]!.mono}
                  alt="ClearView and TrueTissue V7 Real-Time C-Arm Fluoroscopy Enhancement"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                03 · 36-Case Clinical Cohort
              </p>
              <h3 className="mt-2 font-display text-[24px] font-[450] leading-[1.2] text-[#121317] group-hover:text-[#45474D]">
                ClearView &amp; TrueTissue V7
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#45474D]">
                +33.5% SNR improvement, 2× PAL scanline suppression, and 94.5 FPS real-time CPU
                execution.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121317]">
                Compare 4 cases live <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 7: HAIRLINE FAQ ACCORDION (SYNCED 1:1 WITH SURGYNEX_FAQS)
         ===================================================================== */}
      <section className="border-t border-[#212226]/[0.06] bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
              Clinical &amp; Technical FAQ
            </p>
            <h2 className="mt-3 font-display-section text-[32px] leading-[1.08] text-[#121317] sm:text-[40px]">
              Questions answered.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#45474D]">
              Direct answers on offline architecture, C-arm compatibility, and Ed25519 licensing.
            </p>
            <Link
              to="/about/"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-[#212226]/[0.06] bg-[#F0F1F5] px-5 text-[14px] font-[450] text-[#121317] transition-colors hover:bg-[#E6EAF0]"
            >
              Read about Surgynex
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#212226]/[0.08] border-y border-[#212226]/[0.08]">
            {SURGYNEX_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="py-5 sm:py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-[19px] font-[450] leading-snug text-[#121317] sm:text-[21px]">
                      {item.q}
                    </span>
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[#212226]/[0.12] bg-[#F8F9FC] text-[#121317]">
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3.5 pr-10 text-[15px] leading-[1.6] text-[#45474D]">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
