import { useEffect, useState } from "react";
import lockupImg from "@/assets/surgynex-lockup.webp";

const SESSION_KEY = "surgynexIntroSeen";
const FALLBACK_UNMOUNT_MS = 1650;

/**
 * 1.45s Architectural Split-Panel Brand Intro (Zero-Flash, iPhone-Safe, SEO-Safe).
 *
 * - Painted on frame 0 so visitors never see a flash of the page before the curtain.
 * - Uses CSS `onAnimationEnd` (never `performance.now()`), so slow mobile/iPhone
 *   network handshakes NEVER cut the animation short to 0ms.
 * - Zero User-Agent cloaking (100% compliant with Google's Anti-Cloaking policy).
 * - Marked `role="presentation" aria-hidden="true"` so Googlebot, Bingbot, and AI
 *   crawlers read `<main>`, `<h1>Surgynex</h1>`, and JSON-LD directly underneath.
 * - Reveals the hero by 1.45s (well inside Google's 2.5s green LCP bar, CLS = 0).
 */
export function SurgynexIntroCurtain() {
  const [hidden, setHidden] = useState(false);

  const finishIntro = () => {
    document.documentElement.classList.add("intro-seen");
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // private mode
    }
    setHidden(true);
  };

  useEffect(() => {
    const alreadySeen = document.documentElement.classList.contains("intro-seen");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadySeen || reduced) {
      finishIntro();
      return;
    }

    // Safety fallback measured from mount (never from performance.now())
    const timer = window.setTimeout(finishIntro, FALLBACK_UNMOUNT_MS);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishIntro();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      id="sgx-preloader"
      className="sgx-preloader"
      role="presentation"
      aria-hidden="true"
      onClick={finishIntro}
    >
      <div
        className="sgx-preloader__panel sgx-preloader__panel--top"
        onAnimationEnd={finishIntro}
      />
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
