// import React, { useEffect, useRef, useState, useCallback } from "react";
// import gsap from "gsap";
// import LightboxModal from "./LightboxModal";

// const galleryModules = import.meta.glob(
//   "../../../assets/images/gallery/*.webp",
//   { eager: true, import: "default" },
// );

// const LOCAL_GALLERY_PHOTOS = Object.entries(galleryModules)
//   .sort(([a], [b]) => a.localeCompare(b))
//   .map(([path, url], index) => {
//     const filename = path
//       .split("/")
//       .pop()
//       .replace(/\.webp$/i, "");
//     const cleanLabel = filename
//       .replace(/copy/gi, "")
//       .replace(/[-_]+/g, " ")
//       .replace(/\s+/g, " ")
//       .trim();

//     return {
//       id: `gallery-${index + 1}`,
//       title: cleanLabel || `Facility Frame ${index + 1}`,
//       location: "CarryB Manufacturing Facility",
//       category: "Facility",
//       url,
//       fullUrl: url,
//     };
//   });

// const ROW_COUNT = 3;
// const GALLERY_ROWS = Array.from({ length: ROW_COUNT }, (_, rowIndex) =>
//   LOCAL_GALLERY_PHOTOS.filter((_, idx) => idx % ROW_COUNT === rowIndex),
// );

// // Flat list used for keyboard/button navigation inside the Lightbox modal
// const ALL_PHOTOS = GALLERY_ROWS.flat();

// /**
//  * Per-row motion configuration.
//  * All rows move strictly from LEFT to RIGHT, with subtle speed variation
//  * and staggered initial progress offsets so cards form an organic brick wall.
//  */
// const ROW_MOTION_CONFIG = [
//   { duration: 42, initialProgress: 0.08 },
//   { duration: 50, initialProgress: 0.44 },
//   { duration: 38, initialProgress: 0.72 },
// ];

// /**
//  * Individual Photo Tile with GSAP pop-out scaling and subtle magnetic 3D tilt.
//  * Uses clean neutral studio shadows and crisp borders so photography remains vivid.
//  */
// const GalleryCard = ({
//   photo,
//   uid,
//   isHovered,
//   isAnyHovered,
//   onEnter,
//   onLeave,
//   onSelect,
// }) => {
//   const cardRef = useRef(null);
//   const shineRef = useRef(null);
//   const [loaded, setLoaded] = useState(false);

//   // Trigger buttery GSAP pop-out / return animation whenever hover state changes
//   useEffect(() => {
//     const el = cardRef.current;
//     if (!el) return;

//     if (isHovered) {
//       gsap.to(el, {
//         scale: 1.24,
//         y: -6,
//         duration: 0.48,
//         ease: "back.out(1.6)",
//         overwrite: "auto",
//       });
//     } else {
//       gsap.to(el, {
//         scale: 1,
//         y: 0,
//         rotateX: 0,
//         rotateY: 0,
//         duration: 0.42,
//         ease: "power3.out",
//         overwrite: "auto",
//       });
//       if (shineRef.current) {
//         gsap.to(shineRef.current, {
//           opacity: 0,
//           duration: 0.3,
//           overwrite: "auto",
//         });
//       }
//     }
//   }, [isHovered]);

//   // Subtle interactive magnetic tilt & specular light highlight while hovered
//   const handleMouseMove = (e) => {
//     if (!isHovered || !cardRef.current) return;
//     const rect = cardRef.current.getBoundingClientRect();
//     const relX = (e.clientX - rect.left) / rect.width;
//     const relY = (e.clientY - rect.top) / rect.height;

//     const rotateY = (relX - 0.5) * 14;
//     const rotateX = (0.5 - relY) * 14;

//     gsap.to(cardRef.current, {
//       rotateX,
//       rotateY,
//       duration: 0.35,
//       ease: "power2.out",
//       overwrite: "auto",
//     });

//     if (shineRef.current) {
//       gsap.to(shineRef.current, {
//         opacity: 0.48,
//         background: `radial-gradient(circle at ${relX * 100}% ${
//           relY * 100
//         }%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 60%)`,
//         duration: 0.25,
//         overwrite: "auto",
//       });
//     }
//   };

