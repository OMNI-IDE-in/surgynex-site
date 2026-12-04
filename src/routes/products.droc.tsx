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

const product = surgynexProducts[3]!;
const drocPublicImg = `${SITE_URL}/assets/omni-cero-droc.png`;

export const Route = createFileRoute("/products/droc")({
  head: () =>
    buildPageHead({
      path: "/products/droc",
      title: "Surgynex DROC | Multi-Brand DR Console & Full-Spine Stitching",
      description:
        "India's multi-brand digital radiography acquisition console connecting 11 flat-panel detector manufacturers, 4 X-ray generators, and 4 DICOM dry laser film imagers—100% offline.",
      keywords: [
        "Surgynex DROC",
        "multi-brand DROC software India",
        "flat panel detector acquisition software",
        "full spine X-ray auto stitching",
        "offline digital radiography console",
      ],
      imageAlt: "Surgynex DROC multi-brand digital radiography acquisition console",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Surgynex DROC", path: "/products/droc" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema({
          path: "/products/droc",
          title: "Surgynex DROC | Multi-Brand DR Console & Full-Spine Stitching",
          description: product.description,
          image: drocPublicImg,
        }),
        productSchema(product, "/products/droc", drocPublicImg),
      ],
    }),
  component: () => <ProductDetailPage product={product} />,
});
