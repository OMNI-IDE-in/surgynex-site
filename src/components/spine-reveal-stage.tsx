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

  return (
    <figure className="mx-auto w-full max-w-[32rem]">
      <div
        ref={stageRef}
        className="relative aspect-square overflow-hidden rounded-[20px] border border-white/10 bg-[#0B0C10] select-none cursor-ew-resize sm:rounded-[28px]"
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
        <img
          src={boneImage}
          alt="Three-dimensional lumbar spine cinematic bone and cartilage reconstruction"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          draggable={false}
        />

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

        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#00A8F3] to-transparent shadow-[0_0_16px_rgba(0,168,243,0.85)]"
          style={{ left: `${scanPct}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 rounded-full border border-white bg-[#121317] shadow-lg" />
        </div>

        <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-medium">
          <span
            className={`rounded-full px-3 py-1 backdrop-blur-md transition-colors ${
              scanPct >= 50 ? "bg-white text-[#121317]" : "bg-black/45 text-white/75"
            }`}
          >
            Pedicle Trajectories
          </span>
          <span
            className={`rounded-full px-3 py-1 backdrop-blur-md transition-colors ${
              scanPct < 50 ? "bg-white text-[#121317]" : "bg-black/45 text-white/75"
            }`}
          >
            Cinematic Bone
          </span>
        </div>
      </div>

      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 px-1 text-xs text-[#9CA3AF]">
        <span>SurgynexSpine™ 512³ 3D reconstruction</span>
        <span>Hover or drag to inspect trajectories</span>
      </figcaption>
    </figure>
  );
}
