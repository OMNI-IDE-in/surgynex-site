import { Link, useRouterState } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  HardDrive,
  Laptop,
  Lock,
  Mail,
  Menu,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SurgynexBrand, SurgynexMark } from "@/components/surgynex-logo";
import { surgynexProducts } from "@/lib/surgynex-data";

interface ModalContextType {
  openDownloadModal: () => void;
  closeDownloadModal: () => void;
}

const ModalContext = createContext<ModalContextType>({
  openDownloadModal: () => {},
  closeDownloadModal: () => {},
});

export function useSurgynexModals() {
  return useContext(ModalContext);
}

export function SurgynexLayout({ children }: { children: ReactNode }) {
  const [downloadOpen, setDownloadOpen] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        openDownloadModal: () => setDownloadOpen(true),
        closeDownloadModal: () => setDownloadOpen(false),
      }}
    >
      <div id="top" className="min-h-screen flex flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        {downloadOpen && <DownloadModal onClose={() => setDownloadOpen(false)} />}
      </div>
    </ModalContext.Provider>
  );
}

const navLinks = [
  { to: "/products", label: "Products" },
  { to: "/research", label: "Research" },
  { to: "/compatibility", label: "Compatibility" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsDropdown, setProductsDropdown] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="relative mx-auto flex h-17 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label="Surgynex home">
          <SurgynexBrand />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setProductsDropdown(true)}
            onMouseLeave={() => setProductsDropdown(false)}
          >
            <Link
              to="/products"
              className={`inline-flex items-center gap-1 text-sm transition-colors hover:text-foreground py-2 ${
                pathname.startsWith("/products")
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              Products
              <ChevronDown className="size-3.5 opacity-70" />
            </Link>

            {productsDropdown && (
              <div className="absolute left-0 top-full w-80 pt-1 z-50">
                <div className="border border-border bg-background p-2 shadow-lg">
                  {surgynexProducts.map((p) => {
                    const href =
                      p.id === "robotics"
                        ? "/products/spine-robotics"
                        : p.id === "xvr"
                          ? "/products/xvr"
                          : p.id === "live"
                            ? "/products/live"
                            : "/products/droc";
                    return (
                      <Link
                        key={p.id}
                        to={href}
                        onClick={() => setProductsDropdown(false)}
                        className="block p-3 transition-colors hover:bg-secondary"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-foreground">
                            {p.name}
                          </span>
                          <span className="text-[10px] font-medium text-primary">
                            {p.isFlagship ? "Flagship #1" : p.num}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                          {p.short}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {navLinks.slice(1).map((item) => {
            const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm transition-colors hover:text-foreground ${
                  active ? "font-medium text-foreground" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild size="sm" className="rounded-sm px-4">
            <Link to="/contact">
              Request a demonstration
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>

        {menuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-[4.25rem] bottom-0 z-50 flex flex-col justify-between overflow-y-auto bg-background px-6 py-8 lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className="border-b border-border/60 pb-3 text-lg font-medium text-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild size="lg" className="mt-2 h-12 w-full rounded-sm">
                <Link to="/contact" onClick={closeMenu}>
                  Request a demonstration
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground space-y-1.5">
              <p className="font-semibold uppercase tracking-wider text-primary">
                Surgynex · BABELL GROUP
              </p>
              <p>
                <a href="mailto:contact@surgynex.com" className="hover:text-foreground">
                  contact@surgynex.com
                </a>{" "}
                ·{" "}
                <a href="tel:+919845325913" className="hover:text-foreground">
                  +91 98453 25913
                </a>
              </p>
              <p>Bengaluru 560060, Karnataka, India</p>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}

function SiteFooter() {
  const { openDownloadModal } = useSurgynexModals();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 pb-12 border-b border-border md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link to="/" className="inline-block">
              <SurgynexBrand />
            </Link>
            <p className="text-xs leading-relaxed text-muted-foreground max-w-xs">
              Spine surgical navigation with robotic arm guidance, 3D XVR registration, 30 FPS
              live fluoroscopy, and multi-brand digital radiography. Engineered in Bengaluru,
              India under BABELL GROUP.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/products/spine-robotics"
                  className="transition-colors hover:text-foreground"
                >
                  Surgynex Spine Robotics (#1)
                </Link>
              </li>
              <li>
                <Link to="/products/xvr" className="transition-colors hover:text-foreground">
                  Surgynex XVR Navigation
                </Link>
              </li>
              <li>
                <Link to="/products/live" className="transition-colors hover:text-foreground">
                  Surgynex Live Fluoroscopy
                </Link>
              </li>
              <li>
                <Link to="/products/droc" className="transition-colors hover:text-foreground">
                  Surgynex DROC Acquisition
                </Link>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={openDownloadModal}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Download Workstation Installers &rarr;
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Research &amp; Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/research/omnispine"
                  className="transition-colors hover:text-foreground"
                >
                  SurgynexSpine™ Axial 3D Engine
                </Link>
              </li>
              <li>
                <Link
                  to="/research/omnicbct"
                  className="transition-colors hover:text-foreground"
                >
                  SurgynexCBCT™ 3D Spine Engine
                </Link>
              </li>
              <li>
                <Link to="/research/v7" className="transition-colors hover:text-foreground">
                  ClearView &amp; TrueTissue V7
                </Link>
              </li>
              <li>
                <Link to="/compatibility" className="transition-colors hover:text-foreground">
                  Hardware Compatibility
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-foreground">
                  About Surgynex
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:contact@surgynex.com"
                  className="transition-colors hover:text-foreground"
                >
                  contact@surgynex.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919845325913"
                  className="transition-colors hover:text-foreground"
                >
                  +91 98453 25913
                </a>
              </li>
              <li>
                <a
                  href="https://babellgroup.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  BABELL GROUP
                </a>
              </li>
              <li className="text-xs text-muted-foreground pt-1">
                B-Block, Devgere, Kumbalagodu, Kengeri
                <br />
                Bengaluru 560060, Karnataka, India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Featured &amp; Verified Launches
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.producthunt.com/products/surgynex?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-surgynex"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-opacity hover:opacity-85"
            >
              <img
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1343681&theme=light&t=1796403182639"
                alt="Surgynex - India's 1st offline 3D spine navigation & surgical robot | Product Hunt"
                width={250}
                height={54}
                loading="lazy"
                className="h-8 w-auto"
              />
            </a>
            <a
              href="https://launchbuff.com/products/surgynex-ikj6rx"
              target="_blank"
              rel="noopener noreferrer"
              title="Featured on LaunchBuff"
              className="inline-block transition-opacity hover:opacity-85"
            >
              <img
                src="https://launchbuff.com/badge-featured-light.svg"
                alt="Featured on LaunchBuff"
                width={256}
                height={80}
                loading="lazy"
                className="h-8 w-auto"
              />
            </a>
            <a
              href="https://programmerneeds.com/tools/surgynex?utm_source=maker-site&utm_medium=badge&utm_campaign=surgynex"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-block transition-opacity hover:opacity-85"
            >
              <img
                src="https://programmerneeds.com/api/badge/surgynex?v=10"
                alt="Find Surgynex on ProgrammerNeeds"
                width={220}
                height={54}
                loading="lazy"
                className="h-8 w-auto"
              />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} SURGYNEX · A BABELL GROUP Company.</p>
          <p>Spine surgical navigation with robotic arm guidance.</p>
          <a href="#top" className="transition-colors hover:text-foreground">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

export function ContactBand() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 sm:flex-row sm:items-end sm:justify-between lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase text-primary-foreground/75">
            Surgynex · Spine navigation
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl">
            A new perspective on spine navigation.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80">
            Connect with our team to explore the platform and its operating-room workflow.
          </p>
        </div>
        <Button asChild size="lg" variant="secondary" className="h-12 rounded-sm px-6">
          <Link to="/contact">
            Speak with our team
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function DownloadModal({ onClose }: { onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const ua = navigator.userAgent.toLowerCase();
      const mobileUa = /iphone|ipad|ipod|android|mobile|blackberry|iemobile|opera mini/i.test(ua);
      setIsMobile(mobileUa || window.innerWidth < 768);
    };
    check();
    window.addEventListener("resize", check);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("resize", check);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const downloadable = surgynexProducts.filter((p) => p.download);
  const linksText = downloadable
    .map((p) => `${p.name} (${p.filename}, ${p.fileSize}):\n${p.download}`)
    .join("\n\n");

  const emailHref = `mailto:?subject=${encodeURIComponent(
    "Surgynex Workstation Installers (Windows 10/11 64-bit)"
  )}&body=${encodeURIComponent(
    `Open this email on your Windows 10/11 laptop or hospital workstation to download the Surgynex offline installers:\n\n${linksText}\n\n— SURGYNEX (https://surgynex.com)`
  )}`;

  const copyLinks = async () => {
    try {
      await navigator.clipboard.writeText(linksText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90svh] w-full max-w-xl flex-col overflow-hidden border border-border bg-background shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border bg-background px-5 py-4 sm:px-8 sm:py-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
              Official Workstation Releases
            </p>
            <h3 className="mt-1 font-display text-2xl font-medium text-foreground sm:text-3xl">
              Surgynex Software Suite
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-muted-foreground hover:text-foreground cursor-pointer"
            aria-label="Close modal"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Self-contained offline Windows 10/11 64-bit installers with Ed25519 node-locked
            licensing.
          </p>

          {/* Big-Tech Mobile / Non-Desktop Notice */}
          {isMobile && (
            <div className="mt-4 border border-primary/25 bg-secondary/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <Laptop className="size-4 shrink-0" />
                <span>Desktop or Laptop Required</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Surgynex installers run on Windows 10/11 64-bit laptops and hospital PC
                workstations. Send the download links to your computer to install.
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <Button asChild size="sm" className="w-full rounded-sm sm:w-auto">
                  <a href={emailHref}>
                    <Mail className="size-3.5" />
                    Email links to my computer
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={copyLinks}
                  className="w-full rounded-sm sm:w-auto"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-primary" /> Copied all links
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" /> Copy installer links
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          <div className="mt-5 space-y-3">
            {surgynexProducts.map((p) => (
              <div
                key={p.id}
                className="flex flex-col justify-between gap-3 border border-border bg-card p-4 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{p.name}</span>
                    <span className="bg-secondary px-2 py-0.5 text-[10px] font-medium text-primary">
                      {p.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{p.subtitle}</p>
                  {p.filename && (
                    <p className="mt-1 break-all font-mono text-[11px] text-muted-foreground">
                      {p.filename} · {p.fileSize}
                    </p>
                  )}
                </div>

                {p.download ? (
                  <Button asChild size="sm" className="w-full shrink-0 rounded-sm sm:w-auto">
                    <a href={p.download} download>
                      <Download className="size-3.5" />
                      Download
                    </a>
                  </Button>
                ) : (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-full shrink-0 rounded-sm sm:w-auto"
                  >
                    <Link to="/contact" onClick={onClose}>
                      Request Demo
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background px-5 py-3.5 text-xs text-muted-foreground sm:px-8 sm:py-4">
          <button
            type="button"
            onClick={copyLinks}
            className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-primary" /> Copied installer links
              </>
            ) : (
              <>
                <Copy className="size-3.5" /> Copy installer links
              </>
            )}
          </button>
          <span className="text-[11px]">Windows 10 / 11 (64-bit) · 100% Offline</span>
        </div>
      </div>
    </div>
  );
}
