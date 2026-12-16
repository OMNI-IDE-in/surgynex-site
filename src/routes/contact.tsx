import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Download, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSurgynexModals } from "@/components/surgynex-site";
import {
  buildPageHead,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo";
import { surgynexProducts } from "@/lib/surgynex-data";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { product?: string } =>
    typeof s["product"] === "string" ? { product: s["product"] } : {},
  head: () =>
    buildPageHead({
      path: "/contact",
      title: "Contact Surgynex | Clinical Demonstration & Offline Licensing",
      description:
        "Connect directly with the Surgynex spine navigation and robotics engineering team in Bengaluru, India to schedule a clinical demo, verify C-arm compatibility, or license offline workstations.",
      keywords: [
        "Contact Surgynex",
        "Surgynex Bengaluru",
        "request spine robotics demonstration",
        "Surgynex workstation licensing",
        "download Surgynex installer",
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ],
      jsonLd: [
        organizationSchema(),
        webPageSchema(
          {
            path: "/contact",
            title: "Contact Surgynex | Clinical Demonstration & Offline Licensing",
            description:
              "Connect directly with the Surgynex spine navigation and robotics engineering team in Bengaluru, India to schedule a clinical demo, verify C-arm compatibility, or license offline workstations.",
          },
          "ContactPage",
        ),
      ],
    }),
  component: ContactPage,
});

