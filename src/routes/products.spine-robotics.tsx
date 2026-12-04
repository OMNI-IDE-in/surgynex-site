import { createFileRoute } from "@tanstack/react-router";
import { ProductDetailPage } from "@/components/product-detail-page";
import {
  HERO_IMAGE_URL,
  buildPageHead,
  organizationSchema,
  productSchema,
  webPageSchema,
} from "@/lib/seo";
import { surgynexProducts } from "@/lib/surgynex-data";

const product = surgynexProducts[0]!;

export const Route = createFileRoute("/products/spine-robotics")({
  head: () =>
    buildPageHead({
      path: "/products/spine-robotics",
      title: "Surgynex Spine Robotics | 6-DOF Robotic Spine Navigation",
      description:
        "Surgynex Spine Robotics unites CT-free 2D-to-3D axial spine reconstruction, stereotactic 3D navigation, and 6-DOF robotic arm guidance with < 0.5 mm pedicle screw trajectory precision.",
      keywords: [
        "Surgynex Spine Robotics",
        "6-DOF robotic spine guidance",
        "pedicle screw robotic arm",
        "CT-free spine surgical navigation",
        "intraoperative 3D spine navigation",
        "offline spine robotics India",
      ],
      imageAlt: "Surgynex Spine Robotics workstation and 6-DOF robotic arm in the operating room",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Spine Robotics", path: "/products/spine-robotics" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema({
          path: "/products/spine-robotics",
          title: "Surgynex Spine Robotics | 6-DOF Robotic Spine Navigation",
          description: product.description,
          image: HERO_IMAGE_URL,
        }),
        productSchema(product, "/products/spine-robotics", HERO_IMAGE_URL),
      ],
    }),
  component: () => <ProductDetailPage product={product} />,
});
