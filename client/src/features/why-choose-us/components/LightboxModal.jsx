import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/**
 * Determine navigation direction (+1 for next, -1 for previous)
 * based on photo indices, including wrap-around at start/end.
 */
const getTransitionDirection = (fromPhoto, toPhoto, photos) => {
  if (!fromPhoto || !toPhoto || !photos?.length) return 1;
  const fromIdx = photos.findIndex((p) => p.id === fromPhoto.id);
  const toIdx = photos.findIndex((p) => p.id === toPhoto.id);
  if (fromIdx === -1 || toIdx === -1) return 1;
  if (fromIdx === photos.length - 1 && toIdx === 0) return 1;
  if (fromIdx === 0 && toIdx === photos.length - 1) return -1;
  return toIdx > fromIdx ? 1 : -1;
};

/**
 * Fullscreen Lightbox Modal with stutter-free crossfade & subtle directional glide.
 *
 * Key fixes for mixed aspect ratios (landscape <-> portrait):
 * - Both outgoing and incoming images share an identical absolute-positioned stage.
 * - The outgoing image smoothly fades out at the exact same time the incoming image
 *   fades in, so wider edges of a landscape image never linger and abruptly vanish
 *   behind a narrower portrait image.
 * - Adjacent images are pre-decoded in the background to prevent main-thread hitching.
 * - Full-viewport backdrop blur is avoided to keep GPU compositing locked at 60/120fps.
 */
