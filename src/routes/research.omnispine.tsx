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
      <section className="border-b border-[#121317]/[0.08] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-36 lg:pb-24">
          <Link
            to="/research/"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F1F5] px-3.5 py-1.5 text-xs font-medium text-[#45474D] transition-colors hover:text-[#121317]"
          >
            <ArrowLeft className="size-3.5" />
            Back to Research Lab
          </Link>
          <p className="mt-6 text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
            Surgynex Research Lab · BABELL GROUP
          </p>
          <h1 className="mt-3 max-w-3xl font-display-section text-[clamp(2.35rem,5vw,4.25rem)] font-[450] leading-[1.04] tracking-[-0.03em] text-[#121317]">
            SurgynexSpine™ Axial &amp; 3D Engine.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#45474D] sm:text-lg">
            An offline, GPU-accelerated intraoperative 3D Cone-Beam CT engine that converts
            standard rotating 2D X-ray shots into 512×512×320 Axial slices, multiplanar reformats,
            and 120+ FPS Cinematic 3D bone &amp; implant models—requiring zero preoperative CT scan.
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-[#121317] px-6 text-white hover:bg-[#1E2026]"
            >
              <Link
                to="/contact/"
                hash={`product=${encodeURIComponent("SurgynexSpine Axial Engine Evaluation")}`}
              >
                Request 48-Hour Blind Axial Proof
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="rounded-[28px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#121317]/[0.08] bg-[#0B0C10]">
                  <img
                    src={activeProof.image}
                    alt={activeProof.title}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
                  {activeProof.source}
                </p>
                <h2 className="font-display-section text-2xl font-[450] tracking-[-0.02em] text-[#121317] sm:text-3xl">
                  {activeProof.title}
                </h2>
                <div className="inline-block rounded-full bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#216E39] border border-[#121317]/[0.08]">
                  {activeProof.metrics}
                </div>
                <p className="text-sm leading-relaxed text-[#45474D]">
                  {activeProof.summary}
                </p>
                <div className="space-y-2.5 border-t border-[#121317]/[0.08] pt-4 text-xs text-[#121317]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-[#216E39] shrink-0" />
                    <span>100% offline Windows GPU execution — zero cloud transfer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-[#216E39] shrink-0" />
                    <span>Exports PACS-standard 16-bit CT DICOM &amp; 3D surgical meshes</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#121317]/[0.08] pt-8 lg:grid-cols-4">
              {SURGYNEX_SPINE_PROOFS.map((item) => {
                const active = item.id === activeProof.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`overflow-hidden rounded-[20px] border text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#121317] ring-1 ring-[#121317] bg-white shadow-sm"
                        : "border-[#121317]/[0.08] bg-white hover:border-[#121317]/30"
                    }`}
                  >
                    <div className="aspect-[4/3] bg-[#0B0C10] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="p-3.5">
                      <div className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#216E39]">
                        {item.badge}
                      </div>
                      <div className="mt-1 text-xs font-medium text-[#121317] line-clamp-1">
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
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
              Real-World C-Arm Physics
            </p>
            <h2 className="mt-3 font-display-section text-[clamp(1.85rem,3.5vw,2.75rem)] font-[450] tracking-[-0.025em] text-[#121317]">
              Five hospital barriers solved purely in software.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SURGYNEX_SPINE_BARRIERS.map((b) => (
                <div
                  key={b.num}
                  className="rounded-[24px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-6 sm:p-7"
                >
                  <span className="font-mono text-sm font-medium text-[#216E39]">{b.num}</span>
                  <h3 className="mt-2.5 text-base font-medium text-[#121317]">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#45474D]">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Scorecard */}
          <div className="mt-20">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
              120° to 198° Sweep Stress Study
            </p>
            <h2 className="mt-3 font-display-section text-[clamp(1.85rem,3.5vw,2.75rem)] font-[450] tracking-[-0.025em] text-[#121317]">
              Quantitative Axial Lumbar Vertebra Scorecard
            </h2>

            <div className="mt-8 overflow-x-auto rounded-[24px] border border-[#121317]/[0.08] bg-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#121317]/[0.08] bg-[#F8F9FC] text-xs font-medium uppercase tracking-[0.06em] text-[#6C6F78]">
                    <th className="py-4 px-5">Motorized C-Arm Sweep Mode</th>
                    <th className="py-4 px-5">2D Shots</th>
                    <th className="py-4 px-5">Standard (SSIM / PSNR)</th>
                    <th className="py-4 px-5">SurgynexSpine™ Axial</th>
                    <th className="py-4 px-5">Clinical Pedicle Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#121317]/[0.08] bg-white">
                  {SURGYNEX_SPINE_SCORECARD.map((row) => (
                    <tr key={row.mode}>
                      <td className="py-4 px-5 font-medium text-[#121317]">{row.mode}</td>
                      <td className="py-4 px-5 font-mono text-xs text-[#45474D]">{row.shots}</td>
                      <td className="py-4 px-5 text-[#45474D]">{row.baseline}</td>
                      <td className="py-4 px-5 font-medium text-[#121317]">{row.surgynex}</td>
                      <td className="py-4 px-5 font-medium text-[#216E39]">{row.verdict}</td>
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
