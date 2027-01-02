import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  HardDrive,
  Laptop,
  Lock,
} from "lucide-react";

import { SpineRevealStage } from "@/components/spine-reveal-stage";
import { ContactBand } from "@/components/surgynex-site";
import {
  type SurgynexProduct,
  flfsStitchProofImg,
  spineCinematicBoneImage,
  spinePedicleScrewsImage,
  spineProofImg,
  spineVisualImage,
  workstationImg,
} from "@/lib/surgynex-data";

export function ProductDetailPage({ product }: { product: SurgynexProduct }) {
  return (
    <>
      {/* Pure Daylight Editorial Product Hero */}
      <section className="border-b border-[#212226]/[0.06] bg-white">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-24">
          <Link
            to="/products/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F1F5] px-4 py-1.5 text-xs font-medium text-[#121317] transition-colors hover:bg-[#E6EAF0]"
          >
            <ArrowLeft className="size-3.5" />
            All products
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-full bg-[#F0F1F5] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#45474D]">
                {product.category}
              </span>
              <h1 className="mt-4 font-display-hero text-[40px] leading-[1.04] text-[#121317] sm:text-[56px]">
                {product.name}
              </h1>
              <p className="mt-4 font-display-section text-[22px] leading-[1.2] text-[#45474D] sm:text-[28px]">
                {product.short}
              </p>
              <p className="mt-5 text-[16px] leading-[1.6] text-[#45474D]">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact/"
                  hash={`product=${encodeURIComponent(product.name)}`}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#121317] px-7 text-[15px] font-[450] text-white transition-colors hover:bg-[#2F3034]"
                >
                  Request a demonstration
                  <ArrowUpRight className="size-4" />
                </Link>

                {product.download && (
                  <div className="inline-flex flex-wrap items-center gap-2">
                    <a
                      href={product.download}
                      download
                      className="inline-flex h-12 items-center gap-2 rounded-full border border-[#212226]/[0.06] bg-[#F0F1F5] px-6 text-[14.5px] font-[450] text-[#121317] transition-colors hover:bg-[#E6EAF0]"
                    >
                      <Download className="size-4" />
                      Download {product.filename}
                    </a>
                    {product.id === "droc" && (
                      <span className="inline-flex items-center rounded-full bg-[#216E39]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[#216E39]">
                        New Version · Stable
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[#6B7280]">
                <span className="flex items-center gap-1.5">
                  <Laptop className="size-3.5 text-[#121317]" /> Windows 10/11 64-bit
                </span>
                {product.fileSize && (
                  <span className="flex items-center gap-1.5">
                    <HardDrive className="size-3.5 text-[#121317]" /> {product.fileSize}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Lock className="size-3.5 text-[#121317]" /> 100% Offline Ed25519
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[24px] border border-[#121317]/[0.08] bg-[#F8F9FC] shadow-[0_24px_60px_-15px_rgba(11,12,16,0.12)] sm:rounded-[28px]">
                {product.id === "robotics" ? (
                  <div className="relative aspect-[1376/768] w-full overflow-hidden bg-[#F8F9FC]">
                    <img
                      src={product.image}
                      alt={product.name}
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
                    </div>
                  </div>
                ) : (
                  <div className="overflow-hidden bg-[#0B0C10]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Soft Hairline Key Metrics Strip */}
      <section className="bg-white pt-10 sm:pt-14">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <div className="grid grid-cols-2 divide-y divide-[#212226]/[0.06] rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 sm:p-8">
            {product.keyMetrics.map((m, idx) => (
              <div
                key={m.label}
                className={`py-3 ${idx === 0 ? "lg:pr-6" : idx === 3 ? "lg:pl-6" : "lg:px-6"}`}
              >
                <div className="font-display text-3xl font-[450] tabular-nums text-[#121317] sm:text-4xl">
                  {m.value}
                </div>
                <div className="mt-1.5 text-xs font-medium uppercase tracking-wider text-[#121317]">
                  {m.label}
                </div>
                <div className="mt-0.5 text-xs text-[#6B7280]">{m.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities & Architecture */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Architecture
              </p>
              <h2 className="mt-3 font-display-section text-[32px] leading-[1.08] text-[#121317] sm:text-[42px]">
                Engineered for the operating room.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#45474D]">{product.subtitle}</p>

              <ul className="mt-8 divide-y divide-[#212226]/[0.06] border-y border-[#212226]/[0.06]">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 py-3.5 text-sm text-[#45474D]">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#216E39]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 lg:col-span-7">
              {product.features.map((feat, idx) => (
                <div
                  key={feat.title}
                  className="rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-7 sm:p-8"
                >
                  <span className="font-mono text-xs text-[#6B7280]">0{idx + 1}</span>
                  <h3 className="mt-2 font-display text-[22px] font-[450] text-[#121317]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#45474D]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Flagship Spine Robotics Additional 3D Visualization Showcase */}
          {product.id === "robotics" && (
            <div className="mt-20 border-t border-[#212226]/[0.06] pt-20">
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div className="overflow-hidden rounded-[24px] bg-[#0B0C10] p-5 sm:rounded-[28px]">
                  <img
                    src={spineVisualImage}
                    alt="3D Translucent Pedicle Screw Trajectory Guidance"
                    className="h-80 w-full object-contain sm:h-96"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-[24px] bg-[#0B0C10] p-5 sm:rounded-[28px]">
                  <img
                    src={workstationImg}
                    alt="Surgynex Multi-Planar Reconstruction Workstation"
                    className="h-80 w-full object-contain sm:h-96"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B7280]">
                <span>
                  Translucent 3D lumbar pedicle screw trajectory planning from 2D C-arm X-rays
                </span>
                <Link
                  to="/research/omnispine/"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F1F5] px-4 py-1.5 font-medium text-[#121317] transition-colors hover:bg-[#E6EAF0]"
                >
                  Inspect SurgynexSpine™ 3D Proofs <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* DROC 1-to-1 Clinical Image Quality Benchmark Proofs */}
          {product.id === "droc" && (
            <div className="mt-20 space-y-10 border-t border-[#212226]/[0.06] pt-20">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                  1-to-1 Clinical Image Quality Benchmark
                </p>
                <h2 className="mt-3 font-display-section text-[32px] text-[#121317] sm:text-[40px]">
                  Symphony™ v3.0 Multi-Scale Processing &amp; FLFS Auto-Stitching
                </h2>
              </div>

              <div className="overflow-hidden rounded-[28px] border border-[#212226]/[0.08] bg-[#F8F9FC]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212226]/[0.06] px-6 py-4 text-xs">
                  <span className="font-medium text-[#121317]">
                    IEC 62220-1 Verification · Spine with High-Contrast Metal Implants
                  </span>
                  <span className="rounded-full bg-[#216E39]/10 px-3 py-1 font-medium text-[#216E39]">
                    35.2% → 0.02% Halo Overshoot · +78% CNR
                  </span>
                </div>
                <div className="flex justify-center bg-[#0B0C10] p-4 sm:p-6">
                  <img
                    src={spineProofImg}
                    alt="Standard Legacy DR vs Surgynex Symphony v3.0 on Spine with Metal Implants"
                    className="w-full max-w-5xl h-auto object-contain rounded-2xl"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-[28px] border border-[#212226]/[0.08] bg-[#F8F9FC]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212226]/[0.06] px-6 py-4 text-xs">
                  <span className="font-medium text-[#121317]">
                    Full-Spine &amp; Long-Leg (FLFS) Panoramic Auto-Stitching Engine
                  </span>
                  <span className="rounded-full bg-[#216E39]/10 px-3 py-1 font-medium text-[#216E39]">
                    Zero Visible Seam · Cobb &amp; Leg-Length Tools
                  </span>
                </div>
                <div className="flex justify-center bg-[#0B0C10] p-4 sm:p-6">
                  <img
                    src={flfsStitchProofImg}
                    alt="Full-Spine FLFS Panoramic Auto-Stitching 3-segment radiographic registration"
                    className="w-full max-w-5xl h-auto object-contain rounded-2xl"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Hairline Technical Specifications */}
          <div className="mt-20 rounded-[28px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-7 sm:p-10">
            <h3 className="font-display-section text-[28px] text-[#121317] sm:text-[34px]">
              Technical Specifications
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-x-12 md:grid-cols-2">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="border-b border-[#212226]/[0.08] py-3.5">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                    {key}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#121317]">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
