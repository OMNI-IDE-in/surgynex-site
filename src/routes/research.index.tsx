import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, Database, Lock, ShieldCheck } from "lucide-react";

import { ContactBand } from "@/components/surgynex-site";
import {
  SITE_URL,
  buildPageHead,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo";
import {
  SURGYNEX_CBCT_RENDERS,
  SURGYNEX_V7_CASES,
  lumbar512Img,
} from "@/lib/surgynex-data";

export const Route = createFileRoute("/research/")({
  head: () =>
    buildPageHead({
      path: "/research",
      title: "Surgynex Research Lab | 2D-to-3D Spine CBCT & Imaging Physics",
      description:
        "Inside Surgynex Research Lab by BABELL GROUP: SurgynexSpine Axial & 3D GPU Engine, SurgynexCBCT 9-DOF 3D Spine Engine, and ClearView & TrueTissue V7 fluoroscopy.",
      keywords: [
        "Surgynex Research Lab",
        "intraoperative 3D CBCT",
        "2D to 3D axial spine reconstruction",
        "SurgynexSpine GPU engine",
        "SurgynexCBCT",
        "ClearView TrueTissue V7",
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Research Lab", path: "/research" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema(
          {
            path: "/research",
            title: "Surgynex Research Lab | 2D-to-3D Spine CBCT & Imaging Physics",
            description:
              "Inside Surgynex Research Lab by BABELL GROUP: SurgynexSpine Axial & 3D GPU Engine, SurgynexCBCT 9-DOF 3D Spine Engine, and ClearView & TrueTissue V7 fluoroscopy.",
          },
          "CollectionPage",
        ),
        {
          "@type": "ItemList",
          name: "Surgynex Research Engines",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "SurgynexSpine™ Axial & 3D GPU Engine",
              url: `${SITE_URL}/research/omnispine`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "SurgynexCBCT™ 9-DOF 3D Spine Engine",
              url: `${SITE_URL}/research/omnicbct`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "ClearView & TrueTissue V7 Fluoroscopy",
              url: `${SITE_URL}/research/v7`,
            },
          ],
        },
      ],
    }),
  component: ResearchHubPage,
});

