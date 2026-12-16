import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";

import { SpineRevealStage } from "@/components/spine-reveal-stage";
import { ContactBand, useSurgynexModals } from "@/components/surgynex-site";
import {
  SITE_URL,
  buildPageHead,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo";
import {
  liveImg,
  spineCinematicBoneImage,
  spinePedicleScrewsImage,
  surgynexProducts,
} from "@/lib/surgynex-data";

export const Route = createFileRoute("/products/")({
  head: () =>
    buildPageHead({
      path: "/products",
      title: "Surgynex Products | Spine Robotics, XVR, Live & DROC",
      description:
        "Explore the Surgynex clinical suite: Flagship Spine Robotics with 6-DOF robotic arm guidance, Surgynex XVR 3D navigation, Surgynex Live 30 FPS fluoroscopy, and multi-brand DROC.",
      keywords: [
        "Surgynex products",
        "Surgynex Spine Robotics",
        "Surgynex XVR",
        "Surgynex Live",
        "Surgynex DROC",
        "offline surgical navigation suite",
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema(
          {
            path: "/products",
            title: "Surgynex Products | Spine Robotics, XVR, Live & DROC",
            description:
              "Explore the Surgynex clinical suite: Flagship Spine Robotics with 6-DOF robotic arm guidance, Surgynex XVR 3D navigation, Surgynex Live 30 FPS fluoroscopy, and multi-brand DROC.",
          },
          "CollectionPage",
        ),
        {
          "@type": "ItemList",
          name: "Surgynex Clinical Product Suite",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "SURGYNEX SPINE ROBOTICS",
              url: `${SITE_URL}/products/spine-robotics`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "SURGYNEX XVR",
              url: `${SITE_URL}/products/xvr`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "SURGYNEX LIVE",
              url: `${SITE_URL}/products/live`,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "SURGYNEX DROC",
              url: `${SITE_URL}/products/droc`,
            },
          ],
        },
      ],
    }),
  component: ProductsIndexPage,
});

function ProductsIndexPage() {
  const { openDownloadModal } = useSurgynexModals();
  return (
    <>
      <section className="border-b border-[#121317]/[0.08] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-36 lg:pb-24">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F0F1F5] px-3.5 py-1.5 text-xs font-[480] tracking-[0.04em] text-[#45474D]">
            <span className="size-1.5 rounded-full bg-[#216E39]" aria-hidden="true" />
            The Surgynex Collection
          </div>
          <h1 className="mt-5 max-w-3xl font-display-section text-[clamp(2.35rem,5vw,4.25rem)] font-[450] leading-[1.04] tracking-[-0.03em] text-[#121317]">
            Four clinical platforms. One connected vision.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#45474D] sm:text-lg">
            Led by our #1 flagship Spine Surgical Navigation System with Robotic Arm, and unified
            with 3D XVR navigation, 30 FPS Live C-arm fluoroscopy, and multi-brand flat-panel DROC
            acquisition.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {surgynexProducts.map((product) => {
              const href =
                product.id === "robotics"
                  ? "/products/spine-robotics/"
                  : product.id === "xvr"
                    ? "/products/xvr/"
                    : product.id === "live"
                      ? "/products/live/"
                      : "/products/droc/";
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#121317]/[0.08] bg-[#F8F9FC] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#121317]/20"
                >
                  <div>
                    <Link
                      to={href}
                      className="relative block aspect-[16/10] overflow-hidden bg-[#F5F5F3]"
                    >
                      {product.id === "robotics" ? (
                        <div className="absolute inset-y-0 left-1/2 h-full aspect-[1376/768] -translate-x-1/2 bg-[#F5F5F3]">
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
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      )}
                    </Link>
                    <div className="p-7 sm:p-8">
                      <div className="flex items-center justify-between text-xs text-[#6C6F78]">
                        <span className="font-mono text-sm font-medium text-[#216E39]">
                          {product.num}
                        </span>
                        <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[#45474D] border border-[#121317]/[0.06]">
                          {product.category}
                        </span>
                      </div>
                      <h2 className="mt-4 font-display-section text-2xl font-[450] tracking-[-0.02em] text-[#121317] sm:text-3xl">
                        <Link to={href} className="transition-colors hover:text-[#216E39]">
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#45474D]">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#121317]/[0.08] bg-white/60 px-7 py-4 sm:px-8">
                    <Link
                      to={href}
                      className="inline-flex items-center gap-2 rounded-full bg-[#121317] px-4 py-2 text-xs font-[480] text-white transition-all hover:bg-[#1E2026]"
                    >
                      Explore {product.name}
                      <ArrowRight className="size-3.5" />
                    </Link>
                    {product.download ? (
                      <button
                        type="button"
                        onClick={openDownloadModal}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F1F5] px-3.5 py-2 text-xs font-[450] text-[#45474D] transition-colors hover:text-[#121317] cursor-pointer"
                      >
                        <Download className="size-3.5" />
                        Installers ({product.fileSize})
                      </button>
                    ) : (
                      <span className="rounded-full bg-[#216E39]/10 px-3 py-1 text-xs font-medium text-[#216E39]">
                        Flagship #1
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Intraoperative Clinical OR Video Section */}
          <div className="mt-20 border-t border-[#121317]/[0.08] pt-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
                  Clinical Evaluation
                </p>
                <h2 className="mt-3 font-display-section text-[clamp(1.85rem,3.5vw,2.75rem)] font-[450] leading-[1.1] tracking-[-0.025em] text-[#121317]">
                  Live C-Arm Capture in the Operating Room.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#45474D]">
                  Live fluoroscopy streaming directly from a surgical C-arm at 30 FPS with
                  sub-frame latency, paired with sub-18 ms neural 2D/3D registration.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-[24px] border border-[#121317]/[0.08] bg-[#0B0C10] shadow-[0_24px_60px_-15px_rgba(11,12,16,0.22)] sm:rounded-[28px]">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={liveImg}
                    src="/assets/clinical.mp4"
                    className="aspect-video w-full object-cover"
                  >
                    Your browser does not support video playback.
                  </video>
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
