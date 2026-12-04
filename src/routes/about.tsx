import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Cpu, Lock, ShieldCheck } from "lucide-react";

import { ContactBand } from "@/components/surgynex-site";
import {
  HERO_IMAGE_URL,
  buildPageHead,
  faqSchema,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo";
import { SURGYNEX_FAQS, surgicalRoomImage } from "@/lib/surgynex-data";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      path: "/about",
      title: "About Surgynex & BABELL GROUP | Spine Robotics in Bengaluru",
      description:
        "Surgynex (surgynex.com) by BABELL GROUP is engineered in Bengaluru, India—uniting spine surgical navigation with 6-DOF robotic arm guidance, XVR, Live fluoroscopy, and offline Ed25519 licensing.",
      keywords: [
        "About Surgynex",
        "Surgynex BABELL GROUP",
        "Bengaluru surgical robotics company",
        "Ed25519 offline medical software licensing",
        "Surgynex FAQ",
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema(
          {
            path: "/about",
            title: "About Surgynex & BABELL GROUP | Spine Robotics in Bengaluru",
            description:
              "Surgynex (surgynex.com) by BABELL GROUP is engineered in Bengaluru, India—uniting spine surgical navigation with 6-DOF robotic arm guidance, XVR, Live fluoroscopy, and offline Ed25519 licensing.",
            image: HERO_IMAGE_URL,
          },
          "AboutPage",
        ),
        faqSchema(SURGYNEX_FAQS, "/about"),
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <p className="text-xs font-semibold uppercase text-primary">
            Surgynex · By BABELL GROUP
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight text-foreground sm:text-6xl">
            Indian ingenuity. Global surgical precision.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            We believe advanced spine surgical navigation, 3D axial imaging, and robotic arm
            guidance should work seamlessly with the equipment already inside your operating room—
            operating 100% offline without cloud dependency.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="overflow-hidden border border-border">
            <img
              src={surgicalRoomImage}
              alt="Surgynex spine surgical navigation and robotic arm in operating room"
              className="w-full max-h-[520px] object-cover object-[62%_center]"
            />
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase text-primary">Our philosophy</p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-foreground">
                All possibilities. Zero compromises.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Engineered in Bengaluru, India under{" "}
                <a
                  href="https://babellgroup.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  BABELL GROUP
                </a>
                , <strong>Surgynex</strong> brings our entire clinical hardware and software
                ecosystem under a single flagship brand.
              </p>
              <p>
                Led by our #1 product—<strong>Surgynex Spine Robotics</strong> (Spine Surgical
                Navigation with 6-DOF Robotic Arm Guidance)—and complemented by{" "}
                <strong>Surgynex XVR</strong>, <strong>Surgynex Live</strong>, and{" "}
                <strong>Surgynex DROC</strong>, our platform empowers spine, neurosurgical, and
                orthopedic teams with sub-millimeter precision.
              </p>
              <p>
                Operating suites cannot pause because an external cloud activation server is
                unreachable. Every Surgynex algorithm—from 512³ 2D-to-3D axial spine reconstruction
                to 6-DOF robotic trajectory lock—computes directly on the workstation inside the
                operating room.
              </p>
            </div>
          </div>

          {/* Offline Security & Ed25519 Licensing */}
          <div className="mt-20 grid gap-12 border-t border-border pt-20 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase text-primary">
                Security &amp; Licensing
              </p>
              <h2 className="font-display text-4xl font-medium leading-tight text-foreground">
                Cryptographically node-locked. 100% offline.
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Surgynex verifies workstation licenses mathematically on-device using asymmetric
                Ed25519 cryptographic signatures bound directly to the workstation motherboard,
                CPU, and system UUID.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Zero Cloud Activation</h3>
                    <p className="text-xs text-muted-foreground">
                      No phone-home calls or periodic online checks. Operates indefinitely offline.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Lock className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Hospital Data Sovereignty
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Patient DICOM studies, fluoroscopy cine runs, and 3D spine volumes never
                      leave your hospital LAN.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Cpu className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      Deterministic Local Execution
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      High-throughput neural pose and 3D CBCT engines run locally with zero network
                      latency.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-border bg-card p-6 shadow-md font-mono text-xs">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-semibold text-primary flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5" /> ED25519 ASYMMETRIC LICENSE
                  </span>
                  <span className="text-muted-foreground">STATUS: VALIDATED (OFFLINE)</span>
                </div>
                <pre className="mt-4 overflow-x-auto bg-neutral-950 p-4 text-[11px] leading-relaxed text-neutral-200">
                  <code>{`-----BEGIN SURGYNEX LICENSE-----
{
  "product": "SURGYNEX_SPINE_ROBOTICS_SUITE",
  "domain": "surgynex.com",
  "hwid": "SGX-A8F2-39C1-D47E-8B04",
  "tier": "CLINICAL_PRO_OFFLINE",
  "expiry": "PERPETUAL",
  "modules": ["SPINE_ROBOTICS", "XVR_3D", "LIVE_DSA", "DROC"]
}
-----END SURGYNEX LICENSE-----`}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-20 border-t border-border pt-20">
            <p className="text-xs font-semibold uppercase text-primary">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium text-foreground">
              Everything answered.
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SURGYNEX_FAQS.map((item) => (
                <div key={item.q} className="border border-border bg-card p-6">
                  <h3 className="text-base font-semibold text-foreground">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
