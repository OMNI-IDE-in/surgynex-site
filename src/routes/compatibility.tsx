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
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <p className="text-xs font-semibold uppercase text-primary">
            Universal Clinical Hardware Ecosystem
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight text-foreground sm:text-6xl">
            Built to connect across every modality.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Surgynex operates on standard Windows 10/11 hospital workstations with native SDK, DLL,
            and protocol integration across 11 flat-panel detector brands, surgical C-arms,
            high-frequency X-ray generators, and DICOM dry laser film imagers.
          </p>
        </div>
      </section>

      {/* 1. Flat-Panel Detectors */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">
                Flat-Panel Detector (FPD) Compatibility
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium text-foreground">
                11 Global Detector Manufacturers
              </h2>
            </div>

            <label className="flex items-center gap-2 border border-border bg-card px-3.5 py-2.5 w-full sm:w-80">
              <Search className="size-4 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Varex, iRay, PaxScan, XISL..."
                className="w-full bg-transparent text-xs text-foreground focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <article key={d.name} className="border border-border bg-card p-6">
                <div className="flex items-start justify-between gap-2 border-b border-border pb-3">
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{d.name}</h3>
                    <span className="text-xs text-muted-foreground">{d.category}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-secondary px-2 py-0.5 text-[10px] font-semibold text-primary">
                    <Check className="size-3" /> Compatible
                  </span>
                </div>

                <div className="mt-3 bg-secondary/60 p-2.5 text-xs text-primary font-medium flex items-center gap-1.5">
                  <Cpu className="size-3.5 shrink-0" />
                  <span>{d.integration}</span>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                  {d.models.map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <Check className="size-3.5 text-primary" />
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
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <p className="text-xs font-semibold uppercase text-primary">
            Surgical Fluoroscopy C-Arms
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium text-foreground">
            Spine Robotics, Surgynex XVR &amp; Live Compatibility
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {carmCompatibility.map((c) => (
              <div key={c.name} className="border border-border bg-background p-6">
                <h3 className="text-lg font-semibold text-foreground border-b border-border pb-3">
                  {c.name}
                </h3>
                <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                  {c.models.map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <Check className="size-3.5 text-primary" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-3 border-t border-border text-xs text-muted-foreground">
                  Interface: {c.interface}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Generators & DICOM Film Imagers */}
      <section className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 space-y-16">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">
              Integrated Exposure Console
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium text-foreground">
              High-Frequency X-Ray Generators
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {generators.map((g) => (
                <div key={g.name} className="border border-border bg-card p-6">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <h3 className="text-base font-semibold text-foreground">{g.name}</h3>
                    <Zap className="size-4 text-primary" />
                  </div>
                  <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                    {g.series.map((s) => (
                      <li key={s} className="flex items-center gap-2">
                        <Check className="size-3.5 text-primary" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 pt-3 border-t border-border text-xs text-muted-foreground">
                    {g.interface} — {g.notes}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-primary">
              DICOM Print Management SCU
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium text-foreground">
              DICOM Dry Laser Film Imagers &amp; Capture Hardware
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {filmImagers.map((p) => (
                <div key={p.name} className="border border-border bg-card p-6">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <h3 className="text-base font-semibold text-foreground">{p.name}</h3>
                    <Printer className="size-4 text-primary" />
                  </div>
                  <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                    {p.models.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <Check className="size-3.5 text-primary" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {videoGrabbers.map((v) => (
                <div key={v.chipset} className="border border-border bg-card p-6">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <h3 className="text-base font-semibold text-foreground">{v.chipset}</h3>
                    <Tv className="size-4 text-primary" />
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">{v.useCase}</p>
                  <p className="mt-2 text-xs font-medium text-primary">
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