//   return (
//     <div
//       className="relative shrink-0"
//       style={{
//         perspective: "900px",
//         zIndex: isHovered ? 60 : 1,
//       }}
//     >
//       <button
//         ref={cardRef}
//         type="button"
//         onMouseEnter={onEnter}
//         onMouseLeave={onLeave}
//         onFocus={onEnter}
//         onBlur={onLeave}
//         onMouseMove={handleMouseMove}
//         onClick={() => onSelect(photo)}
//         aria-label={`View ${photo.title} in ${photo.location}`}
//         className={`group relative block w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-[20px] overflow-hidden text-left focus:outline-none cursor-pointer will-change-transform transition-[opacity,filter,box-shadow] duration-300 ${
//           isHovered
//             ? "shadow-[0_30px_65px_-12px_rgba(0,0,0,0.88),0_0_0_1px_rgba(255,255,255,0.45)] opacity-100 brightness-[1.04]"
//             : isAnyHovered
//               ? "opacity-45 brightness-75 saturate-75 shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
//               : "opacity-100 shadow-[0_12px_28px_-6px_rgba(0,0,0,0.6)] ring-1 ring-white/[0.1]"
//         }`}
//         style={{
//           transformStyle: "preserve-3d",
//           backgroundColor: "#0B1929",
//         }}
//       >
//         {/* Subtle shimmer skeleton while image loads */}
//         {!loaded && (
//           <div className="absolute inset-0 bg-gradient-to-br from-[#0B1929] via-[#12263D] to-[#0B1929] animate-pulse" />
//         )}

//         {/* Main Tile Photo */}
//         <img
//           src={photo.url}
//           alt={photo.title}
//           loading="lazy"
//           decoding="async"
//           onLoad={() => setLoaded(true)}
//           className={`w-full h-full object-cover select-none pointer-events-none transition-all duration-700 ${
//             loaded ? "opacity-100" : "opacity-0"
//           } ${isHovered ? "scale-105" : "scale-100"}`}
//         />

//         {/* Specular highlight layer tracked to cursor */}
//         <div
//           ref={shineRef}
//           className="absolute inset-0 pointer-events-none opacity-0 mix-blend-overlay"
//         />

//         {/* Clean hairline inner border */}
//         <div
//           className={`absolute inset-0 rounded-[20px] pointer-events-none transition-opacity duration-300 ring-1 ring-inset ${
//             isHovered
//               ? "ring-white/35 opacity-100"
//               : "ring-white/[0.08] opacity-80"
//           }`}
//         />
//       </button>
//     </div>
//   );
// };

// /**
//  * Main Plain Multi-Row GSAP Photo Gallery Section
//  *
//  * Refined CarryB Navy Edition:
//  * - Deep architectural midnight-navy backdrop (#06111F) with a soft #0A2540 studio halo
//  *   so warm kraft-paper and industrial facility photos stay crisp and high-contrast.
//  * - Restrained #1883D8 brand accents reserved for interactive UI details.
//  * - Flat 3-row seamless GSAP left-to-right loop with smooth hover braking & pop-out.
//  */
// const Gallery = () => {
//   const sectionRef = useRef(null);
//   const trackRefs = useRef([]);
//   const tweensRef = useRef([]);

//   // Track which exact card instance (rowIndex + unique copy id) is currently hovered
//   const [hoveredCard, setHoveredCard] = useState(null);
//   const [selectedPhoto, setSelectedPhoto] = useState(null);

//   const isHoverPaused = hoveredCard !== null;
//   const shouldBeStopped = isHoverPaused || selectedPhoto !== null;

