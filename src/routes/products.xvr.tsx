import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/product-detail-page";
import {
  SITE_URL,
  buildPageHead,
  organizationSchema,
  productSchema,
  webPageSchema,
} from "@/lib/seo";
import { surgynexProducts } from "@/lib/surgynex-data";

const product = surgynexProducts[1]!;
const xvrPublicImg = `${SITE_URL}/assets/xvr.png`;

export const Route = createFileRoute("/products/xvr")({
  head: () =>
    buildPageHead({
      path: "/products/xvr",
      title: "Surgynex XVR | Tracker-Free 2D/3D X-Ray Volume Registration",
      description:
        "Tracker-free 3D spine surgical navigation using neural 2D/3D X-Ray Volume Registration (< 0.8 mm MTRE, < 18 ms GPU pose inference) with standard mobile C-arms.",
      keywords: [
        "Surgynex XVR",
        "2D to 3D X-ray registration",
        "tracker-free spine navigation",
        "fluoroscopy to CT registration",
        "fiducial-free surgical navigation",
      ],
      imageAlt: "Surgynex XVR 2D/3D X-Ray Volume Registration surgical workstation interface",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Surgynex XVR", path: "/products/xvr" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema({
          path: "/products/xvr",
          title: "Surgynex XVR | Tracker-Free 2D/3D X-Ray Volume Registration",
          description: product.description,
          image: xvrPublicImg,
        }),
        productSchema(product, "/products/xvr", xvrPublicImg),
      ],
    }),
  component: () => <ProductDetailPage product={product} />,
});
