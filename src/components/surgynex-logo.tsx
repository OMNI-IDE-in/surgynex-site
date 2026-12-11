import lockupImg from "@/assets/surgynex-lockup.webp";

export function SurgynexMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <img
      src={lockupImg}
      alt="SURGYNEX"
      width={640}
      height={91}
      decoding="sync"
      className={`${className} object-contain`}
    />
  );
}

/**
 * SURGYNEX Official Lockup: X-Chevron Emblem + Vertical Divider + Two-Tone Wordmark
 */
export function SurgynexBrand() {
  return (
    <div className="flex items-center select-none">
      <img
        src={lockupImg}
        alt="SURGYNEX"
        width={640}
        height={91}
        decoding="sync"
        className="h-8 w-auto object-contain sm:h-9"
      />
    </div>
  );
}
