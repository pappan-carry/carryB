import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Sparkles,
  X,
} from "lucide-react";

const QUICK_CUSTOM_POINTS = [
  "Tailored width, height & gusset depth",
  "Custom logo & full-coverage brand print",
  "Multiple GSM weights for light or heavy loads",
  "Consistent bulk manufacturing & delivery",
];

/**
 * Large Fullscreen-friendly Product Quick-View Modal with keyboard + mobile swipe support
 * and a direct "Enquire Custom Order" action.
 */
const ProductPreviewModal = ({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
  onContact,
}) => {
  const touchStartRef = useRef({ x: null, y: null });
  const isOpen = activeIndex !== null && items[activeIndex];
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isOpen, onClose, onNext, onPrev]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    const { x: startX, y: startY } = touchStartRef.current;
    touchStartRef.current = { x: null, y: null };
    if (startX === null || startY === null) return;

    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) onNext();
    else onPrev();
  };

  if (!activeItem || typeof document === "undefined") return null;

  const modal = (
    <div
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label={`Product ${activeItem.number} preview`}
      className="fixed inset-0 z-[9999] flex h-[100dvh] w-full items-center justify-center bg-[#06111F]/92 p-2 backdrop-blur-md sm:p-4 lg:p-6"
      style={{
        paddingTop: "max(0.5rem, env(safe-area-inset-top))",
        paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-[94dvh] w-full max-w-[1440px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A2540] shadow-[0_36px_110px_rgba(0,0,0,0.78)] sm:h-[92dvh] lg:h-[90dvh] lg:flex-row"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-4 top-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#0A2540]/15 bg-white/95 text-[#0A2540] shadow-md transition hover:bg-[#1883D8] hover:text-white lg:right-5 lg:top-5 lg:border-white/20 lg:bg-white/10 lg:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Expanded Crisp White Studio Image Stage */}
        <div className="relative flex min-h-0 flex-[1.35] items-center justify-center bg-white p-5 sm:p-8 lg:flex-1 lg:p-12">
          <img
            src={activeItem.displayImage || activeItem.image}
            alt={`CarryB custom paper bag ${activeItem.number}`}
            draggable={false}
            className="h-full max-h-full w-full max-w-full object-contain"
          />

          {/* Prev / Next Navigation Controls */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous bag"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#0A2540]/15 bg-white/95 text-[#0A2540] shadow-md transition hover:bg-[#0A2540] hover:text-white sm:left-5 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next bag"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#0A2540]/15 bg-white/95 text-[#0A2540] shadow-md transition hover:bg-[#0A2540] hover:text-white sm:right-5 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          {/* Subtle Counter Pill */}
          <span className="absolute bottom-4 left-4 rounded-full border border-[#0A2540]/10 bg-[#F4F7FB] px-3.5 py-1.5 text-xs font-semibold tabular-nums text-[#0A2540]/75 sm:bottom-5 sm:left-5">
            {activeIndex + 1} / {items.length}
          </span>
        </div>

        {/* Right: Custom-Made Inquiry Panel with Moving CarryB Ambient Gradient */}
        <div className="relative flex max-h-[48dvh] w-full shrink-0 flex-col overflow-hidden bg-[#0A2540] text-white lg:max-h-none lg:w-[410px] xl:w-[450px]">
          {/* Animated Moving Gradient Mesh */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              style={{
                backgroundImage:
                  "linear-gradient(120deg, #092038 0%, #0A2540 35%, #113A63 65%, #0A2540 100%)",
              }}
              className="absolute inset-0"
            />
            <motion.div
              animate={{
                x: ["-15%", "25%", "-10%", "-15%"],
                y: ["-15%", "20%", "5%", "-15%"],
                scale: [1, 1.2, 0.95, 1],
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-24 -top-24 h-[340px] w-[340px] rounded-full bg-gradient-to-tr from-[#164E85]/60 via-[#1883D8]/30 to-transparent blur-3xl will-change-transform"
            />
            <motion.div
              animate={{
                x: ["20%", "-25%", "10%", "20%"],
                y: ["15%", "-20%", "20%", "15%"],
                scale: [1.05, 0.92, 1.18, 1.05],
              }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-28 -right-20 h-[380px] w-[380px] rounded-full bg-gradient-to-bl from-[#134678]/60 via-[#1883D8]/25 to-transparent blur-3xl will-change-transform"
            />
          </div>

          {/* Scrollable Panel Content Layered Above Gradient */}
          <div className="relative z-10 flex h-full flex-col justify-between gap-6 overflow-y-auto p-6 sm:p-8 lg:p-10">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCEBFA]/20 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#DCEBFA]">
                <Sparkles className="h-3.5 w-3.5 text-[#1883D8]" />
                <span>Style {activeItem.number}</span>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Custom Made for Your Brand
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Like this format? Every CarryB bag can be tailored to your
                artwork, dimensions, paper grade, and handle preference.
              </p>

              <ul className="mt-6 space-y-3">
                {QUICK_CUSTOM_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#DCEBFA]/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1883D8]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={onContact}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0A2540] shadow-lg transition hover:bg-[#1883D8] hover:text-white sm:text-base"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Enquire About Custom Order</span>
              </button>

              <p className="text-center text-xs text-slate-400">
                Bulk &amp; custom specifications available on request
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};

export default ProductPreviewModal;
