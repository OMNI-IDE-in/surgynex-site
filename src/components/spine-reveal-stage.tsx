import { useEffect, useRef, useState } from "react";

interface SpineRevealStageProps {
  boneImage: string;
  screwsImage: string;
  compact?: boolean;
}

export function SpineRevealStage({
  boneImage,
  screwsImage,
  compact = false,
}: SpineRevealStageProps) {
  const [scanPct, setScanPct] = useState(0);
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isUserInteracting) return;

    let rafId = 0;
    const cycleMs = 5200;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) % cycleMs;
      const t = elapsed / cycleMs;

      // Smooth editorial sweep:
      // 0.00 -> 0.14 : hold on cinematic bone (0%)
      // 0.14 -> 0.56 : smooth left-to-right scan line reveal (0% -> 100%)
      // 0.56 -> 0.78 : hold on full pedicle screw trajectory view (100%)
      // 0.78 -> 0.96 : smooth right-to-left return (100% -> 0%)
      // 0.96 -> 1.00 : hold on cinematic bone (0%)
      let pct = 0;
      if (t < 0.14) {
        pct = 0;
      } else if (t < 0.56) {
        const p = (t - 0.14) / 0.42;
        pct = (1 - Math.cos(p * Math.PI)) * 50;
      } else if (t < 0.78) {
        pct = 100;
      } else if (t < 0.96) {
        const p = (t - 0.78) / 0.18;
        pct = 100 - (1 - Math.cos(p * Math.PI)) * 50;
      } else {
        pct = 0;
      }

      setScanPct(pct);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isUserInteracting]);

  function updateFromClientX(clientX: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setScanPct(Math.max(0, Math.min(100, pct)));
  }

  if (compact) {
    return (
      <div
        ref={stageRef}
        className="relative aspect-square w-full overflow-hidden bg-[#0E192D] select-none"
        onMouseEnter={() => setIsUserInteracting(true)}
        onMouseMove={(e) => {
          if (isUserInteracting) updateFromClientX(e.clientX);
        }}
        onMouseLeave={() => setIsUserInteracting(false)}
      >
        <img
          src={boneImage}
          alt="SurgynexSpine 3D bone and cartilage reconstruction"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          draggable={false}
        />
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - scanPct}% 0 0)` }}
        >
          <img
            src={screwsImage}
            alt="SurgynexSpine 3D pedicle screw trajectory visualization"
            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
            draggable={false}
          />
        </div>
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#00A8F3] to-transparent shadow-[0_0_12px_rgba(0,168,243,0.8)]"
          style={{ left: `${scanPct}%` }}
        />
      </div>
    );
  }

  if (compact) {
    return (
      <div
        ref={stageRef}
        className="relative aspect-square w-full overflow-hidden bg-[#0E192D] select-none"
        onMouseEnter={() => setIsUserInteracting(true)}
        onMouseMove={(e) => {
          if (isUserInteracting) updateFromClientX(e.clientX);
        }}
        onMouseLeave={() => setIsUserInteracting(false)}
      >
        <img
          src={boneImage}
          alt="SurgynexSpine 3D bone and cartilage reconstruction"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          draggable={false}
        />
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - scanPct}% 0 0)` }}
        >
          <img
            src={screwsImage}
            alt="SurgynexSpine 3D pedicle screw trajectory visualization"
            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
            draggable={false}
          />
        </div>
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#00A8F3] to-transparent shadow-[0_0_12px_rgba(0,168,243,0.8)]"
          style={{ left: `${scanPct}%` }}
        />
      </div>
    );
  }

  return (
    <figure className="mx-auto w-full max-w-[34rem]">
      <div
        ref={stageRef}
        className="relative aspect-square overflow-hidden bg-[#0E192D] select-none cursor-ew-resize"
        onMouseEnter={() => setIsUserInteracting(true)}
        onMouseMove={(e) => {
          if (isUserInteracting) updateFromClientX(e.clientX);
        }}
        onMouseLeave={() => setIsUserInteracting(false)}
        onTouchStart={(e) => {
          setIsUserInteracting(true);
          if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
        }}
        onTouchMove={(e) => {
          if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
        }}
        onTouchEnd={() => setIsUserInteracting(false)}
      >
        {/* Base Layer: Cinematic Bone & Cartilage */}
        <img
          src={boneImage}
          alt="Three-dimensional lumbar spine cinematic bone and cartilage reconstruction"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          draggable={false}
        />

        {/* Revealed Layer (left-to-right sweep): Pedicle Glass & Screw Trajectories */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - scanPct}% 0 0)` }}
        >
          <img
            src={screwsImage}
            alt="Three-dimensional lumbar spine translucent pedicle screw trajectory visualization"
            className="absolute inset-0 h-full w-full object-cover pointer-events-none"
            draggable={false}
          />
        </div>

        {/* Precision Vertical Sweep Line */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#E5C98B] to-transparent shadow-[0_0_16px_rgba(229,201,139,0.75)]"
          style={{ left: `${scanPct}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-2.5 rounded-full border border-[#E5C98B] bg-[#184A38] shadow-md" />
        </div>

        {/* Subtle Top Mode Labels */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-white/75">
          <span
            className={`px-2.5 py-1 backdrop-blur-sm transition-colors ${
              scanPct >= 50 ? "bg-black/45 text-[#E5C98B]" : "bg-black/25 text-white/55"
            }`}
          >
            Pedicle Screw Guidance
          </span>
          <span
            className={`px-2.5 py-1 backdrop-blur-sm transition-colors ${
              scanPct < 50 ? "bg-black/45 text-white" : "bg-black/25 text-white/55"
            }`}
          >
            Cinematic Bone
          </span>
        </div>
      </div>

      <figcaption className="mt-3 flex justify-between gap-4 text-xs text-muted-foreground">
        <span>SurgynexSpine™ 3D reconstruction</span>
        <span>Bone &amp; cartilage · Pedicle trajectories</span>
      </figcaption>
    </figure>
  );
}
