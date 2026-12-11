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
      <section className="border-b border-[#121317]/[0.08] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-16 sm:px-8 lg:px-12 lg:pt-36 lg:pb-24">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F0F1F5] px-3.5 py-1.5 text-xs font-[480] tracking-[0.04em] text-[#45474D]">
            <span className="size-1.5 rounded-full bg-[#216E39]" aria-hidden="true" />
            Surgynex · By BABELL GROUP
          </div>
          <h1 className="mt-5 max-w-3xl font-display-section text-[clamp(2.35rem,5vw,4.25rem)] font-[450] leading-[1.04] tracking-[-0.03em] text-[#121317]">
            Indian ingenuity. Global surgical precision.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#45474D] sm:text-lg">
            We believe advanced spine surgical navigation, 3D axial imaging, and robotic arm
            guidance should work seamlessly with the equipment already inside your operating room—
            operating 100% offline without cloud dependency.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="overflow-hidden rounded-[24px] border border-[#121317]/[0.08] bg-[#F8F9FC] sm:rounded-[32px]">
            <img
              src={surgicalRoomImage}
              alt="Surgynex spine surgical navigation and robotic arm in operating room"
              className="w-full max-h-[540px] object-cover object-[62%_center]"
            />
          </div>

          <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
                Our philosophy
              </p>
              <h2 className="mt-3 font-display-section text-[clamp(1.85rem,3.5vw,2.75rem)] font-[450] leading-[1.1] tracking-[-0.025em] text-[#121317]">
                All possibilities. Zero compromises.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#45474D]">
              <p>
                Engineered in Bengaluru, India under{" "}
                <a
                  href="https://babellgroup.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#121317] underline decoration-[#121317]/30 underline-offset-4 hover:decoration-[#121317]"
                >
                  BABELL GROUP
                </a>
                , <strong className="font-[500] text-[#121317]">Surgynex</strong> brings our entire
                clinical hardware and software ecosystem under a single flagship brand.
              </p>
              <p>
                Led by our #1 product—
                <strong className="font-[500] text-[#121317]">Surgynex Spine Robotics</strong>{" "}
                (Spine Surgical Navigation with 6-DOF Robotic Arm Guidance)—and complemented by{" "}
                <strong className="font-[500] text-[#121317]">Surgynex XVR</strong>,{" "}
                <strong className="font-[500] text-[#121317]">Surgynex Live</strong>, and{" "}
                <strong className="font-[500] text-[#121317]">Surgynex DROC</strong>, our platform
                empowers spine, neurosurgical, and orthopedic teams with sub-millimeter precision.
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
          <div className="mt-20 grid gap-12 border-t border-[#121317]/[0.08] pt-20 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
                Security &amp; Licensing
              </p>
              <h2 className="font-display-section text-[clamp(1.85rem,3.5vw,2.75rem)] font-[450] leading-[1.1] tracking-[-0.025em] text-[#121317]">
                Cryptographically node-locked. 100% offline.
              </h2>
              <p className="text-base leading-relaxed text-[#45474D]">
                Surgynex verifies workstation licenses mathematically on-device using asymmetric
                Ed25519 cryptographic signatures bound directly to the workstation motherboard,
                CPU, and system UUID.
              </p>

              <div className="grid gap-4 pt-2">
                <div className="flex items-start gap-3.5 rounded-[20px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white border border-[#121317]/[0.08] text-[#216E39]">
                    <ShieldCheck className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#121317]">Zero Cloud Activation</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#45474D]">
                      No phone-home calls or periodic online checks. Operates indefinitely offline.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-[20px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white border border-[#121317]/[0.08] text-[#216E39]">
                    <Lock className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#121317]">
                      Hospital Data Sovereignty
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#45474D]">
                      Patient DICOM studies, fluoroscopy cine runs, and 3D spine volumes never
                      leave your hospital LAN.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-[20px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white border border-[#121317]/[0.08] text-[#216E39]">
                    <Cpu className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[#121317]">
                      Deterministic Local Execution
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#45474D]">
                      High-throughput neural pose and 3D CBCT engines run locally with zero network
                      latency.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="overflow-hidden rounded-[24px] bg-[#0B0C10] p-6 text-white shadow-[0_24px_60px_-15px_rgba(11,12,16,0.28)] sm:rounded-[28px] sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 font-mono text-[11px]">
                  <span className="flex items-center gap-1.5 font-medium text-emerald-400">
                    <CheckCircle2 className="size-3.5" /> ED25519 ASYMMETRIC LICENSE
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-white/75">
                    STATUS: VALIDATED (OFFLINE)
                  </span>
                </div>
                <pre className="mt-4 overflow-x-auto rounded-2xl bg-black/50 p-4 font-mono text-[11px] leading-relaxed text-zinc-200 whitespace-pre-wrap break-words border border-white/[0.06]">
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
          <div className="mt-20 border-t border-[#121317]/[0.08] pt-20">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#216E39]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display-section text-[clamp(1.85rem,3.5vw,2.75rem)] font-[450] tracking-[-0.025em] text-[#121317]">
              Everything answered.
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {SURGYNEX_FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-[24px] border border-[#121317]/[0.08] bg-[#F8F9FC] p-6 sm:p-7"
                >
                  <h3 className="text-base font-medium text-[#121317]">{item.q}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#45474D]">{item.a}</p>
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
