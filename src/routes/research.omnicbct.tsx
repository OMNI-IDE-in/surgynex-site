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
import { SURGYNEX_CBCT_RENDERS, SURGYNEX_CBCT_SCORECARD } from "@/lib/surgynex-data";

export const Route = createFileRoute("/research/omnicbct")({
  head: () =>
    buildPageHead({
      path: "/research/omnicbct",
      title: "SurgynexCBCT™ 3D Engine | 9-DOF Mobile C-Arm Spine CBCT",
      description:
        "SurgynexCBCT delivers 0.1213 px 9-DOF geometric calibration precision, 5.6x structural fidelity, +2.24 dB titanium screw canal clarity, and 120 FPS cinematic VRT rendering.",
      ogType: "article",
      keywords: [
        "SurgynexCBCT",
        "9-DOF mobile C-arm CBCT",
        "cinematic 3D spine VRT",
        "titanium pedicle screw metal artifact reduction",
        "real 100 kV knee CBCT",
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Research Lab", path: "/research" },
        { name: "SurgynexCBCT™", path: "/research/omnicbct" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema({
          path: "/research/omnicbct",
          title: "SurgynexCBCT™ 3D Engine | 9-DOF Mobile C-Arm Spine CBCT",
          description:
            "SurgynexCBCT delivers 0.1213 px 9-DOF geometric calibration precision, 5.6x structural fidelity, +2.24 dB titanium screw canal clarity, and 120 FPS cinematic VRT rendering.",
        }),
        techArticleSchema({
          path: "/research/omnicbct",
          headline:
            "SurgynexCBCT™ 3D Engine: 9-DOF Geometric Calibration & Cinematic Volume Rendering for Mobile C-Arms",
          description:
            "0.1213 px 9-DOF calibration precision, 5.6x structural fidelity, and titanium screw spinal canal clarity on mobile C-arms.",
          keywords: [
            "SurgynexCBCT",
            "9-DOF C-arm Calibration",
            "Cinematic Volume Rendering",
            "Spine CBCT",
          ],
          about: [
            "3D Cone-Beam Computed Tomography",
            "Volume Rendering Technique",
            "Spinal Implant Visualization",
          ],
        }),
      ],
    }),
  component: ResearchOmniCbctPage,
});

function ResearchOmniCbctPage() {
  const [selectedId, setSelectedId] = useState<string>(SURGYNEX_CBCT_RENDERS[0]!.id);
  const activeRender =
    SURGYNEX_CBCT_RENDERS.find((r) => r.id === selectedId) ?? SURGYNEX_CBCT_RENDERS[0]!;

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
            SurgynexCBCT™ 3D Spine Engine.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Drop-in 3D reconstruction software unlocking crisp 1.11 mm isotropic 3D spine CT
            volumes and 3D Cinematic VRT directly from existing motorized mobile C-arm
            hardware—with 9-DOF multi-axis sag compensation and titanium screw artifact clearance.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="h-12 rounded-sm px-6">
              <Link to="/contact" search={{ product: "SurgynexCBCT 3D Engine Evaluation" }}>
                Request 48-Hour Blind OEM Proof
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
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-black">
                  <img
                    src={activeRender.image}
                    alt={activeRender.title}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold uppercase text-primary">
                  {activeRender.region}
                </p>
                <h2 className="font-display text-3xl font-medium text-foreground">
                  {activeRender.title}
                </h2>
                <div className="inline-block bg-secondary px-3 py-1.5 text-xs font-semibold text-primary">
                  {activeRender.metrics}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {activeRender.summary}
                </p>
                <div className="space-y-2 border-t border-border pt-4 text-xs text-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    <span>144×144×144 isotropic volume @ 1.11 mm voxel spacing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    <span>Standard DICOM CT export with calibrated Hounsfield Units</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-8 lg:grid-cols-4">
              {SURGYNEX_CBCT_RENDERS.map((item) => {
                const active = item.id === activeRender.id;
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
                    <div className="aspect-[4/3] bg-black overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="p-3">
                      <div className="text-[10px] font-semibold uppercase text-primary">
                        {item.region}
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

          <div className="mt-20">
            <p className="text-xs font-semibold uppercase text-primary">
              Degraded Hardware Resilience
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium text-foreground">
              5-Scenario Clinical Stress-Test Scorecard
            </h2>

            <div className="mt-8 overflow-x-auto border border-border">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary text-xs font-semibold uppercase text-muted-foreground">
                    <th className="py-3.5 px-5">Extreme Hardware Stress Case</th>
                    <th className="py-3.5 px-5">Standard / Baseline</th>
                    <th className="py-3.5 px-5">SurgynexCBCT™ Peak</th>
                    <th className="py-3.5 px-5">Verified Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-background">
                  {SURGYNEX_CBCT_SCORECARD.map((row) => (
                    <tr key={row.scenario}>
                      <td className="py-4 px-5 font-medium text-foreground">{row.scenario}</td>
                      <td className="py-4 px-5 text-muted-foreground">{row.baseline}</td>
                      <td className="py-4 px-5 font-medium text-foreground">{row.peak}</td>
                      <td className="py-4 px-5 font-semibold text-primary">{row.outcome}</td>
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
