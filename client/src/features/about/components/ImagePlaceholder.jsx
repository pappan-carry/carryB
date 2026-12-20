import React from "react";
import { Image as ImageIcon } from "lucide-react";

/**
 * Drop-in Image Placeholder Frame.
 * Replace `src={null}` with `src={yourImportedImage}` whenever you're ready.
 */
const ImagePlaceholder = ({
  src = null,
  alt = "",
  slotLabel,
  title,
  hint,
  aspectClass = "aspect-[16/7]",
  theme = "light",
  initials = null,
}) => {
  if (src) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-3xl ${aspectClass}`}
      >
        <img
          src={src}
          alt={alt || title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const isDark = theme === "dark";

  return (
    <div
      role="img"
      aria-label={`${slotLabel}: ${title}`}
      className={`group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed p-6 text-center transition-colors duration-300 sm:p-10 ${aspectClass} ${
        isDark
          ? "border-white/20 bg-[#0D2E50]/70 text-white hover:border-[#1883D8]/70"
          : "border-[#1883D8]/30 bg-gradient-to-br from-[#F4F8FC] via-[#EAF3FC] to-[#DCEBFA]/70 text-[#0B2239] hover:border-[#1883D8]/60"
      }`}
    >
      {/* Subtle Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)"
            : "radial-gradient(rgba(24,131,216,0.16) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
        className="pointer-events-none absolute inset-0 opacity-70"
      />

      {/* Corner Framing Marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-[#1883D8]/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r-2 border-t-2 border-[#1883D8]/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-[#1883D8]/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-[#1883D8]/50"
      />

      {/* Center Placeholder Tag */}
      <div className="relative z-10 flex max-w-md flex-col items-center gap-3">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm sm:h-14 sm:w-14 ${
            isDark
              ? "bg-white/10 text-[#DCEBFA]"
              : "bg-white text-[#1883D8] ring-1 ring-[#DCEBFA]"
          }`}
        >
          {initials ? (
            <span className="text-base font-extrabold tracking-tight sm:text-lg">
              {initials}
            </span>
          ) : (
            <ImageIcon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          )}
        </div>

        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${
            isDark
              ? "bg-white/10 text-[#DCEBFA]"
              : "bg-white/90 text-[#1883D8] ring-1 ring-[#DCEBFA]"
          }`}
        >
          {slotLabel}
        </span>

        <p
          className={`text-sm font-bold sm:text-base ${
            isDark ? "text-white" : "text-[#0B2239]"
          }`}
        >
          {title}
        </p>

        {hint && (
          <p
            className={`text-xs leading-relaxed sm:text-sm ${
              isDark ? "text-slate-300" : "text-[#475569]"
            }`}
          >
            {hint}
          </p>
        )}
      </div>
    </div>
  );
};

export default ImagePlaceholder;