const LightboxModal = ({ photo, photos, onClose, onPrev, onNext }) => {
  const backdropRef = useRef(null);
  const stageRef = useRef(null);
  const prevImgRef = useRef(null);
  const currentImgRef = useRef(null);
  const touchStartRef = useRef({ x: null, y: null });

  // Single atomic transition state prevents partial renders between image swaps
  const [viewState, setViewState] = useState({
    current: photo,
    previous: null,
    direction: 1,
  });

  // Track the currently displayed photo in a ref so the decode effect only depends on `photo`
  const currentPhotoRef = useRef(photo);
  currentPhotoRef.current = viewState.current;

  const isOpen = Boolean(photo);
  const activePhoto = viewState.current || photo;
  const previousPhoto = viewState.previous;
  const currentIndex =
    photos?.length && activePhoto
      ? photos.findIndex((p) => p.id === activePhoto.id)
      : -1;

  // Run modal open animation only once when opening (never on next/prev switches)
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.24, ease: "power2.out" },
      );
      gsap.fromTo(
        stageRef.current,
        { opacity: 0, scale: 0.975 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.28,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    });

    return () => {
      ctx.revert();
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isOpen]);

  // Keyboard navigation kept separate so modal open animation never replays
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  // Preload & pre-decode nearby photos (-2, -1, +1, +2) for instant, jank-free switching
  useEffect(() => {
    if (!photo || !photos?.length) return;
    const idx = photos.findIndex((p) => p.id === photo.id);
    if (idx === -1) return;

    const offsets = [-2, -1, 1, 2];
    offsets.forEach((offset) => {
      const target = photos[(idx + offset + photos.length) % photos.length];
      if (!target?.fullUrl) return;
      const img = new Image();
      img.src = target.fullUrl;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  }, [photo, photos]);

  // Decode the incoming photo offscreen before committing the swap
  useEffect(() => {
    if (!photo) {
      setViewState({ current: null, previous: null, direction: 1 });
      return;
    }

    const currentShown = currentPhotoRef.current;

    if (!currentShown) {
      setViewState({ current: photo, previous: null, direction: 1 });
      return;
    }

    if (currentShown.id === photo.id) return;

    let cancelled = false;
    const direction = getTransitionDirection(currentShown, photo, photos);
    const preloader = new Image();
    preloader.src = photo.fullUrl;

    const commitSwap = () => {
      if (cancelled) return;
      setViewState((prev) => ({
        current: photo,
        previous: prev.current,
        direction,
      }));
    };

    if (typeof preloader.decode === "function") {
      preloader.decode().then(commitSwap).catch(commitSwap);
    } else if (preloader.complete) {
      commitSwap();
    } else {
      preloader.onload = commitSwap;
      preloader.onerror = commitSwap;
    }

    return () => {
      cancelled = true;
    };
  }, [photo, photos]);

  // Synchronized GPU crossfade: fade outgoing photo OUT while fading incoming photo IN
  useLayoutEffect(() => {
    const incomingEl = currentImgRef.current;
    const outgoingEl = prevImgRef.current;

    if (!previousPhoto || !incomingEl) {
      if (incomingEl) {
        gsap.set(incomingEl, { opacity: 1, x: 0, scale: 1 });
      }
      return;
    }

    const activeId = activePhoto?.id;
    const dir = viewState.direction;
    const slideOffset = 28;

    const tl = gsap.timeline({
      onComplete: () => {
        setViewState((prev) =>
          prev.current?.id === activeId ? { ...prev, previous: null } : prev,
        );
      },
    });

    // Dissolve the outgoing image cleanly so wider edges never snap out abruptly
    if (outgoingEl) {
      tl.fromTo(
        outgoingEl,
        { opacity: 1, x: 0, scale: 1 },
        {
          opacity: 0,
          x: -dir * slideOffset,
          scale: 0.975,
          duration: 0.28,
          ease: "power2.out",
          force3D: true,
        },
        0,
      );
    }

    // Glide & fade the incoming image smoothly into center
    tl.fromTo(
      incomingEl,
      { opacity: 0, x: dir * slideOffset, scale: 0.985 },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.32,
        ease: "power2.out",
        force3D: true,
      },
      0,
    );

    return () => {
      tl.kill();
    };
  }, [activePhoto?.id, previousPhoto?.id, viewState.direction]);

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

    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;

    // Trigger slide only on intentional horizontal swipes
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    if (deltaX < 0) onNext();
    else onPrev();
  };

  if (!photo || !activePhoto || typeof document === "undefined") return null;

  const modalContent = (
    <div
      ref={backdropRef}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[9999] flex h-[100dvh] w-full flex-col overflow-hidden bg-[#050507]/96 select-none touch-none overscroll-none"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title}
    >
      {/* Top Bar: Counter + Close Button (never overlaps the photo) */}
      <div className="relative z-30 flex shrink-0 items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {currentIndex !== -1 ? (
          <div className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium tabular-nums text-white/75">
            {currentIndex + 1} / {photos.length}
          </div>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close fullscreen preview"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 active:scale-95 sm:h-11 sm:w-11"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image Stage (automatically fills exact remaining dynamic viewport height) */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-2 sm:px-16 sm:pb-12 md:px-20">
        {/* Desktop Side Previous Button (centered to the image stage) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous photo"
          className="absolute left-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-white/20 active:scale-95 sm:flex md:left-6"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Desktop Side Next Button (centered to the image stage) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next photo"
          className="absolute right-4 top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-white/20 active:scale-95 sm:flex md:right-6"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Shared coordinate frame so both images stay dead-center with zero layout shift */}
        <div
          ref={stageRef}
          onClick={(e) => e.stopPropagation()}
          className="relative h-full w-full"
        >
          {/* Outgoing image animates out simultaneously */}
          {previousPhoto && (
            <img
              key={`prev-${previousPhoto.id}`}
              ref={prevImgRef}
              src={previousPhoto.fullUrl}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain object-center will-change-[transform,opacity]"
            />
          )}

          {/* Active incoming image animates in smoothly */}
          <img
            key={`curr-${activePhoto.id}`}
            ref={currentImgRef}
            src={activePhoto.fullUrl}
            alt={activePhoto.title}
            draggable={false}
            className="pointer-events-none absolute inset-0 z-10 h-full w-full object-contain object-center will-change-[transform,opacity]"
          />
        </div>
      </div>

      {/* Mobile Bottom Controls Dock (prevents arrows from sitting over the photo) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-30 flex shrink-0 items-center justify-center gap-6 px-4 pb-5 pt-2 sm:hidden"
      >
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous photo"
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition active:scale-95 active:bg-white/20"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <span className="text-xs font-medium text-white/50">Swipe or tap</span>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next photo"
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition active:scale-95 active:bg-white/20"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default LightboxModal;