function ResearchHubPage() {
  return (
    <>
      <section className="border-b border-[#121317]/[0.08] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-36 lg:pb-24">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F0F1F5] px-3.5 py-1.5 text-xs font-[480] tracking-[0.04em] text-[#45474D]">
            <span className="size-1.5 rounded-full bg-[#216E39]" aria-hidden="true" />
            Surgynex Research Lab · BABELL GROUP
          </div>
          <h1 className="mt-5 max-w-3xl font-display-section text-[clamp(2.35rem,5vw,4.25rem)] font-[450] leading-[1.04] tracking-[-0.03em] text-[#121317]">
            Advancing intraoperative imaging physics.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#45474D] sm:text-lg">
            Inside Surgynex Research Lab, BABELL GROUP engineers foundational imaging engines that
            extract diagnostic-grade 2D and 3D clarity from standard hospital C-arms—validated on
            real clinical cohorts and deployed 100% offline.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Program 01 */}
            <article className="flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#121317]/[0.08] bg-[#F8F9FC]">
              <div>
                <Link
                  to="/research/omnispine/"
                  className="block aspect-[4/3] overflow-hidden bg-[#0B0C10]"
                >
                  <img
                    src={lumbar512Img}
                    alt="SurgynexSpine 512x512x320 Lumbar Spine 3D Reconstruction"
                    className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                  />
                </Link>
                <div className="p-7 sm:p-8">
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
                    01 · CT-Free Axial Spine
                  </p>
                  <h2 className="mt-3 font-display-section text-2xl font-[450] tracking-[-0.02em] text-[#121317] sm:text-[1.75rem]">
                    SurgynexSpine™ Axial Engine
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#45474D]">
                    Converts standard rotating 2D mobile C-arm X-rays into crisp Axial spine slices
                    and 16-bit CT DICOM series—validated on real hospital Siemens &amp; 100 kV bone
                    scans.
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#121317]/[0.08] pt-5">
                    <div>
                      <div className="font-mono text-lg font-medium text-[#121317]">0.68 mm</div>
                      <div className="text-[11px] text-[#6C6F78]">Axial Resolution</div>
                    </div>
                    <div>
                      <div className="font-mono text-lg font-medium text-[#121317]">4.4×</div>
                      <div className="text-[11px] text-[#6C6F78]">0.897 SSIM Gain</div>
                    </div>
                    <div>
                      <div className="font-mono text-lg font-medium text-[#121317]">
                        120°–210°
                      </div>
                      <div className="text-[11px] text-[#6C6F78]">Arc Support</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#121317]/[0.08] bg-white/60 px-7 py-4 sm:px-8">
                <Link
                  to="/research/omnispine/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#121317] px-4 py-2 text-xs font-[480] text-white transition-all hover:bg-[#1E2026]"
                >
                  Explore SurgynexSpine™ Proofs
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>

            {/* Program 02 */}
            <article className="flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#121317]/[0.08] bg-[#F8F9FC]">
              <div>
                <Link
                  to="/research/omnicbct/"
                  className="block aspect-[4/3] overflow-hidden bg-[#0B0C10]"
                >
                  <img
                    src={SURGYNEX_CBCT_RENDERS[0]!.image}
                    alt="SurgynexCBCT 3D Cinematic Knee Joint Volume Rendering"
                    className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                  />
                </Link>
                <div className="p-7 sm:p-8">
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
                    02 · 3D Spine CBCT Engine
                  </p>
                  <h2 className="mt-3 font-display-section text-2xl font-[450] tracking-[-0.02em] text-[#121317] sm:text-[1.75rem]">
                    SurgynexCBCT™ 3D Engine
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#45474D]">
                    Drop-in 3D Spine CBCT reconstruction engine for motorized mobile C-arms.
                    Overcomes gantry gravity sag, short-scan shading, truncation, and titanium
                    screw starbursts.
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#121317]/[0.08] pt-5">
                    <div>
                      <div className="font-mono text-lg font-medium text-[#121317]">
                        0.1213 px
                      </div>
                      <div className="text-[11px] text-[#6C6F78]">9-DOF Precision</div>
                    </div>
                    <div>
                      <div className="font-mono text-lg font-medium text-[#121317]">5.6×</div>
                      <div className="text-[11px] text-[#6C6F78]">Higher Fidelity</div>
                    </div>
                    <div>
                      <div className="font-mono text-lg font-medium text-[#121317]">+2.24 dB</div>
                      <div className="text-[11px] text-[#6C6F78]">Canal Clarity</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#121317]/[0.08] bg-white/60 px-7 py-4 sm:px-8">
                <Link
                  to="/research/omnicbct/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#121317] px-4 py-2 text-xs font-[480] text-white transition-all hover:bg-[#1E2026]"
                >
                  Explore SurgynexCBCT™ 3D
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>

            {/* Program 03 */}
            <article className="flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#121317]/[0.08] bg-[#F8F9FC]">
              <div>
                <Link to="/research/v7/" className="block aspect-[4/3] overflow-hidden bg-[#0B0C10]">
                  <img
                    src={SURGYNEX_V7_CASES[0]!.mono}
                    alt="ClearView V7 Lumbar Spine Fluoroscopy"
                    className="h-full w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                  />
                </Link>
                <div className="p-7 sm:p-8">
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
                    03 · Live Fluoroscopy Engine
                  </p>
                  <h2 className="mt-3 font-display-section text-2xl font-[450] tracking-[-0.02em] text-[#121317] sm:text-[1.75rem]">
                    ClearView &amp; TrueTissue V7
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#45474D]">
                    Real-time C-arm image enhancement engine engineered to extract substantially
                    more diagnostic detail from native 720×576 PAL video feeds—with zero
                    specialized GPU required.
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#121317]/[0.08] pt-5">
                    <div>
                      <div className="font-mono text-lg font-medium text-[#121317]">+33.5%</div>
                      <div className="text-[11px] text-[#6C6F78]">SNR Gain</div>
                    </div>
                    <div>
                      <div className="font-mono text-lg font-medium text-[#121317]">2×</div>
                      <div className="text-[11px] text-[#6C6F78]">Scanline Drop</div>
                    </div>
                    <div>
                      <div className="font-mono text-lg font-medium text-[#121317]">94.5 FPS</div>
                      <div className="text-[11px] text-[#6C6F78]">CPU Real-Time</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#121317]/[0.08] bg-white/60 px-7 py-4 sm:px-8">
                <Link
                  to="/research/v7/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#121317] px-4 py-2 text-xs font-[480] text-white transition-all hover:bg-[#1E2026]"
                >
                  Inspect 4-Case Interactive Showcase
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#121317]/[0.08] pt-16">
            <div className="rounded-[24px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-6">
              <div className="flex size-9 items-center justify-center rounded-full bg-white border border-[#121317]/[0.08] text-[#216E39]">
                <ShieldCheck className="size-4" />
              </div>
              <h3 className="mt-4 text-sm font-medium text-[#121317]">
                Clinical Cohort Verified
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#45474D]">
                Benchmarked against real human clinical datasets and extreme degraded-hardware
                stress scenarios.
              </p>
            </div>
            <div className="rounded-[24px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-6">
              <div className="flex size-9 items-center justify-center rounded-full bg-white border border-[#121317]/[0.08] text-[#216E39]">
                <Cpu className="size-4" />
              </div>
              <h3 className="mt-4 text-sm font-medium text-[#121317]">CPU-First Performance</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#45474D]">
                Engineered for standard hospital workstations without requiring external compute
                clusters.
              </p>
            </div>
            <div className="rounded-[24px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-6">
              <div className="flex size-9 items-center justify-center rounded-full bg-white border border-[#121317]/[0.08] text-[#216E39]">
                <Lock className="size-4" />
              </div>
              <h3 className="mt-4 text-sm font-medium text-[#121317]">
                100% Offline &amp; Private
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#45474D]">
                Zero cloud round-trips, zero external telemetry. All processing stays inside the
                operating room.
              </p>
            </div>
            <div className="rounded-[24px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-6">
              <div className="flex size-9 items-center justify-center rounded-full bg-white border border-[#121317]/[0.08] text-[#216E39]">
                <Database className="size-4" />
              </div>
              <h3 className="mt-4 text-sm font-medium text-[#121317]">
                OEM &amp; NDA Evaluations
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#45474D]">
                Institutional partners can request full validation datasets or 48-hour blind
                hardware proofs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
