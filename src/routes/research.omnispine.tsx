import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactBand } from "@/components/surgynex-site";
import {
  buildPageHead,
  organizationSchema,
  techArticleSchema,
  webPageSchema,
} from "@/lib/seo";
import {
  SURGYNEX_SPINE_BARRIERS,
  SURGYNEX_SPINE_PROOFS,
  SURGYNEX_SPINE_SCORECARD,
} from "@/lib/surgynex-data";

export const Route = createFileRoute("/research/omnispine")({
  head: () =>
    buildPageHead({
      path: "/research/omnispine",
      title: "SurgynexSpine™ Axial & 3D GPU Engine | CT-Free Spine CBCT",
      description:
        "SurgynexSpine converts rotating 2D mobile C-arm X-rays into 512x512x320 Axial CT slices and 120+ FPS Cinematic 3D Spine & Knee reconstructions in 0.64 s with zero preoperative CT.",
      ogType: "article",
      keywords: [
        "SurgynexSpine",
        "2D C-arm to 3D axial spine CT",
        "CT-free intraoperative spine CBCT",
        "512x512x320 axial spine reconstruction",
        "GPU cone-beam CT spine",
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Research Lab", path: "/research" },
        { name: "SurgynexSpine™", path: "/research/omnispine" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema({
          path: "/research/omnispine",
          title: "SurgynexSpine™ Axial & 3D GPU Engine | CT-Free Spine CBCT",
          description:
            "SurgynexSpine converts rotating 2D mobile C-arm X-rays into 512x512x320 Axial CT slices and 120+ FPS Cinematic 3D Spine & Knee reconstructions in 0.64 s with zero preoperative CT.",
        }),
        techArticleSchema({
          path: "/research/omnispine",
          headline:
            "SurgynexSpine™ Axial & 3D GPU Engine: CT-Free Intraoperative Spine & Knee CBCT from Rotating 2D C-Arm X-Rays",
          description:
            "Offline GPU-accelerated 3D Cone-Beam CT reconstruction converting standard 2D mobile C-arm sweeps into 512x512x320 axial slices and 120+ FPS cinematic 3D models.",
          keywords: [
            "SurgynexSpine",
            "Intraoperative 3D CBCT",
            "2D-to-3D Spine Reconstruction",
            "Pedicle Screw Verification",
          ],
          about: [
            "Cone-Beam Computed Tomography",
            "Spine Surgical Navigation",
            "Mobile C-Arm 3D Reconstruction",
          ],
        }),
      ],
    }),
  component: ResearchOmniSpinePage,
});

function ResearchOmniSpinePage() {
  const [selectedId, setSelectedId] = useState<string>(SURGYNEX_SPINE_PROOFS[0]!.id);
  const activeProof =
    SURGYNEX_SPINE_PROOFS.find((p) => p.id === selectedId) ?? SURGYNEX_SPINE_PROOFS[0]!;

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
            SurgynexSpine™ Axial &amp; 3D Engine.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            An offline, GPU-accelerated intraoperative 3D Cone-Beam CT engine that converts
            standard rotating 2D X-ray shots into 512×512×320 Axial slices, multiplanar reformats,
            and 120+ FPS Cinematic 3D bone &amp; implant models—requiring zero preoperative CT scan.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="h-12 rounded-sm px-6">
              <Link to="/contact" search={{ product: "SurgynexSpine Axial Engine Evaluation" }}>
                Request 48-Hour Blind Axial Proof
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="border border-border bg-card p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-[#0d1829]">
                  <img
                    src={activeProof.image}
                    alt={activeProof.title}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold uppercase text-primary">
                  {activeProof.source}
                </p>
                <h2 className="font-display text-3xl font-medium text-foreground">
                  {activeProof.title}
                </h2>
                <div className="inline-block bg-secondary px-3 py-1.5 text-xs font-semibold text-primary">
                  {activeProof.metrics}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {activeProof.summary}
                </p>
                <div className="space-y-2 border-t border-border pt-4 text-xs text-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    <span>100% offline Windows GPU execution — zero cloud transfer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    <span>Exports PACS-standard 16-bit CT DICOM &amp; 3D surgical meshes</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-8 lg:grid-cols-4">
              {SURGYNEX_SPINE_PROOFS.map((item) => {
                const active = item.id === activeProof.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`border text-left transition-all cursor-pointer ${
                      active
                        ? "border-primary ring-1 ring-primary bg-background"
                        : "border-border bg-background hover:border-primary/40"
                    }`}
                  >
                    <div className="aspect-[4/3] bg-[#0d1829] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="p-3">
                      <div className="text-[10px] font-semibold uppercase text-primary">
                        {item.badge}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-foreground line-clamp-1">
                        {item.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 Barriers */}
          <div className="mt-20">
            <p className="text-xs font-semibold uppercase text-primary">
              Real-World C-Arm Physics
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium text-foreground">
              Five hospital barriers solved purely in software.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SURGYNEX_SPINE_BARRIERS.map((b) => (
                <div key={b.num} className="border border-border bg-card p-6">
                  <span className="font-display text-2xl text-primary">{b.num}</span>
                  <h3 className="mt-2 text-base font-semibold text-foreground">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Scorecard */}
          <div className="mt-20">
            <p className="text-xs font-semibold uppercase text-primary">
              120° to 198° Sweep Stress Study
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium text-foreground">
              Quantitative Axial Lumbar Vertebra Scorecard
            </h2>

            <div className="mt-8 overflow-x-auto border border-border">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary text-xs font-semibold uppercase text-muted-foreground">
                    <th className="py-3.5 px-5">Motorized C-Arm Sweep Mode</th>
                    <th className="py-3.5 px-5">2D Shots</th>
                    <th className="py-3.5 px-5">Standard (SSIM / PSNR)</th>
                    <th className="py-3.5 px-5">SurgynexSpine™ Axial</th>
                    <th className="py-3.5 px-5">Clinical Pedicle Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-background">
                  {SURGYNEX_SPINE_SCORECARD.map((row) => (
                    <tr key={row.mode}>
                      <td className="py-4 px-5 font-medium text-foreground">{row.mode}</td>
                      <td className="py-4 px-5 text-muted-foreground">{row.shots}</td>
                      <td className="py-4 px-5 text-muted-foreground">{row.baseline}</td>
                      <td className="py-4 px-5 font-medium text-foreground">{row.surgynex}</td>
                      <td className="py-4 px-5 font-semibold text-primary">{row.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
