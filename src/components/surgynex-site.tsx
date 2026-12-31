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

import { AmbientParticleField } from "@/components/ambient-particle-field";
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
      <div id="top" className="min-h-screen flex flex-col bg-white text-[#121317]">
        <AnnouncementBar />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        {downloadOpen && <DownloadModal onClose={() => setDownloadOpen(false)} />}
      </div>
    </ModalContext.Provider>
  );
}

function AnnouncementBar() {
  return (
    <div className="h-9 bg-[#F8F9FA] text-[#121317] border-b border-[#121317]/[0.08] px-3 sm:px-4 flex items-center justify-center">
      <Link
        to="/products/spine-robotics/"
        className="mx-auto flex w-full max-w-[1320px] items-center justify-center gap-2 overflow-hidden whitespace-nowrap text-xs sm:text-[12.5px] group"
      >
        <span className="inline-flex shrink-0 items-center rounded-full bg-[#121317] px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.06em] text-white">
          Flagship
        </span>
        <span className="truncate text-[11.5px] font-[450] text-[#45474D] sm:hidden">
          Spine Robotics · Offline 6-DOF
        </span>
        <span className="hidden truncate text-[#45474D] sm:inline">
          Surgynex Spine Robotics · CT-free 2D-to-3D navigation &amp; 6-DOF guidance, 100% offline.
        </span>
        <span className="hidden font-medium text-[#121317] group-hover:underline sm:inline">
          Details
        </span>
        <ArrowRight
          className="size-3 shrink-0 text-[#121317] transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}

const navLinks = [
  { to: "/products/", label: "Products" },
  { to: "/research/", label: "Research" },
  { to: "/compatibility/", label: "Compatibility" },
  { to: "/about/", label: "About" },
  { to: "/contact/", label: "Contact" },
] as const;

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsDropdown, setProductsDropdown] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { openDownloadModal } = useSurgynexModals();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-[56px] sm:h-[60px] border-b border-[#212226]/[0.06] bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-4 sm:px-8">
          <Link to="/" className="flex items-center" aria-label="Surgynex home">
            <SurgynexBrand />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setProductsDropdown(true)}
              onMouseLeave={() => setProductsDropdown(false)}
            >
              <Link
                to="/products/"
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[14.5px] font-[450] transition-colors ${
                  pathname.startsWith("/products")
                    ? "bg-[#F0F1F5] text-[#121317]"
                    : "text-[#45474D] hover:bg-[#B7BFD9]/20 hover:text-[#121317]"
                }`}
              >
                Products
                <ChevronDown className="size-3.5 opacity-70" />
              </Link>

              {productsDropdown && (
                <div className="absolute left-0 top-full z-50 w-80 pt-2">
                  <div className="rounded-[24px] border border-[#212226]/[0.08] bg-white p-2 shadow-xl">
                    {surgynexProducts.map((p) => {
                      const href =
                        p.id === "robotics"
                          ? "/products/spine-robotics/"
                          : p.id === "xvr"
                            ? "/products/xvr/"
                            : p.id === "live"
                              ? "/products/live/"
                              : "/products/droc/";
                      return (
                        <Link
                          key={p.id}
                          to={href}
                          onClick={() => setProductsDropdown(false)}
                          className="block rounded-2xl p-3 transition-colors hover:bg-[#F8F9FC]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13px] font-medium text-[#121317]">
                              {p.name}
                            </span>
                            <span className="rounded-full bg-[#F0F1F5] px-2 py-0.5 text-[10px] font-medium text-[#45474D]">
                              {p.isFlagship ? "Flagship #1" : p.num}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#45474D] line-clamp-1">{p.short}</p>
                        </Link>
                      );
                    })}
                    <a
                      href="https://lab.surgynex.com/"
                      target="_blank"
                      rel="noopener"
                      className="mt-1 block rounded-2xl border-t border-[#212226]/[0.06] p-3 transition-colors hover:bg-[#F8F9FC]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-medium text-[#121317]">
                          Surgynex Lab
                        </span>
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#216E39]/10 px-2 py-0.5 text-[10px] font-medium text-[#216E39]">
                          Cloud LIMS
                          <ArrowUpRight className="size-2.5" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#45474D] line-clamp-1">
                        Diagnostics you can sign your name to.
                      </p>
                    </a>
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
                  className={`rounded-full px-3.5 py-1.5 text-[14.5px] font-[450] transition-colors ${
                    active
                      ? "bg-[#F0F1F5] text-[#121317]"
                      : "text-[#45474D] hover:bg-[#B7BFD9]/20 hover:text-[#121317]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={openDownloadModal}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#212226]/[0.06] bg-[#F0F1F5] px-4 text-[13.5px] font-[450] text-[#121317] transition-colors hover:bg-[#E6EAF0] cursor-pointer"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Installers
            </button>
            <Link
              to="/contact/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#121317] px-5 text-[13.5px] font-[450] text-white transition-colors hover:bg-[#2F3034]"
            >
              Request a demo
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full bg-[#F0F1F5] text-[#121317] transition-colors hover:bg-[#E6EAF0] lg:hidden cursor-pointer"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Full-Viewport Opaque Portal Mobile Drawer */}
      {menuOpen ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden">
          <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-[#212226]/[0.06] px-5">
            <Link to="/" onClick={closeMenu} className="flex items-center" aria-label="Surgynex home">
              <SurgynexBrand />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation"
              className="inline-flex size-9 items-center justify-center rounded-full bg-[#F0F1F5] text-[#121317] cursor-pointer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className="flex items-center justify-between border-b border-[#212226]/[0.06] py-4 font-display text-[22px] font-[450] text-[#121317]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="size-4 text-[#6B7280]" aria-hidden="true" />
                </Link>
              ))}

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/contact/"
                  onClick={closeMenu}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#121317] px-7 text-[15.5px] font-[450] text-white transition-colors hover:bg-[#2F3034]"
                >
                  Request a demonstration
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    openDownloadModal();
                  }}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#212226]/[0.06] bg-[#F0F1F5] px-7 text-[15.5px] font-[450] text-[#121317] transition-colors hover:bg-[#E6EAF0] cursor-pointer"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Workstation Installers
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-[#212226]/[0.06] pt-6 text-xs text-[#6B7280] space-y-1.5">
              <p className="font-medium uppercase tracking-[0.08em] text-[#121317]">
                Surgynex · BABELL GROUP
              </p>
              <p>
                <a href="mailto:contact@surgynex.com" className="hover:text-[#121317]">
                  contact@surgynex.com
                </a>{" "}
                ·{" "}
                <a href="tel:+919845325913" className="hover:text-[#121317]">
                  +91 98453 25913
                </a>
              </p>
              <p>Bengaluru 560060, Karnataka, India</p>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}

function SiteFooter() {
  const { openDownloadModal } = useSurgynexModals();

  return (
    <footer className="border-t border-[#212226]/[0.06] bg-white">
      <div className="mx-auto max-w-[1320px] px-6 pt-16 pb-10 lg:px-10">
        <div className="grid grid-cols-1 gap-10 pb-12 border-b border-[#212226]/[0.06] md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link to="/" className="inline-block">
              <SurgynexBrand />
            </Link>
            <p className="text-[14px] leading-relaxed text-[#45474D] max-w-xs">
              Spine surgical navigation with 6-DOF robotic arm guidance, 3D XVR registration, 30
              FPS live fluoroscopy, and multi-brand digital radiography. Engineered in Bengaluru,
              India under BABELL GROUP.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-8 lg:col-span-8">
            <div>
              <h3 className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#121317]">
                Products
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#45474D]">
                <li>
                  <Link
                    to="/products/spine-robotics/"
                    className="transition-colors hover:text-[#121317]"
                  >
                    Spine Robotics (#1)
                  </Link>
                </li>
                <li>
                  <Link to="/products/xvr/" className="transition-colors hover:text-[#121317]">
                    Surgynex XVR
                  </Link>
                </li>
                <li>
                  <Link to="/products/live/" className="transition-colors hover:text-[#121317]">
                    Surgynex Live
                  </Link>
                </li>
                <li>
                  <Link to="/products/droc/" className="transition-colors hover:text-[#121317]">
                    Surgynex DROC
                  </Link>
                </li>
                <li>
                  <a
                    href="https://lab.surgynex.com/"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#121317]"
                  >
                    Surgynex Lab
                    <ArrowUpRight className="size-3 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#121317]">
                Research Lab
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#45474D]">
                <li>
                  <Link
                    to="/research/omnispine/"
                    className="transition-colors hover:text-[#121317]"
                  >
                    SurgynexSpine™ Axial
                  </Link>
                </li>
                <li>
                  <Link to="/research/omnicbct/" className="transition-colors hover:text-[#121317]">
                    SurgynexCBCT™ 3D
                  </Link>
                </li>
                <li>
                  <Link to="/research/v7/" className="transition-colors hover:text-[#121317]">
                    ClearView V7
                  </Link>
                </li>
                <li>
                  <Link to="/compatibility/" className="transition-colors hover:text-[#121317]">
                    Compatibility Matrix
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#121317]">
                Workstations
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#45474D]">
                <li>
                  <button
                    type="button"
                    onClick={openDownloadModal}
                    className="text-left transition-colors hover:text-[#121317] cursor-pointer"
                  >
                    Download Installers
                  </button>
                </li>
                <li>
                  <Link to="/beta/" className="transition-colors hover:text-[#121317]">
                    Beta Releases
                  </Link>
                </li>
                <li>
                  <Link to="/contact/" className="transition-colors hover:text-[#121317]">
                    Request Demonstration
                  </Link>
                </li>
                <li>
                  <Link to="/about/" className="transition-colors hover:text-[#121317]">
                    About Surgynex
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#121317]">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#45474D]">
                <li>
                  <a
                    href="mailto:contact@surgynex.com"
                    className="whitespace-nowrap text-[12.5px] sm:text-[14px] transition-colors hover:text-[#121317]"
                  >
                    contact@surgynex.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919845325913"
                    className="transition-colors hover:text-[#121317]"
                  >
                    +91 98453 25913
                  </a>
                </li>
                <li>
                  <a
                    href="https://babellgroup.com"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#121317]"
                  >
                    BABELL GROUP
                  </a>
                </li>
                <li className="pt-1 text-xs text-[#6B7280]">
                  B-Block, Devgere, Kumbalagodu, Kengeri
                  <br />
                  Bengaluru 560060, Karnataka, India
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Preserved Verified Launch Badges Row */}
        <div className="flex flex-col gap-4 border-b border-[#212226]/[0.06] py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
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

        {/* Monumental Edge-to-Edge Vector Wordmark (Descender-Safe ViewBox) */}
        <svg
          viewBox="0 0 1200 220"
          className="my-6 w-full h-auto select-none sm:my-10"
          aria-hidden="true"
        >
          <text
            x="600"
            y="170"
            textAnchor="middle"
            fill="#121317"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "194px",
              fontWeight: 450,
              letterSpacing: "-5px",
              fontVariationSettings: '"wdth" 100, "opsz" 144',
            }}
          >
            SURGYNEX
          </text>
        </svg>

        <div className="flex flex-col gap-4 border-t border-[#212226]/[0.06] pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} SURGYNEX · A BABELL GROUP Company.</p>
          <p>Spine surgical navigation with robotic arm guidance.</p>
          <a
            href="#top"
            className="inline-flex w-fit items-center rounded-full bg-[#F0F1F5] px-3.5 py-1 text-[12px] font-medium text-[#121317] transition-colors hover:bg-[#E6EAF0]"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

export function ContactBand() {
  return (
    <section className="bg-white px-4 py-12 sm:px-8 sm:py-20">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[24px] bg-[#0B0C10] px-7 py-14 sm:rounded-[36px] sm:px-14 sm:py-20 lg:px-20 lg:py-24">
        <AmbientParticleField theme="dark" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-96 rounded-full bg-[#3279F9]/20 opacity-35 blur-3xl"
        />

        <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#9CA3AF]">
              Surgynex · Spine Robotics
            </p>
            <h2 className="mt-4 font-display-section text-[32px] leading-[1.06] text-white sm:text-[46px] lg:text-[54px]">
              Bring sub-millimeter spine robotics to your operating room.
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#9CA3AF] sm:text-[17.5px]">
              Schedule a live clinical demonstration, test C-arm &amp; detector compatibility, or
              evaluate our 100% offline workstation suite.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact/"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[15px] font-[450] text-[#121317] transition-colors hover:bg-[#F0F1F5]"
            >
              Request a demonstration
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/compatibility/"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#B7BFD9]/20 px-7 text-[15px] font-[450] text-white backdrop-blur-md transition-colors hover:bg-[#B7BFD9]/30"
            >
              Compatibility matrix
            </Link>
          </div>
        </div>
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-xs p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90svh] w-full max-w-xl flex-col overflow-hidden rounded-t-[28px] border border-[#212226]/[0.08] bg-white shadow-2xl sm:rounded-[28px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#212226]/[0.06] bg-white px-6 py-5 sm:px-8 sm:py-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6B7280]">
              Official Workstation Releases
            </p>
            <h3 className="mt-1 font-display-section text-2xl text-[#121317] sm:text-3xl">
              Surgynex Software Suite
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-9 items-center justify-center rounded-full bg-[#F0F1F5] text-[#121317] transition-colors hover:bg-[#E6EAF0] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 sm:px-8 sm:py-6">
          <p className="text-xs leading-relaxed text-[#45474D] sm:text-sm">
            Self-contained offline Windows 10/11 64-bit installers with Ed25519 node-locked
            licensing.
          </p>

          {isMobile && (
            <div className="mt-4 rounded-2xl border border-[#212226]/[0.08] bg-[#F8F9FC] p-4">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#121317]">
                <Laptop className="size-4 shrink-0" />
                <span>Desktop or Laptop Required</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#45474D]">
                Surgynex installers run on Windows 10/11 64-bit laptops and hospital PC
                workstations. Send the download links to your computer to install.
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <Button asChild size="sm" className="w-full rounded-full sm:w-auto">
                  <a href={emailHref}>
                    <Mail className="size-3.5" />
                    Email links to my computer
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={copyLinks}
                  className="w-full rounded-full sm:w-auto"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-[#216E39]" /> Copied all links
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
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#212226]/[0.06] bg-[#F8F9FC] p-4 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-[#121317]">{p.name}</span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#45474D] border border-[#212226]/[0.06]">
                      {p.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#45474D]">{p.subtitle}</p>
                  {p.filename && (
                    <p className="mt-1 break-all font-mono text-[11px] text-[#6B7280]">
                      {p.filename} · {p.fileSize}
                    </p>
                  )}
                </div>

                {p.download ? (
                  <Button asChild size="sm" className="w-full shrink-0 rounded-full sm:w-auto">
                    <a href={p.download} download>
                      <Download className="size-3.5" />
                      Download
                    </a>
                  </Button>
                ) : (
                  <Button
                    asChild
                    variant="secondary"
                    size="sm"
                    className="w-full shrink-0 rounded-full sm:w-auto"
                  >
                    <Link to="/contact/" onClick={onClose}>
                      Request Demo
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#212226]/[0.06] bg-white px-6 py-3.5 text-xs text-[#6B7280] sm:px-8 sm:py-4">
          <button
            type="button"
            onClick={copyLinks}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F1F5] px-3.5 py-1.5 font-medium text-[#121317] hover:bg-[#E6EAF0] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-[#216E39]" /> Copied installer links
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
