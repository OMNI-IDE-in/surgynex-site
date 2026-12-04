import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Hello Surgynex team,\n\nI would like to inquire about ${data.get("product")}.\n\nName: ${data.get("name")}\nWork Email: ${data.get("email")}\nHospital / Organization: ${data.get("organization")}\n\nRequirements / Questions:\n${data.get("message")}\n\nBest regards,\n${data.get("name")}`;
    setDraft(body);
  }

  return (
    <>
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <p className="text-xs font-semibold uppercase text-primary">
            Demonstrations &amp; Licensing
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight text-foreground sm:text-6xl">
            Speak with our engineering team.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Connect directly with the Surgynex team in Bengaluru to schedule a clinical
            demonstration, discuss C-arm and detector compatibility, or deploy our offline
            workstation software.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="font-display text-3xl font-medium text-foreground">
                  Direct access. Zero intermediaries.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Talk directly with our spine navigation and medical imaging engineers.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <Mail className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold uppercase text-muted-foreground">
                      Email
                    </div>
                    <a
                      href="mailto:contact@surgynex.com"
                      className="text-sm font-medium text-foreground hover:text-primary"
                    >
                      contact@surgynex.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold uppercase text-muted-foreground">
                      Phone (Worldwide)
                    </div>
                    <a
                      href="tel:+919845325913"
                      className="text-sm font-medium text-foreground hover:text-primary"
                    >
                      +91 98453 25913
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold uppercase text-muted-foreground">
                      Development Headquarters
                    </div>
                    <p className="text-sm text-foreground">
                      B-Block, Devgere, Kumbalagodu, Kengeri
                      <br />
                      Bengaluru 560060, Karnataka, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-border bg-secondary/40 p-6">
                <h3 className="text-sm font-semibold text-foreground">
                  Looking for workstation installers?
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Download our offline Windows 10/11 installers directly.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={openDownloadModal}
                  className="mt-4 rounded-sm"
                >
                  <Download className="size-3.5 text-primary" />
                  Download Workstation Installers
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {draft ? (
                <div className="border border-border bg-card p-8">
                  <Check className="size-8 text-primary" />
                  <h2 className="mt-4 font-display text-3xl font-medium text-foreground">
                    Your inquiry is ready.
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Click below to launch your email client, or copy the message text.
                  </p>
                  <pre className="mt-5 overflow-x-auto border border-border bg-secondary/40 p-4 text-xs text-foreground whitespace-pre-wrap">
                    {draft}
                  </pre>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild className="rounded-sm">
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
                      variant="outline"
                      className="rounded-sm"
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
                      className="rounded-sm"
                      onClick={() => setDraft(null)}
                    >
                      Edit
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={submit}
                  className="border border-border bg-card p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Your Full Name
                      <input
                        required
                        name="name"
                        placeholder="Dr. Jane Smith"
                        className="mt-2 w-full border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-foreground focus:border-primary focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Work Email
                      <input
                        required
                        type="email"
                        name="email"
                        placeholder="doctor@hospital.org"
                        className="mt-2 w-full border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-foreground focus:border-primary focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Hospital / Organization
                    <input
                      required
                      name="organization"
                      placeholder="Hospital / Spine Surgery Department"
                      className="mt-2 w-full border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Product Interest
                    <select
                      name="product"
                      defaultValue={product || surgynexProducts[0]!.name}
                      className="mt-2 w-full border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-foreground focus:border-primary focus:outline-none"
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

                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Requirements &amp; Existing Equipment
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Specify your C-arm models (Siemens, GE, Philips, Ziehm), flat-panel detector models, or spine navigation requirements..."
                      className="mt-2 w-full border border-border bg-background px-3.5 py-2.5 text-sm font-normal text-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <Button type="submit" size="lg" className="w-full rounded-sm">
                    Request a demonstration
                    <ArrowUpRight className="size-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
