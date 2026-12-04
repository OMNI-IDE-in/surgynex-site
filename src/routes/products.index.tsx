import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";

import { ContactBand, useSurgynexModals } from "@/components/surgynex-site";
import {
  SITE_URL,
  buildPageHead,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo";
import { liveImg, surgynexProducts } from "@/lib/surgynex-data";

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
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <p className="text-xs font-semibold uppercase text-primary">The Surgynex Collection</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight text-foreground sm:text-6xl">
            Four clinical platforms. One connected vision.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Led by our #1 flagship Spine Surgical Navigation System with Robotic Arm, and unified
            with 3D XVR navigation, 30 FPS Live C-arm fluoroscopy, and multi-brand flat-panel DROC
            acquisition.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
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
                  className="group flex flex-col justify-between border border-border bg-card transition-colors hover:border-primary/40"
                >
                  <div>
                    <Link to={href} className="block aspect-[16/10] overflow-hidden bg-foreground">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </Link>
                    <div className="p-8">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="font-display text-xl text-primary">{product.num}</span>
                        <span className="uppercase tracking-wider">{product.category}</span>
                      </div>
                      <h2 className="mt-3 font-display text-3xl font-medium text-foreground">
                        <Link to={href} className="hover:text-primary transition-colors">
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-border px-8 py-4">
                    <Link
                      to={href}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                    >
                      Explore {product.name}
                      <ArrowRight className="size-3.5" />
                    </Link>
                    {product.download ? (
                      <button
                        type="button"
                        onClick={openDownloadModal}
                        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <Download className="size-3.5" />
                        Installers ({product.fileSize})
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-primary">Flagship #1</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Intraoperative Clinical OR Video Section */}
          <div className="mt-24 border-t border-border pt-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase text-primary">
                  Clinical Evaluation
                </p>
                <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-foreground">
                  Live C-Arm Capture in the Operating Room.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Live fluoroscopy streaming directly from a surgical C-arm at 30 FPS with
                  sub-frame latency, paired with sub-18 ms neural 2D/3D registration.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="overflow-hidden border border-border bg-black shadow-lg">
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
