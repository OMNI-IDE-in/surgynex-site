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
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <p className="text-xs font-semibold uppercase text-primary">
            Surgynex Research Lab · BABELL GROUP
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight text-foreground sm:text-6xl">
            Advancing intraoperative imaging physics.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Inside Surgynex Research Lab, BABELL GROUP engineers foundational imaging engines that
            extract diagnostic-grade 2D and 3D clarity from standard hospital C-arms—validated on
            real clinical cohorts and deployed 100% offline.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Program 01 */}
            <article className="flex flex-col justify-between border border-border bg-card">
              <div>
                <Link
                  to="/research/omnispine"
                  className="block aspect-[4/3] overflow-hidden bg-[#0d1829]"
                >
                  <img
                    src={lumbar512Img}
                    alt="SurgynexSpine 512x512x320 Lumbar Spine 3D Reconstruction"
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div className="p-8">
                  <p className="text-xs font-semibold uppercase text-primary">
                    01 · CT-Free Axial Spine
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-medium text-foreground">
                    SurgynexSpine™ Axial Engine
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Converts standard rotating 2D mobile C-arm X-rays into crisp Axial spine slices
                    and 16-bit CT DICOM series—validated on real hospital Siemens &amp; 100 kV bone
                    scans.
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
                    <div>
                      <div className="font-display text-2xl font-medium text-primary">0.68 mm</div>
                      <div className="text-[11px] text-muted-foreground">Axial Resolution</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-medium text-primary">4.4×</div>
                      <div className="text-[11px] text-muted-foreground">0.897 SSIM Gain</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-medium text-primary">
                        120°–210°
                      </div>
                      <div className="text-[11px] text-muted-foreground">Arc Support</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border px-8 py-4">
                <Link
                  to="/research/omnispine"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                >
                  Explore SurgynexSpine™ Proofs
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>

            {/* Program 02 */}
            <article className="flex flex-col justify-between border border-border bg-card">
              <div>
                <Link
                  to="/research/omnicbct"
                  className="block aspect-[4/3] overflow-hidden bg-black"
                >
                  <img
                    src={SURGYNEX_CBCT_RENDERS[0]!.image}
                    alt="SurgynexCBCT 3D Cinematic Knee Joint Volume Rendering"
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div className="p-8">
                  <p className="text-xs font-semibold uppercase text-primary">
                    02 · 3D Spine CBCT Engine
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-medium text-foreground">
                    SurgynexCBCT™ 3D Engine
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Drop-in 3D Spine CBCT reconstruction engine for motorized mobile C-arms.
                    Overcomes gantry gravity sag, short-scan shading, truncation, and titanium
                    screw starbursts.
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
                    <div>
                      <div className="font-display text-2xl font-medium text-primary">
                        0.1213 px
                      </div>
                      <div className="text-[11px] text-muted-foreground">9-DOF Precision</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-medium text-primary">5.6×</div>
                      <div className="text-[11px] text-muted-foreground">Higher Fidelity</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-medium text-primary">+2.24 dB</div>
                      <div className="text-[11px] text-muted-foreground">Canal Clarity</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border px-8 py-4">
                <Link
                  to="/research/omnicbct"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                >
                  Explore SurgynexCBCT™ 3D
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>

            {/* Program 03 */}
            <article className="flex flex-col justify-between border border-border bg-card">
              <div>
                <Link to="/research/v7" className="block aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={SURGYNEX_V7_CASES[0]!.mono}
                    alt="ClearView V7 Lumbar Spine Fluoroscopy"
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div className="p-8">
                  <p className="text-xs font-semibold uppercase text-primary">
                    03 · Live Fluoroscopy Engine
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-medium text-foreground">
                    ClearView &amp; TrueTissue V7
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Real-time C-arm image enhancement engine engineered to extract substantially
                    more diagnostic detail from native 720×576 PAL video feeds—with zero
                    specialized GPU required.
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
                    <div>
                      <div className="font-display text-2xl font-medium text-primary">+33.5%</div>
                      <div className="text-[11px] text-muted-foreground">SNR Gain</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-medium text-primary">2×</div>
                      <div className="text-[11px] text-muted-foreground">Scanline Drop</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-medium text-primary">94.5 FPS</div>
                      <div className="text-[11px] text-muted-foreground">CPU Real-Time</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border px-8 py-4">
                <Link
                  to="/research/v7"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                >
                  Inspect 4-Case Interactive Showcase
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-t border-border pt-16">
            <div className="border border-border bg-card p-6">
              <ShieldCheck className="size-5 text-primary" />
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                Clinical Cohort Verified
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Benchmarked against real human clinical datasets and extreme degraded-hardware
                stress scenarios.
              </p>
            </div>
            <div className="border border-border bg-card p-6">
              <Cpu className="size-5 text-primary" />
              <h3 className="mt-3 text-sm font-semibold text-foreground">CPU-First Performance</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Engineered for standard hospital workstations without requiring external compute
                clusters.
              </p>
            </div>
            <div className="border border-border bg-card p-6">
              <Lock className="size-5 text-primary" />
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                100% Offline &amp; Private
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Zero cloud round-trips, zero external telemetry. All processing stays inside the
                operating room.
              </p>
            </div>
            <div className="border border-border bg-card p-6">
              <Database className="size-5 text-primary" />
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                OEM &amp; NDA Evaluations
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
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