//   /**
//    * Initialize seamless GSAP left-to-right infinite loops for each row.
//    */
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       tweensRef.current = trackRefs.current.map((track, idx) => {
//         if (!track) return null;
//         const { duration, initialProgress } = ROW_MOTION_CONFIG[idx];

//         const tween = gsap.fromTo(
//           track,
//           { xPercent: -50 },
//           {
//             xPercent: 0,
//             duration,
//             ease: "none",
//             repeat: -1,
//             force3D: true,
//           },
//         );

//         // Offset starting positions so the 3 rows feel organically staggered
//         tween.progress(initialProgress);
//         return tween;
//       });
//     }, sectionRef);

//     return () => {
//       ctx.revert();
//       tweensRef.current = [];
//     };
//   }, []);

//   /**
//    * Smoothly animate GSAP `timeScale` whenever hover or lightbox state changes.
//    */
//   useEffect(() => {
//     const targetScale = shouldBeStopped ? 0 : 1;

//     tweensRef.current.forEach((tween) => {
//       if (!tween) return;
//       gsap.to(tween, {
//         timeScale: targetScale,
//         duration: shouldBeStopped ? 0.55 : 0.9,
//         ease: shouldBeStopped ? "power3.out" : "power2.inOut",
//         overwrite: "auto",
//       });
//     });
//   }, [shouldBeStopped]);

//   const handleCardEnter = useCallback((rowIndex, uid) => {
//     setHoveredCard({ rowIndex, uid });
//   }, []);

//   const handleCardLeave = useCallback((uid) => {
//     setHoveredCard((prev) => (prev && prev.uid === uid ? null : prev));
//   }, []);

//   const handleNextPhoto = useCallback(() => {
//     setSelectedPhoto((current) => {
//       if (!current) return null;
//       const idx = ALL_PHOTOS.findIndex((p) => p.id === current.id);
//       return ALL_PHOTOS[(idx + 1) % ALL_PHOTOS.length];
//     });
//   }, []);

//   const handlePrevPhoto = useCallback(() => {
//     setSelectedPhoto((current) => {
//       if (!current) return null;
//       const idx = ALL_PHOTOS.findIndex((p) => p.id === current.id);
//       return ALL_PHOTOS[(idx - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length];
//     });
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className="relative flex min-h-[calc(100svh-56px)] w-full select-none flex-col justify-center overflow-x-clip border-t border-white/[0.08] bg-[#06111F] py-12 text-white sm:py-14 md:min-h-[calc(100svh-44px)] lg:min-h-[calc(100vh-48px)] xl:min-h-[calc(100vh-60px)]"
//     >
//       {/* Subtle Studio Navy Depth & Architectural Blueprint Texture */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 overflow-hidden"
//       >
//         {/* Top studio wash in CarryB Navy (#0A2540) fading smoothly into deep midnight */}
//         <div
//           className="absolute inset-0"
//           style={{
//             background:
//               "radial-gradient(ellipse 85% 55% at 50% 0%, rgba(16, 56, 98, 0.52) 0%, rgba(10, 37, 64, 0.22) 45%, rgba(6, 17, 31, 0) 78%)",
//           }}
//         />
//         {/* Faint architectural dot pattern masked smoothly toward edges */}
//         <div
//           className="absolute inset-0 opacity-[0.16]"
//           style={{
//             backgroundImage:
//               "radial-gradient(rgba(220, 235, 250, 0.45) 1px, transparent 1px)",
//             backgroundSize: "28px 28px",
//             maskImage:
//               "radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)",
//             WebkitMaskImage:
//               "radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)",
//           }}
//         />
//       </div>

//       {/* Editorial Section Header */}
//       <div className="relative z-20 mx-auto mb-8 w-full max-w-[1440px] px-4 sm:mb-10 sm:px-6 lg:px-8">
//         <div>
//           <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DCEBFA]/90 backdrop-blur-sm">
//             <span className="h-1.5 w-1.5 rounded-full bg-[#1883D8] shadow-[0_0_8px_rgba(24,131,216,0.9)]" />
//             <span>Factory Gallery</span>
//           </div>

//           <h2 className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
//             CarryB&apos;s Manufacturing{" "}
//             <span className="bg-gradient-to-r from-[#DCEBFA] via-white to-[#7CC4FA] bg-clip-text text-transparent">
//               Journey
//             </span>
//           </h2>

//           <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base">
//             Take a look inside our automated paper bag facility—from kraft reels
//             and Flexo printing to precision finishing.
//           </p>
//         </div>
//       </div>

//       {/* Main Plain Multi-Row Gallery Wall */}
//       <div className="relative z-30 w-full py-6 sm:py-8">
//         {/* Clean Left & Right Edge Vignettes matching deep midnight canvas (always above all rows) */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-y-0 left-0 z-40 w-16 bg-gradient-to-r from-[#06111F] via-[#06111F]/70 to-transparent sm:w-32"
//         />
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-y-0 right-0 z-40 w-16 bg-gradient-to-l from-[#06111F] via-[#06111F]/70 to-transparent sm:w-32"
//         />

//         {/* 3 Flat Horizontal Scrolling Rows */}
//         <div className="flex flex-col gap-4 sm:gap-5">
//           {GALLERY_ROWS.map((rowPhotos, rowIndex) => {
//             const isActiveRow = hoveredCard?.rowIndex === rowIndex;

//             return (
//               <div
//                 key={`row-${rowIndex}`}
//                 className="relative w-full"
//                 // Elevate the active row above inactive rows (z-10) while staying below the edge vignettes (z-40)
//                 style={{ zIndex: isActiveRow ? 20 : 10 }}
//               >
//                 {/* Animated Track containing 2 identical sets for seamless infinite looping */}
//                 <div
//                   ref={(el) => {
//                     trackRefs.current[rowIndex] = el;
//                   }}
//                   className="flex w-max will-change-transform"
//                 >
//                   {[0, 1].map((copyIndex) => (
//                     <div
//                       key={`set-${rowIndex}-${copyIndex}`}
//                       className="flex shrink-0 gap-4 sm:gap-5 pr-4 sm:pr-5"
//                     >
//                       {rowPhotos.map((photo) => {
//                         const uid = `${photo.id}-c${copyIndex}`;
//                         const isCardHovered = hoveredCard?.uid === uid;

//                         return (
//                           <GalleryCard
//                             key={uid}
//                             uid={uid}
//                             photo={photo}
//                             isHovered={isCardHovered}
//                             isAnyHovered={isHoverPaused}
//                             onEnter={() => handleCardEnter(rowIndex, uid)}
//                             onLeave={() => handleCardLeave(uid)}
//                             onSelect={setSelectedPhoto}
//                           />
//                         );
//                       })}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Clean Minimal Footer */}
//       <div className="relative z-20 mx-auto mt-4 flex w-full max-w-[1440px] items-center justify-between border-t border-white/[0.07] px-4 pt-4 text-xs text-slate-400/80 sm:px-6 lg:px-8">
//         <span>
//           {ALL_PHOTOS.length} facility photographs · CarryB Manufacturing
//         </span>
//         <span className="hidden sm:inline">
//           Click any photo to view fullscreen
//         </span>
//       </div>

//       {/* Interactive Lightbox Modal */}
//       <LightboxModal
//         photo={selectedPhoto}
//         photos={ALL_PHOTOS}
//         onClose={() => setSelectedPhoto(null)}
//         onNext={handleNextPhoto}
//         onPrev={handlePrevPhoto}
//       />
//     </section>
//   );
// };

// export default Gallery;

import React, { useEffect, useRef, useState, useCallback, memo } from "react";
import gsap from "gsap";
import LightboxModal from "./LightboxModal";

const galleryModules = import.meta.glob(
  "../../../assets/images/gallery/*.webp",
  { eager: true, import: "default" },
);

const LOCAL_GALLERY_PHOTOS = Object.entries(galleryModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url], index) => {
    const filename = path
      .split("/")
      .pop()
      .replace(/\.webp$/i, "");
    const cleanLabel = filename
      .replace(/copy/gi, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return {
      id: `gallery-${index + 1}`,
      title: cleanLabel || `Facility Frame ${index + 1}`,
      location: "CarryB Manufacturing Facility",
      category: "Facility",
      url,
      fullUrl: url,
    };
  });

const ROW_COUNT = 3;
const GALLERY_ROWS = Array.from({ length: ROW_COUNT }, (_, rowIndex) =>
  LOCAL_GALLERY_PHOTOS.filter((_, idx) => idx % ROW_COUNT === rowIndex),
);

// Flat list used for keyboard/button navigation inside the Lightbox modal
const ALL_PHOTOS = GALLERY_ROWS.flat();

/**
 * Per-row motion configuration.
 * All rows move strictly from LEFT to RIGHT, with subtle speed variation
 * and staggered initial progress offsets so cards form an organic brick wall.
 */
const ROW_MOTION_CONFIG = [
  { duration: 42, initialProgress: 0.08 },
  { duration: 50, initialProgress: 0.44 },
  { duration: 38, initialProgress: 0.72 },
];

/**
 * Individual Photo Tile with GSAP pop-out scaling and subtle magnetic 3D tilt.
 * Optimized for mobile: avoids per-card GPU layer promotion, CSS filters,
 * box-shadow overdraw, and hover/3D effects on touch devices.
 */
const GalleryCard = memo(
  ({
    photo,
    rowIndex,
    uid,
    canHover,
    eagerLoad,
    isHovered,
    isAnyHovered,
    onEnter,
    onLeave,
    onSelect,
  }) => {
    const cardRef = useRef(null);
    const imgRef = useRef(null);
    const shineRef = useRef(null);
    const wasHoveredRef = useRef(false);
    const [loaded, setLoaded] = useState(false);

    // Ensure already-cached images appear immediately without waiting for onLoad
    useEffect(() => {
      if (imgRef.current?.complete) {
        setLoaded(true);
      }
    }, []);

    // Run GSAP pop-out / return animation only on actual hover transitions (never on mount)
    useEffect(() => {
      const el = cardRef.current;
      if (!el) return;

      if (isHovered) {
        wasHoveredRef.current = true;
        gsap.to(el, {
          scale: 1.24,
          y: -6,
          duration: 0.48,
          ease: "back.out(1.6)",
          overwrite: "auto",
          force3D: true,
        });
      } else if (wasHoveredRef.current) {
        wasHoveredRef.current = false;
        gsap.to(el, {
          scale: 1,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          duration: 0.42,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform",
        });
      }
    }, [isHovered]);

    // Subtle interactive magnetic tilt & specular light highlight on fine-pointer hover
    const handleMouseMove = (e) => {
      if (!canHover || !isHovered || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      const rotateY = (relX - 0.5) * 14;
      const rotateX = (0.5 - relY) * 14;

      gsap.to(cardRef.current, {
        rotateX,
        rotateY,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });

      if (shineRef.current) {
        shineRef.current.style.opacity = "0.48";
        shineRef.current.style.background = `radial-gradient(circle at ${
          relX * 100
        }% ${relY * 100}%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 60%)`;
      }
    };

    return (
      <div
        className="relative shrink-0"
        style={isHovered ? { perspective: "900px", zIndex: 60 } : { zIndex: 1 }}
      >
        <button
          ref={cardRef}
          type="button"
          onMouseEnter={canHover ? () => onEnter(rowIndex, uid) : undefined}
          onMouseLeave={canHover ? () => onLeave(uid) : undefined}
          onFocus={canHover ? () => onEnter(rowIndex, uid) : undefined}
          onBlur={canHover ? () => onLeave(uid) : undefined}
          onMouseMove={canHover ? handleMouseMove : undefined}
          onClick={() => onSelect(photo)}
          aria-label={`View ${photo.title} in ${photo.location}`}
          className={`group relative block h-36 w-36 cursor-pointer overflow-hidden rounded-[18px] text-left transition-opacity duration-300 focus:outline-none sm:h-48 sm:w-48 sm:rounded-[20px] md:h-52 md:w-52 ${
            isHovered
              ? "opacity-100 shadow-[0_30px_65px_-12px_rgba(0,0,0,0.88),0_0_0_1px_rgba(255,255,255,0.45)] will-change-transform"
              : isAnyHovered
                ? "opacity-45 ring-1 ring-white/[0.08]"
                : "opacity-100 ring-1 ring-white/[0.1] sm:shadow-[0_10px_24px_-6px_rgba(0,0,0,0.5)]"
          }`}
          style={{
            backgroundColor: "#0B1929",
            ...(isHovered ? { transformStyle: "preserve-3d" } : null),
          }}
        >
          {/* Main Tile Photo */}
          <img
            ref={imgRef}
            src={photo.url}
            alt={photo.title}
            loading={eagerLoad ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onLoad={() => setLoaded(true)}
            className={`pointer-events-none h-full w-full select-none object-cover transition-opacity duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Specular highlight layer mounted only while actively hovered on desktop */}
          {isHovered && (
            <div
              ref={shineRef}
              className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-200"
            />
          )}

          {/* Clean hairline inner border */}
          <div
            className={`pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-inset sm:rounded-[20px] ${
              isHovered ? "ring-white/35" : "ring-white/[0.08]"
            }`}
          />
        </button>
      </div>
    );
  },
);

/**
 * Main Plain Multi-Row GSAP Photo Gallery Section
 *
 * Refined CarryB Navy Edition:
 * - Deep architectural midnight-navy backdrop (#06111F) with a soft #0A2540 studio halo
 *   so warm kraft-paper and industrial facility photos stay crisp and high-contrast.
 * - Flat 3-row seamless GSAP left-to-right loop with smooth hover braking & pop-out.
 * - Mobile-optimized: off-screen GSAP pause via IntersectionObserver, touch-safe click-to-open,
 *   and minimal GPU layer footprint.
 */
const Gallery = () => {
  const sectionRef = useRef(null);
  const trackRefs = useRef([]);
  const tweensRef = useRef([]);

  // Track which exact card instance (rowIndex + unique copy id) is currently hovered
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [canHover, setCanHover] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const isHoverPaused = canHover && hoveredCard !== null;
  const shouldBeStopped = isHoverPaused || selectedPhoto !== null;

  // Enable hover/3D tilt only on devices with a real mouse/trackpad
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  // Pause GSAP marquee completely when scrolled out of view to keep mobile scrolling smooth
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /**
   * Initialize seamless GSAP left-to-right infinite loops for each row.
   */
  useEffect(() => {
    const ctx = gsap.context(() => {
      tweensRef.current = trackRefs.current.map((track, idx) => {
        if (!track) return null;
        const { duration, initialProgress } = ROW_MOTION_CONFIG[idx];

        const tween = gsap.fromTo(
          track,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration,
            ease: "none",
            repeat: -1,
            force3D: true,
          },
        );

        // Offset starting positions so the 3 rows feel organically staggered
        tween.progress(initialProgress);
        return tween;
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      tweensRef.current = [];
    };
  }, []);

  /**
   * Pause/resume GSAP loops based on viewport visibility.
   */
  useEffect(() => {
    tweensRef.current.forEach((tween) => {
      if (!tween) return;
      if (isInView) {
        tween.play();
      } else {
        tween.pause();
      }
    });
  }, [isInView]);

  /**
   * Smoothly animate GSAP `timeScale` whenever hover or lightbox state changes.
   */
  useEffect(() => {
    const targetScale = shouldBeStopped ? 0 : 1;

    tweensRef.current.forEach((tween) => {
      if (!tween) return;
      if (!isInView) {
        tween.timeScale(targetScale);
        return;
      }
      gsap.to(tween, {
        timeScale: targetScale,
        duration: shouldBeStopped ? 0.55 : 0.9,
        ease: shouldBeStopped ? "power3.out" : "power2.inOut",
        overwrite: "auto",
      });
    });
  }, [shouldBeStopped, isInView]);

  const handleCardEnter = useCallback((rowIndex, uid) => {
    setHoveredCard({ rowIndex, uid });
  }, []);

  const handleCardLeave = useCallback((uid) => {
    setHoveredCard((prev) => (prev && prev.uid === uid ? null : prev));
  }, []);

  const handleNextPhoto = useCallback(() => {
    setSelectedPhoto((current) => {
      if (!current) return null;
      const idx = ALL_PHOTOS.findIndex((p) => p.id === current.id);
      return ALL_PHOTOS[(idx + 1) % ALL_PHOTOS.length];
    });
  }, []);

  const handlePrevPhoto = useCallback(() => {
    setSelectedPhoto((current) => {
      if (!current) return null;
      const idx = ALL_PHOTOS.findIndex((p) => p.id === current.id);
      return ALL_PHOTOS[(idx - 1 + ALL_PHOTOS.length) % ALL_PHOTOS.length];
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-56px)] w-full select-none flex-col justify-center overflow-x-clip border-t border-white/[0.08] bg-[#06111F] py-12 text-white sm:py-14 md:min-h-[calc(100svh-44px)] lg:min-h-[calc(100vh-48px)] xl:min-h-[calc(100vh-60px)]"
    >
      {/* Subtle Studio Navy Depth & Architectural Blueprint Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top studio wash in CarryB Navy (#0A2540) fading smoothly into deep midnight */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 55% at 50% 0%, rgba(16, 56, 98, 0.52) 0%, rgba(10, 37, 64, 0.22) 45%, rgba(6, 17, 31, 0) 78%)",
          }}
        />
        {/* Faint architectural dot pattern masked smoothly toward edges (desktop only for mobile GPU perf) */}
        <div
          className="absolute inset-0 hidden opacity-[0.16] md:block"
          style={{
            backgroundImage:
              "radial-gradient(rgba(220, 235, 250, 0.45) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)",
          }}
        />
      </div>

      {/* Editorial Section Header */}
      <div className="relative z-20 mx-auto mb-8 w-full max-w-[1440px] px-4 sm:mb-10 sm:px-6 lg:px-8">
        <div>
          <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.05] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DCEBFA]/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1883D8] shadow-[0_0_8px_rgba(24,131,216,0.9)]" />
            <span>Factory Gallery</span>
          </div>

          <h2 className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
            CarryB&apos;s Manufacturing{" "}
            <span className="bg-gradient-to-r from-[#DCEBFA] via-white to-[#7CC4FA] bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base">
            Take a look inside our automated paper bag facility—from kraft reels
            and Flexo printing to precision finishing.
          </p>
        </div>
      </div>

      {/* Main Plain Multi-Row Gallery Wall */}
      <div
        className="relative z-30 w-full py-6 sm:py-8"
        style={{ contain: "layout style" }}
      >
        {/* Clean Left & Right Edge Vignettes matching deep midnight canvas (always above all rows) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-40 w-16 bg-gradient-to-r from-[#06111F] via-[#06111F]/70 to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-40 w-16 bg-gradient-to-l from-[#06111F] via-[#06111F]/70 to-transparent sm:w-32"
        />

        {/* 3 Flat Horizontal Scrolling Rows */}
        <div className="flex flex-col gap-3.5 sm:gap-5">
          {GALLERY_ROWS.map((rowPhotos, rowIndex) => {
            const isActiveRow = canHover && hoveredCard?.rowIndex === rowIndex;

            return (
              <div
                key={`row-${rowIndex}`}
                className="relative w-full"
                // Elevate the active row above inactive rows (z-10) while staying below the edge vignettes (z-40)
                style={{ zIndex: isActiveRow ? 20 : 10 }}
              >
                {/* Animated Track containing 2 identical sets for seamless infinite looping */}
                <div
                  ref={(el) => {
                    trackRefs.current[rowIndex] = el;
                  }}
                  className="flex w-max will-change-transform"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  {[0, 1].map((copyIndex) => (
                    <div
                      key={`set-${rowIndex}-${copyIndex}`}
                      className="flex shrink-0 gap-3.5 pr-3.5 sm:gap-5 sm:pr-5"
                    >
                      {rowPhotos.map((photo) => {
                        const uid = `${photo.id}-c${copyIndex}`;
                        const isCardHovered =
                          canHover && hoveredCard?.uid === uid;

                        return (
                          <GalleryCard
                            key={uid}
                            uid={uid}
                            rowIndex={rowIndex}
                            photo={photo}
                            canHover={canHover}
                            eagerLoad={isInView}
                            isHovered={isCardHovered}
                            isAnyHovered={isHoverPaused}
                            onEnter={handleCardEnter}
                            onLeave={handleCardLeave}
                            onSelect={setSelectedPhoto}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean Minimal Footer */}
      <div className="relative z-20 mx-auto mt-4 flex w-full max-w-[1440px] items-center justify-between border-t border-white/[0.07] px-4 pt-4 text-xs text-slate-400/80 sm:px-6 lg:px-8">
        <span>
          {ALL_PHOTOS.length} facility photographs · CarryB Manufacturing
        </span>
        <span className="hidden sm:inline">
          Click any photo to view fullscreen
        </span>
      </div>

      {/* Interactive Lightbox Modal */}
      <LightboxModal
        photo={selectedPhoto}
        photos={ALL_PHOTOS}
        onClose={() => setSelectedPhoto(null)}
        onNext={handleNextPhoto}
        onPrev={handlePrevPhoto}
      />
    </section>
  );
};

export default Gallery;
