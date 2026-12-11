import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Cpu, Network, Printer, Search, Tv, Zap } from "lucide-react";

import { ContactBand } from "@/components/surgynex-site";
import {
  buildPageHead,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo";
import {
  carmCompatibility,
  filmImagers,
  filterDetectors,
  generators,
  pacsAndTracking,
  videoGrabbers,
} from "@/lib/surgynex-data";

export const Route = createFileRoute("/compatibility")({
  head: () =>
    buildPageHead({
      path: "/compatibility",
      title: "Hardware Compatibility | 11 Detectors, C-Arms & Generators | Surgynex",
      description:
        "Universal clinical hardware compatibility matrix for Surgynex: 11 flat-panel detector brands (iRay, CareRay, Varex, Vieworks, Thales), Siemens/GE/Philips/Ziehm C-arms, generators & DICOM imagers.",
      keywords: [
        "Surgynex hardware compatibility",
        "iRay CareRay Varex Vieworks detector software",
        "Siemens GE Philips Ziehm C-arm navigation",
        "DICOM dry laser printer compatibility",
        "multi-brand FPD SDK integration",
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Compatibility", path: "/compatibility" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema({
          path: "/compatibility",
          title: "Hardware Compatibility | 11 Detectors, C-Arms & Generators | Surgynex",
          description:
            "Universal clinical hardware compatibility matrix for Surgynex across 11 flat-panel detector manufacturers, 4 surgical C-arm leaders, 4 high-frequency X-ray generators, and 4 DICOM dry laser film imagers.",
        }),
      ],
    }),
  component: CompatibilityPage,
});

function CompatibilityPage() {
  const [query, setQuery] = useState("");
  const filtered = filterDetectors(query);

  return (
    <>
      <section className="border-b border-[#212226]/[0.06] bg-white">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-24">
          <span className="inline-flex rounded-full bg-[#F0F1F5] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#45474D]">
            Universal Clinical Hardware Ecosystem
          </span>
          <h1 className="mt-5 max-w-3xl font-display-hero text-[40px] leading-[1.04] text-[#121317] sm:text-[58px]">
            Built to connect across every modality.
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#45474D] sm:text-[17.5px]">
            Surgynex operates on standard Windows 10/11 hospital workstations with native SDK, DLL,
            and protocol integration across 11 flat-panel detector brands, surgical C-arms,
            high-frequency X-ray generators, and DICOM dry laser film imagers.
          </p>
        </div>
      </section>

      {/* 1. Flat-Panel Detectors */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Flat-Panel Detector (FPD) Compatibility
              </p>
              <h2 className="mt-2 font-display-section text-[30px] text-[#121317] sm:text-[38px]">
                11 Global Detector Manufacturers
              </h2>
            </div>

            <label className="flex w-full items-center gap-2.5 rounded-full border border-[#212226]/[0.12] bg-[#F8F9FC] px-4 py-2.5 sm:w-80">
              <Search className="size-4 text-[#6B7280]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Varex, iRay, PaxScan, XISL..."
                className="w-full bg-transparent text-xs text-[#121317] placeholder:text-[#6B7280] focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <article
                key={d.name}
                className="rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-6"
              >
                <div className="flex items-start justify-between gap-2 border-b border-[#212226]/[0.06] pb-3.5">
                  <div>
                    <h3 className="text-base font-medium text-[#121317]">{d.name}</h3>
                    <span className="text-xs text-[#6B7280]">{d.category}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#216E39]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#216E39]">
                    <Check className="size-3" /> Compatible
                  </span>
                </div>

                <div className="mt-3.5 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-medium text-[#121317] border border-[#212226]/[0.06]">
                  <Cpu className="size-3.5 shrink-0 text-[#45474D]" />
                  <span>{d.integration}</span>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-[#45474D]">
                  {d.models.map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <Check className="size-3.5 text-[#216E39]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Surgical C-Arms */}
      <section className="border-t border-[#212226]/[0.06] bg-white">
        <div className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
            Surgical Fluoroscopy C-Arms
          </p>
          <h2 className="mt-2 font-display-section text-[30px] text-[#121317] sm:text-[38px]">
            Spine Robotics, Surgynex XVR &amp; Live Compatibility
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {carmCompatibility.map((c) => (
              <div
                key={c.name}
                className="rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-6"
              >
                <h3 className="border-b border-[#212226]/[0.06] pb-3 text-lg font-medium text-[#121317]">
                  {c.name}
                </h3>
                <ul className="mt-4 space-y-1.5 text-xs text-[#45474D]">
                  {c.models.map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <Check className="size-3.5 text-[#216E39]" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-[#212226]/[0.06] pt-3 text-xs text-[#6B7280]">
                  Interface: {c.interface}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Generators & DICOM Film Imagers */}
      <section className="border-t border-[#212226]/[0.06] bg-white">
        <div className="mx-auto max-w-[1240px] space-y-16 px-6 py-20 lg:px-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
              Integrated Exposure Console
            </p>
            <h2 className="mt-2 font-display-section text-[30px] text-[#121317] sm:text-[38px]">
              High-Frequency X-Ray Generators
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {generators.map((g) => (
                <div
                  key={g.name}
                  className="rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-6"
                >
                  <div className="flex items-center justify-between border-b border-[#212226]/[0.06] pb-3">
                    <h3 className="text-base font-medium text-[#121317]">{g.name}</h3>
                    <Zap className="size-4 text-[#45474D]" />
                  </div>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#45474D]">
                    {g.series.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <Check className="size-3.5 text-[#216E39]" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-t border-[#212226]/[0.06] pt-3 text-xs text-[#6B7280]">
                    {g.interface} — {g.notes}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
              DICOM Print Management SCU
            </p>
            <h2 className="mt-2 font-display-section text-[30px] text-[#121317] sm:text-[38px]">
              DICOM Dry Laser Film Imagers &amp; Capture Hardware
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {filmImagers.map((p) => (
                <div
                  key={p.name}
                  className="rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-6"
                >
                  <div className="flex items-center justify-between border-b border-[#212226]/[0.06] pb-3">
                    <h3 className="text-base font-medium text-[#121317]">{p.name}</h3>
                    <Printer className="size-4 text-[#45474D]" />
                  </div>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#45474D]">
                    {p.models.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <Check className="size-3.5 text-[#216E39]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {videoGrabbers.map((v) => (
                <div
                  key={v.chipset}
                  className="rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-6"
                >
                  <div className="flex items-center justify-between border-b border-[#212226]/[0.06] pb-3">
                    <h3 className="text-base font-medium text-[#121317]">{v.chipset}</h3>
                    <Tv className="size-4 text-[#45474D]" />
                  </div>
                  <p className="mt-3 text-xs text-[#45474D]">{v.useCase}</p>
                  <p className="mt-2 text-xs font-medium text-[#121317]">
                    {v.driver} · {v.interface}
                  </p>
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
