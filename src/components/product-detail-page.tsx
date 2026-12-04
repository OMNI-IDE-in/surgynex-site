import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  HardDrive,
  Laptop,
  Lock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactBand } from "@/components/surgynex-site";
import {
  type SurgynexProduct,
  flfsStitchProofImg,
  spineProofImg,
  spineVisualImage,
  workstationImg,
} from "@/lib/surgynex-data";

export function ProductDetailPage({ product }: { product: SurgynexProduct }) {
  return (
    <>
      {/* Editorial Product Hero */}
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            All products
          </Link>

          <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase text-primary">{product.category}</p>
              <h1 className="mt-4 font-display text-5xl font-medium leading-none text-foreground sm:text-6xl">
                {product.name}
              </h1>
              <p className="mt-4 font-display text-2xl leading-snug text-foreground sm:text-3xl">
                {product.short}
              </p>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild size="lg" className="h-12 rounded-sm px-6">
                  <Link to="/contact" search={{ product: product.name }}>
                    Request a demonstration
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>

                {product.download && (
                  <Button asChild variant="outline" size="lg" className="h-12 rounded-sm px-6">
                    <a href={product.download} download>
                      <Download className="size-4 text-primary" />
                      Download {product.filename}
                    </a>
                  </Button>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Laptop className="size-3.5 text-primary" /> Windows 10/11 64-bit
                </span>
                {product.fileSize && (
                  <span className="flex items-center gap-1.5">
                    <HardDrive className="size-3.5 text-primary" /> {product.fileSize}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Lock className="size-3.5 text-primary" /> 100% Offline Ed25519
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-border bg-foreground shadow-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {product.keyMetrics.map((m) => (
              <div key={m.label} className="border-l border-primary pl-5">
                <div className="font-display text-3xl font-medium text-primary sm:text-4xl">
                  {m.value}
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-foreground">
                  {m.label}
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">{m.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities & Highlights */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase text-primary">Architecture</p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-foreground">
                Engineered for the operating room.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {product.subtitle}
              </p>

              <ul className="mt-8 space-y-3">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid gap-6">
              {product.features.map((feat, idx) => (
                <div key={feat.title} className="border border-border bg-card p-8">
                  <span className="font-display text-2xl text-primary">0{idx + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Flagship Spine Robotics Additional 3D Visualization Showcase */}
          {product.id === "robotics" && (
            <div className="mt-20 border-t border-border pt-20">
              <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                <div className="overflow-hidden border border-border bg-[#07111A] p-4">
                  <img
                    src={spineVisualImage}
                    alt="3D Translucent Pedicle Screw Trajectory Guidance"
                    className="w-full h-96 object-contain"
                  />
                </div>
                <div className="overflow-hidden border border-border bg-black p-4">
                  <img
                    src={workstationImg}
                    alt="Surgynex Multi-Planar Reconstruction Workstation"
                    className="w-full h-96 object-contain"
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
                <span>
                  Left: Translucent 3D lumbar pedicle screw trajectory planning from 2D C-arm X-rays
                </span>
                <Link
                  to="/research/omnispine"
                  className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
                >
                  Inspect SurgynexSpine™ 3D Research Proofs <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* DROC 1-to-1 Clinical Image Quality Benchmark Proofs */}
          {product.id === "droc" && (
            <div className="mt-20 space-y-12 border-t border-border pt-20">
              <div>
                <p className="text-xs font-semibold uppercase text-primary">
                  1-to-1 Clinical Image Quality Benchmark
                </p>
                <h2 className="mt-3 font-display text-4xl font-medium text-foreground">
                  Symphony™ v3.0 Multi-Scale Processing &amp; FLFS Auto-Stitching
                </h2>
              </div>

              <div className="border border-border bg-card overflow-hidden">
                <div className="border-b border-border bg-secondary px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-foreground">
                    IEC 62220-1 Verification · Spine with High-Contrast Metal Implants
                  </span>
                  <span className="font-medium text-primary">
                    35.2% → 0.02% Step-Edge Halo Overshoot (-72.3% Quantum Mottle · +78% CNR)
                  </span>
                </div>
                <div className="bg-neutral-950 p-4 flex justify-center">
                  <img
                    src={spineProofImg}
                    alt="Standard Legacy DR vs Surgynex Symphony v3.0 on Spine with Metal Implants"
                    className="max-w-5xl w-full h-auto object-contain"
                  />
                </div>
              </div>

              <div className="border border-border bg-card overflow-hidden">
                <div className="border-b border-border bg-secondary px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-foreground">
                    Full-Spine &amp; Long-Leg (FLFS) Panoramic Auto-Stitching Engine
                  </span>
                  <span className="font-medium text-primary">
                    Zero Visible Seam · Native Scoliosis Cobb &amp; Leg-Length Tools
                  </span>
                </div>
                <div className="bg-neutral-950 p-4 flex justify-center">
                  <img
                    src={flfsStitchProofImg}
                    alt="Full-Spine FLFS Panoramic Auto-Stitching 3-segment radiographic registration"
                    className="max-w-5xl w-full h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Technical Specifications */}
          <div className="mt-20 border border-border bg-secondary/40 p-8 sm:p-10">
            <h3 className="font-display text-3xl font-medium text-foreground">
              Technical Specifications
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="border-b border-border/70 py-3">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {key}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-foreground">{val}</span>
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
