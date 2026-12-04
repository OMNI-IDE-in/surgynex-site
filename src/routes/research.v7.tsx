import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactBand } from "@/components/surgynex-site";
import {
  buildPageHead,
  organizationSchema,
  techArticleSchema,
  webPageSchema,
} from "@/lib/seo";
import { SURGYNEX_V7_CASES } from "@/lib/surgynex-data";

export const Route = createFileRoute("/research/v7")({
  head: () =>
    buildPageHead({
      path: "/research/v7",
      title: "ClearView & TrueTissue V7 | Real-Time Fluoroscopy Engine | Surgynex",
      description:
        "Surgynex ClearView & TrueTissue V7 achieves 33.5% SNR improvement, 2x PAL scanline reduction, and 94.5 FPS real-time CPU fluoroscopy enhancement across 36 clinical cases.",
      ogType: "article",
      keywords: [
        "ClearView TrueTissue V7",
        "Surgynex fluoroscopy enhancement",
        "low-dose C-arm X-ray denoising",
        "real-time PAL scanline removal",
        "surgical fluoroscopy image processing",
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Research Lab", path: "/research" },
        { name: "ClearView & TrueTissue V7", path: "/research/v7" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema({
          path: "/research/v7",
          title: "ClearView & TrueTissue V7 | Real-Time Fluoroscopy Engine | Surgynex",
          description:
            "Surgynex ClearView & TrueTissue V7 achieves 33.5% SNR improvement, 2x PAL scanline reduction, and 94.5 FPS real-time CPU fluoroscopy enhancement across 36 clinical cases.",
        }),
        techArticleSchema({
          path: "/research/v7",
          headline:
            "ClearView & TrueTissue V7: Real-Time CPU C-Arm Fluoroscopy Denoising & True-Tissue Visualization",
          description:
            "33.5% SNR gain over V6, 2x PAL scanline reduction, and up to 94.5 FPS CPU processing validated on 36 real clinical fluoroscopy cases.",
          keywords: [
            "ClearView V7",
            "TrueTissue V7",
            "C-Arm Fluoroscopy Enhancement",
            "Medical Image Denoising",
          ],
          about: [
            "Interventional Fluoroscopy",
            "Low-Dose X-Ray Image Enhancement",
            "Real-Time Surgical Visualization",
          ],
        }),
      ],
    }),
  component: ResearchV7Page,
});

function ResearchV7Page() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [mode, setMode] = useState<"mono" | "color">("mono");
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeCase = SURGYNEX_V7_CASES[caseIdx] ?? SURGYNEX_V7_CASES[0]!;

  function updateSplitFromClientX(clientX: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(2, Math.min(98, pct)));
  }

  return (
    <>
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <Link
            to="/research"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back to Research Lab
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase text-primary">
            Surgynex Research Lab · BABELL GROUP
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-medium leading-tight text-foreground sm:text-6xl">
            ClearView &amp; TrueTissue V7.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Engineered for Surgynex Live to extract significantly more diagnostic information from
            standard 720×576 C-arm video feeds—achieving 94.5 FPS real-time CPU performance with
            +33.5% SNR improvement across 36 patient cases.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="h-12 rounded-sm px-6">
              <Link to="/contact" search={{ product: "ClearView V7 36-Case Dataset" }}>
                Request 36-Case Dataset
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="border border-border bg-card p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-center gap-2">
                {SURGYNEX_V7_CASES.map((c, idx) => {
                  const active = idx === caseIdx;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCaseIdx(idx)}
                      className={`border px-4 py-2 text-left transition-all cursor-pointer ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-foreground hover:bg-secondary"
                      }`}
                    >
                      <div className="text-[10px] font-semibold uppercase opacity-80">{c.id}</div>
                      <div className="text-xs font-semibold">{c.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex border border-border bg-secondary p-1">
                <button
                  type="button"
                  onClick={() => setMode("mono")}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    mode === "mono"
                      ? "bg-background text-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  ClearView v7 (Mono)
                </button>
                <button
                  type="button"
                  onClick={() => setMode("color")}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    mode === "color"
                      ? "bg-background text-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  TrueTissue v7 (Color)
                </button>
              </div>
            </div>

            <div className="mx-auto mt-8 max-w-4xl">
              <div
                ref={stageRef}
                className="relative aspect-[5/4] w-full select-none overflow-hidden border border-border bg-black cursor-ew-resize"
                onMouseDown={(e) => {
                  setDragging(true);
                  updateSplitFromClientX(e.clientX);
                }}
                onMouseMove={(e) => {
                  if (dragging) updateSplitFromClientX(e.clientX);
                }}
                onMouseUp={() => setDragging(false)}
                onMouseLeave={() => setDragging(false)}
                onTouchStart={(e) => {
                  setDragging(true);
                  if (e.touches[0]) updateSplitFromClientX(e.touches[0].clientX);
                }}
                onTouchMove={(e) => {
                  if (dragging && e.touches[0]) updateSplitFromClientX(e.touches[0].clientX);
                }}
                onTouchEnd={() => setDragging(false)}
              >
                <img
                  src={activeCase.raw}
                  alt={`Standard Vendor — ${activeCase.title}`}
                  className="absolute inset-0 h-full w-full object-contain pointer-events-none"
                  draggable={false}
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
                >
                  <img
                    src={mode === "mono" ? activeCase.mono : activeCase.color}
                    alt={`Surgynex V7 — ${activeCase.title}`}
                    className="absolute inset-0 h-full w-full object-contain pointer-events-none"
                    draggable={false}
                  />
                </div>

                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none"
                  style={{ left: `${splitPct}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex size-9 items-center justify-center rounded-full bg-white text-xs font-bold text-foreground shadow-lg">
                    &harr;
                  </div>
                </div>

                <div className="absolute top-3.5 left-3.5 bg-black/75 px-3 py-1 text-xs font-medium text-white pointer-events-none">
                  Standard Vendor
                </div>
                <div className="absolute top-3.5 right-3.5 bg-primary px-3 py-1 text-xs font-medium text-primary-foreground pointer-events-none">
                  {mode === "mono" ? "Surgynex ClearView v7" : "Surgynex TrueTissue v7"}
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-2 border-t border-border pt-4 sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs font-semibold text-primary">
                    {activeCase.id} · {activeCase.anatomy}
                  </span>
                  <h3 className="text-base font-semibold text-foreground">{activeCase.title}</h3>
                  <p className="text-xs text-muted-foreground">{activeCase.desc}</p>
                </div>
                <div className="text-xs text-muted-foreground">
                  Drag left / right to compare · {Math.round(splitPct)}%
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
