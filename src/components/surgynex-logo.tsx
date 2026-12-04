import lockupImg from "@/assets/surgynex-lockup.png";

export function SurgynexMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <img
      src={lockupImg}
      alt="SURGYNEX"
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
        className="h-8 w-auto object-contain sm:h-9"
      />
    </div>
  );
}
