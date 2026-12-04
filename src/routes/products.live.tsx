import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/product-detail-page";
import {
  SITE_URL,
  buildPageHead,
  organizationSchema,
  productSchema,
  videoSchema,
  webPageSchema,
} from "@/lib/seo";
import { surgynexProducts } from "@/lib/surgynex-data";

const product = surgynexProducts[2]!;
const livePublicImg = `${SITE_URL}/assets/livecarmstreamer.png`;

export const Route = createFileRoute("/products/live")({
  head: () =>
    buildPageHead({
      path: "/products/live",
      title: "Surgynex Live | 30 FPS C-Arm Fluoroscopy, DSA & Roadmapping",
      description:
        "Real-time 30 FPS intraoperative C-arm fluoroscopy software with motion-corrected Digital Subtraction Angiography (DSA), vascular roadmapping, ClearView V7, and sterile tablet control.",
      keywords: [
        "Surgynex Live",
        "30 FPS C-arm fluoroscopy software",
        "digital subtraction angiography DSA software",
        "vascular roadmapping C-arm",
        "DICOM C-arm frame grabber",
      ],
      imageAlt: "Surgynex Live 30 FPS C-arm fluoroscopy and real-time DSA workstation",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Surgynex Live", path: "/products/live" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema({
          path: "/products/live",
          title: "Surgynex Live | 30 FPS C-Arm Fluoroscopy, DSA & Roadmapping",
          description: product.description,
          image: livePublicImg,
        }),
        productSchema(product, "/products/live", livePublicImg),
        videoSchema({
          id: "surgynex-live-showcase",
          name: "Surgynex Live — 30 FPS C-Arm Fluoroscopy & Vascular Roadmapping",
          description:
            "Real-time intraoperative C-arm fluoroscopy streaming, motion-corrected DSA, and sterile tablet console workflow.",
          contentUrl: `${SITE_URL}/assets/showcase.mp4`,
          thumbnailUrl: livePublicImg,
        }),
      ],
    }),
  component: () => <ProductDetailPage product={product} />,
});
