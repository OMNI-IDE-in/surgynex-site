import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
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
  SURGYNEX_V7_CASES,
  lumbar512Img,
  spineCinematicBoneImage,
  spinePedicleScrewsImage,
  surgicalRoomImage,
  surgynexProducts,
} from "@/lib/surgynex-data";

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

function Index() {
  const { openDownloadModal } = useSurgynexModals();

  return (
    <>
      <SurgynexIntroCurtain />
      {/* Clean Editorial Hero — Full robotic system with perspective-matched live 3D monitor on both Desktop & Mobile */}
      <section className="relative isolate flex min-h-[calc(100svh-4.25rem)] items-end overflow-hidden bg-[#0B1914] lg:h-[calc(100svh-4.25rem)] lg:min-h-[580px] lg:max-h-[820px] lg:items-center lg:bg-[#F5F5F3]">
        {/* Mobile / Tablet: un-zoomed right-anchored 16:9 stage showing IR camera + live 3D monitor + robotic arm + C-arm */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden lg:hidden" aria-hidden="true">
          <div className="absolute top-0 right-0 w-[196%] sm:w-[155%] aspect-[1376/768]">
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
          <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0B1914] via-[#0B1914]/96 via-80% to-transparent" />
        </div>

        {/* Desktop: full-height uncropped 16:9 hero image anchored right, with perspective-matched live 3D Spine inside the monitor */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden justify-end lg:flex"
          aria-hidden="true"
        >
          <div className="relative h-full aspect-[1376/768]">
            <img
              src={surgicalRoomImage}
              alt=""
              width={1376}
              height={768}
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-contain object-right"
              style={{
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 18%)",
                maskImage: "linear-gradient(to right, transparent 0%, black 18%)",
              }}
            />
            {/* Perspective-matched live automatic left-to-right 3D Bone <-> Pedicle Screws reveal inside monitor glass */}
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

        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end px-6 pt-[296px] pb-8 lg:items-center lg:px-10 lg:py-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C98B] lg:text-primary">
              Spine surgical navigation
            </p>
            <h1 className="mt-3 font-display text-6xl font-medium leading-none text-[#FAF7F2] sm:text-7xl lg:mt-4 lg:text-8xl lg:text-foreground">
              Surgynex
            </h1>
            <p className="mt-3 max-w-lg font-display text-2xl leading-tight text-[#FAF7F2]/95 sm:text-4xl lg:mt-4 lg:text-foreground">
              Navigation refined. Robotic guidance, reimagined.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#FAF7F2]/80 sm:text-lg lg:mt-4 lg:text-base lg:text-muted-foreground">
              A spine surgical navigation system bringing imaging, planning and a robotic arm into
              one connected platform.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 lg:mt-7">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-sm px-6 max-lg:bg-[#FAF7F2] max-lg:text-[#0B1914] max-lg:hover:bg-[#FAF7F2]/90"
              >
                <Link to="/contact">
                  Request a demonstration
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <Link
                to="/products/spine-robotics"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF7F2] transition-colors hover:text-[#E5C98B] lg:text-foreground lg:hover:text-primary"
              >
                Discover Surgynex
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="mt-7 flex items-center gap-3 border-l border-[#E5C98B] pl-4 text-sm text-[#FAF7F2]/75 lg:mt-8 lg:border-primary lg:text-muted-foreground">
              <span className="font-display text-xl text-[#E5C98B] lg:text-primary">01</span>
              <span>Imaging · navigation · robotic guidance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Platform Section */}
      <section id="platform" className="scroll-mt-20 border-t border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10 lg:py-28">
          <SpineRevealStage
            boneImage={spineCinematicBoneImage}
            screwsImage={spinePedicleScrewsImage}
          />

          <div>
            <p className="text-xs font-semibold uppercase text-primary">The flagship platform</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              One connected view of the spine.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Surgynex is designed around the relationship between imaging, surgical navigation and
              robotic arm guidance—so each part belongs to the same considered workflow.
            </p>

            <div className="mt-9 divide-y divide-border border-y border-border">
              <article className="grid grid-cols-[3rem_1fr] gap-3 py-5">
                <span className="font-display text-2xl text-primary">01</span>
                <div>
                  <h3 className="font-medium text-foreground">Imaging</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Build on C-arm imaging and CT-free 2D-to-3D axial spine reconstruction.
                  </p>
                </div>
              </article>
              <article className="grid grid-cols-[3rem_1fr] gap-3 py-5">
                <span className="font-display text-2xl text-primary">02</span>
                <div>
                  <h3 className="font-medium text-foreground">Navigation</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Keep spinal anatomy and planned pedicle trajectories in sub-millimeter view.
                  </p>
                </div>
              </article>
              <article className="grid grid-cols-[3rem_1fr] gap-3 py-5">
                <span className="font-display text-2xl text-primary">03</span>
                <div>
                  <h3 className="font-medium text-foreground">Robotic guidance</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Bring 6-DOF robotic arm guidance into a calm, surgeon-led workflow.
                  </p>
                </div>
              </article>
            </div>

            <div className="mt-8">
              <Link
                to="/products/spine-robotics"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                Explore Flagship Spine Robotics
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Product Ecosystem — Clean Editorial Cards linking to separate pages */}
      <section className="border-t border-border bg-secondary/45">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">Product collection</p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-foreground sm:text-5xl">
                Four connected solutions.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
            >
              View all products
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {surgynexProducts.map((product) => {
              const href =
                product.id === "robotics"
                  ? "/products/spine-robotics"
                  : product.id === "xvr"
                    ? "/products/xvr"
                    : product.id === "live"
                      ? "/products/live"
                      : "/products/droc";
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between border border-border bg-background transition-colors hover:border-primary/40"
                >
                  <div>
                    <Link to={href} className="block aspect-[16/10] overflow-hidden bg-foreground">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </Link>
                    <div className="p-8">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="font-display text-lg text-primary">{product.num}</span>
                        <span className="uppercase tracking-wider">{product.category}</span>
                      </div>
                      <h3 className="mt-3 font-display text-3xl font-medium text-foreground">
                        <Link to={href} className="hover:text-primary transition-colors">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {product.short}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-border px-8 py-4">
                    <Link
                      to={href}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                    >
                      Discover {product.name}
                      <ArrowRight className="size-3.5" />
                    </Link>
                    {product.download ? (
                      <button
                        type="button"
                        onClick={openDownloadModal}
                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <Download className="size-3.5" />
                        Installers
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-primary">Flagship #1</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Research Lab Preview — Clean 3-Card Editorial Grid linking to dedicated research pages */}
      <section className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">
                Surgynex Research Lab · BABELL GROUP
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-foreground sm:text-5xl">
                Foundational imaging physics.
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
            >
              Explore Research Lab
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Program 1 */}
            <Link
              to="/research/omnispine"
              className="group flex flex-col justify-between border border-border bg-card transition-colors hover:border-primary/40"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#0d1829]">
                  <img
                    src={lumbar512Img}
                    alt="SurgynexSpine 512 cubed Lumbar Spine 3D Reconstruction"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase text-primary">
                    01 · CT-Free Axial Spine
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-foreground">
                    SurgynexSpine™ Axial &amp; 3D Engine
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Converts standard rotating 2D mobile C-arm X-rays into 512×512×320 Axial CT
                    slices and 120+ FPS 3D reconstructions with zero preoperative CT.
                  </p>
                </div>
              </div>
              <div className="border-t border-border px-7 py-4 text-xs font-semibold text-primary flex items-center justify-between">
                <span>Inspect 3D Spine &amp; Knee Proofs</span>
                <ArrowRight className="size-3.5" />
              </div>
            </Link>

            {/* Program 2 */}
            <Link
              to="/research/omnicbct"
              className="group flex flex-col justify-between border border-border bg-card transition-colors hover:border-primary/40"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={SURGYNEX_CBCT_RENDERS[0]!.image}
                    alt="SurgynexCBCT 3D Cinematic Knee Joint Bone and Cartilage Volume Rendering"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase text-primary">
                    02 · 9-DOF Mobile C-Arm CBCT
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-foreground">
                    SurgynexCBCT™ 3D Spine Engine
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Overcomes ±8.5 mm gravity sag, short-scan shading, and titanium pedicle screw
                    starbursts (+2.24 dB canal clarity, 5.6× SSIM fidelity).
                  </p>
                </div>
              </div>
              <div className="border-t border-border px-7 py-4 text-xs font-semibold text-primary flex items-center justify-between">
                <span>View 4 Cinematic 3D Renders</span>
                <ArrowRight className="size-3.5" />
              </div>
            </Link>

            {/* Program 3 */}
            <Link
              to="/research/v7"
              className="group flex flex-col justify-between border border-border bg-card transition-colors hover:border-primary/40"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={SURGYNEX_V7_CASES[0]!.mono}
                    alt="ClearView V7 Lumbar Spine Fluoroscopy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase text-primary">
                    03 · 36-Patient Clinical Cohort
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-foreground">
                    ClearView &amp; TrueTissue V7
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Real-time C-arm enhancement engine delivering +33.5% SNR gain and 2× PAL
                    scanline reduction at 94.5 FPS on standard workstation CPUs.
                  </p>
                </div>
              </div>
              <div className="border-t border-border px-7 py-4 text-xs font-semibold text-primary flex items-center justify-between">
                <span>Interactive 4-Case Comparison</span>
                <ArrowRight className="size-3.5" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
