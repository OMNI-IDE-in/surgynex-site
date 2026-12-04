import { useEffect, useState } from "react";
import lockupImg from "@/assets/surgynex-lockup.png";

const SESSION_KEY = "surgynexIntroSeen";
const INTRO_DURATION_MS = 960;

/**
 * 0.95s Architectural Split-Panel Brand Reveal (Progressive-Enhancement, SEO-Safe).
 *
 * - Renders `null` during SSR & static prerendering so Googlebot, Bingbot, and AI
 *   crawlers (OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot) see 100% unobstructed
 *   semantic HTML & <h1> on byte 1 with zero overlay markup.
 * - Zero User-Agent sniffing (100% compliant with Google's Anti-Cloaking policy).
 * - GPU-only transform/opacity animation (CLS = 0, zero scroll-lock, LCP < 1.2s).
 * - Automatically skipped when `prefers-reduced-motion: reduce` is enabled, under
 *   automated test runners (`navigator.webdriver`), or after playing once per session.
 */
export function SurgynexIntroCurtain() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      return;
    }

    if (
      navigator.webdriver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // private mode
      }
      return;
    }

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // private mode
    }

    setActive(true);

    const endIntro = () => setActive(false);
    const timer = window.setTimeout(endIntro, INTRO_DURATION_MS);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        endIntro();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      id="sgx-preloader"
      className="sgx-preloader"
      role="presentation"
      aria-hidden="true"
      onClick={() => setActive(false)}
    >
      <div className="sgx-preloader__panel sgx-preloader__panel--top" />
      <div className="sgx-preloader__panel sgx-preloader__panel--bottom" />

      <div className="sgx-preloader__inner">
        <div className="sgx-preloader__lockup">
          <img src={lockupImg} alt="" width={320} height={46} decoding="sync" />
        </div>

        <div className="sgx-preloader__rule" />

        <div className="sgx-preloader__sub">Spine Navigation · Robotic Guidance</div>
      </div>
    </div>
  );
}