function ContactPage() {
  const { product } = Route.useSearch();
  const { openDownloadModal } = useSurgynexModals();
  const [selectedProduct, setSelectedProduct] = useState<string>(
    product || surgynexProducts[0]!.name,
  );
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedProduct(product);
      return;
    }
    const rawHash = window.location.hash;
    if (rawHash.startsWith("#product=")) {
      try {
        setSelectedProduct(decodeURIComponent(rawHash.slice("#product=".length)));
      } catch {
        // ignore malformed hash
      }
    }
  }, [product]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Hello Surgynex team,\n\nI would like to inquire about ${data.get("product")}.\n\nName: ${data.get("name")}\nWork Email: ${data.get("email")}\nHospital / Organization: ${data.get("organization")}\n\nRequirements / Questions:\n${data.get("message")}\n\nBest regards,\n${data.get("name")}`;
    setDraft(body);
  }

  return (
    <>
      <section className="border-b border-[#212226]/[0.06] bg-white">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-10 lg:py-24">
          <span className="inline-flex rounded-full bg-[#F0F1F5] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#45474D]">
            Demonstrations &amp; Licensing
          </span>
          <h1 className="mt-5 max-w-2xl font-display-hero text-[40px] leading-[1.04] text-[#121317] sm:text-[58px]">
            Speak with our engineering team.
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#45474D] sm:text-[17.5px]">
            Connect directly with the Surgynex team in Bengaluru to schedule a clinical
            demonstration, discuss C-arm and detector compatibility, or deploy our offline
            workstation software.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h2 className="font-display-section text-[30px] text-[#121317] sm:text-[34px]">
                  Direct access. Zero intermediaries.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#45474D]">
                  Talk directly with our spine navigation and medical imaging engineers.
                </p>
              </div>

              <div className="divide-y divide-[#212226]/[0.06] border-y border-[#212226]/[0.06]">
                <div className="flex items-start gap-3.5 py-4">
                  <Mail className="mt-0.5 size-5 shrink-0 text-[#121317]" />
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                      Email
                    </div>
                    <a
                      href="mailto:contact@surgynex.com"
                      className="text-sm font-medium text-[#121317] hover:underline"
                    >
                      contact@surgynex.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-[#121317]" />
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                      Phone (Worldwide)
                    </div>
                    <a
                      href="tel:+919845325913"
                      className="text-sm font-medium text-[#121317] hover:underline"
                    >
                      +91 98453 25913
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-[#121317]" />
                  <div>
                    <div className="text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                      Development Headquarters
                    </div>
                    <p className="text-sm text-[#121317]">
                      B-Block, Devgere, Kumbalagodu, Kengeri
                      <br />
                      Bengaluru 560060, Karnataka, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-6">
                <h3 className="text-sm font-medium text-[#121317]">
                  Looking for workstation installers?
                </h3>
                <p className="mt-1 text-xs text-[#45474D]">
                  Download our offline Windows 10/11 installers directly.
                </p>
                <button
                  type="button"
                  onClick={openDownloadModal}
                  className="mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-[#212226]/[0.08] bg-white px-5 text-xs font-medium text-[#121317] transition-colors hover:bg-[#F0F1F5] cursor-pointer"
                >
                  <Download className="size-3.5" />
                  Download Workstation Installers
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {draft ? (
                <div className="rounded-[28px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-8">
                  <Check className="size-8 text-[#216E39]" />
                  <h2 className="mt-4 font-display-section text-3xl text-[#121317]">
                    Your inquiry is ready.
                  </h2>
                  <p className="mt-2 text-sm text-[#45474D]">
                    Click below to launch your email client, or copy the message text.
                  </p>
                  <pre className="mt-5 overflow-x-auto whitespace-pre-wrap break-words rounded-2xl border border-[#212226]/[0.08] bg-white p-4 text-xs text-[#121317]">
                    {draft}
                  </pre>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild className="h-11 rounded-full px-6">
                      <a
                        href={`mailto:contact@surgynex.com?subject=${encodeURIComponent(
                          "Surgynex Demonstration & Licensing Inquiry"
                        )}&body=${encodeURIComponent(draft)}`}
                      >
                        Open Email Client
                        <ArrowUpRight className="size-4" />
                      </a>
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      className="h-11 rounded-full px-6"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(draft);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                        } catch {
                          setCopied(false);
                        }
                      }}
                    >
                      {copied ? "Copied to clipboard" : "Copy message"}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      className="h-11 rounded-full px-5"
                      onClick={() => setDraft(null)}
                    >
                      Edit
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={submit}
                  className="space-y-5 rounded-[28px] border border-[#212226]/[0.06] bg-[#F8F9FC] p-7 sm:p-9"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                      Your Full Name
                      <input
                        required
                        name="name"
                        placeholder="Dr. Jane Smith"
                        className="mt-2 w-full rounded-2xl border border-[#212226]/[0.12] bg-white px-4 py-3 text-sm font-normal text-[#121317] focus:border-[#121317] focus:outline-none"
                      />
                    </label>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                      Work Email
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="doctor@hospital.org"
                        className="mt-2 w-full rounded-2xl border border-[#212226]/[0.12] bg-white px-4 py-3 text-sm font-normal text-[#121317] focus:border-[#121317] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                    Hospital / Organization
                    <input
                      required
                      name="organization"
                      placeholder="Hospital / Spine Surgery Department"
                      className="mt-2 w-full rounded-2xl border border-[#212226]/[0.12] bg-white px-4 py-3 text-sm font-normal text-[#121317] focus:border-[#121317] focus:outline-none"
                    />
                  </label>

                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                    Product Interest
                    <select
                      name="product"
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-[#212226]/[0.12] bg-white px-4 py-3 text-sm font-normal text-[#121317] focus:border-[#121317] focus:outline-none"
                    >
                      {surgynexProducts.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name} — {p.category}
                        </option>
                      ))}
                      <option value="SurgynexSpine Axial Engine Evaluation">
                        SurgynexSpine™ Axial &amp; 3D Engine — 48-Hour Blind Proof
                      </option>
                      <option value="SurgynexCBCT 3D Engine Evaluation">
                        SurgynexCBCT™ 3D Spine Engine — 48-Hour Blind OEM Proof
                      </option>
                      <option value="ClearView V7 36-Case Dataset">
                        ClearView &amp; TrueTissue V7 — 36-Case Dataset
                      </option>
                      <option value="Complete Surgynex Suite">
                        Complete Surgynex Platform Suite
                      </option>
                    </select>
                  </label>

                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                    Requirements &amp; Existing Equipment
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Specify your C-arm models (Siemens, GE, Philips, Ziehm), flat-panel detector models, or spine navigation requirements..."
                      className="mt-2 w-full rounded-2xl border border-[#212226]/[0.12] bg-white px-4 py-3 text-sm font-normal text-[#121317] focus:border-[#121317] focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#121317] px-7 text-[15px] font-[450] text-white transition-colors hover:bg-[#2F3034] cursor-pointer"
                  >
                    Request a demonstration
                    <ArrowUpRight className="size-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
