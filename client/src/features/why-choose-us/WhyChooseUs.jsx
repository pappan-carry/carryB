// import React, { useEffect, useRef, useState } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import {
//   ArrowRight,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   Cog,
//   Film,
//   Image as ImageIcon,
//   Layers,
//   Palette,
//   Recycle,
//   Sparkles,
//   Truck,
//   X,
// } from "lucide-react";
// import DroneShot from "../../assets/images/drone-shot.jpeg";
// import Hero from "./components/Hero";

// /**
//  * Shared CarryB easing curve consistent with ParallaxSection, SectionThree,
//  * About, Contact, and Footer.
//  */
// const easeOutExpo = [0.22, 1, 0.36, 1];

// /* ============================================================================
//  * DROP-IN MEDIA CONFIGURATION
//  * Replace `null` with your imported video / images whenever ready.
//  * ============================================================================ */

// const DEFAULT_CORPORATE_FILM = {
//   // Example: import corporateFilm from "../../../assets/videos/carryb-film.mp4";
//   videoSrc: null,
//   // Example: import filmPoster from "../../../assets/images/facility/film-poster.jpg";
//   posterSrc: null,
//   title: "CarryB Corporate Film",
//   subtitle:
//     "Inside our Udumalpet & Madathikulam automated manufacturing facility",
// };

// const DEFAULT_FACILITY_IMAGE = {
//   // Example: import facilityPortrait from "../../../assets/images/facility/facility-engineer.jpg";
//   src: DroneShot,
//   alt: "CarryB manufacturing facility engineer beside kraft paper reel",
//   slotLabel: "Image 01 · Add Facility Image",
//   title: "Manufacturing Facility Portrait",
//   hint: "Portrait or square photo of your engineer, paper reels, or plant floor (4:5 or 1:1 ratio recommended).",
// };

// /**
//  * Replace each `src: null` with your factory gallery images, OR pass a custom
//  * `galleryContent` / `galleryItems` prop from the parent page.
//  */
// const DEFAULT_GALLERY_ITEMS = [
//   {
//     id: "gallery-1",
//     src: null,
//     slotLabel: "Gallery 01",
//     title: "Handle Finishing & Quality Check",
//     hint: "Photo of bag finishing or quality inspection team (4:3 ratio).",
//   },
//   {
//     id: "gallery-2",
//     src: null,
//     slotLabel: "Gallery 02",
//     title: "Automated Bag Making Floor",
//     hint: "Wide photo of operators running the paper bag line (4:3 ratio).",
//   },
//   {
//     id: "gallery-3",
//     src: null,
//     slotLabel: "Gallery 03",
//     title: "Finished Paper Bag Inspection",
//     hint: "Close-up of CarryB finished bags ready for packing (4:3 ratio).",
//   },
//   {
//     id: "gallery-4",
//     src: null,
//     slotLabel: "Gallery 04",
//     title: "Flexo 4-Colour Reel-to-Reel Printer",
//     hint: "Photo of the high-precision Flexo 4-colour print platform.",
//   },
//   {
//     id: "gallery-5",
//     src: null,
//     slotLabel: "Gallery 05",
//     title: "Slitter Re-Winder Operations",
//     hint: "Photo of kraft reel slitting and precision rewinding.",
//   },
//   {
//     id: "gallery-6",
//     src: null,
//     slotLabel: "Gallery 06",
//     title: "Bulk Dispatch & Transit Staging",
//     hint: "Photo of wholesale orders packed for distribution.",
//   },
// ];

// /* ============================================================================
//  * MANUFACTURING METRICS & WHY CHOOSE US ACCORDION DATA
//  * Grounded directly in your Manufacturing Facility page and group details.
//  * ============================================================================ */

// const facilitySpecs = [
//   {
//     value: "5 Lines",
//     label: "High-tech bag making machines",
//   },
//   {
//     value: "4-Colour",
//     label: "Flexo reel-to-reel printing",
//   },
//   {
//     value: "100%",
//     label: "Recyclable including handles",
//   },
//   {
//     value: "80%+",
//     label: "Post-consumer recycled option",
//   },
// ];

// const whyChooseAccordionItems = [
//   {
//     id: "high-tech-machinery",
//     code: "01",
//     tag: "Automation & Capacity",
//     title: "Five high-tech paper bag making machines under one roof",
//     icon: Cog,
//     summary:
//       "Our expansive manufacturing facility in Udumalpet, Tamil Nadu, runs five high-tech paper bag making machines alongside a slitter re-winder—delivering consistent dimensional accuracy, strong folds, and rapid turnaround across both bespoke retail runs and large wholesale orders.",
//     highlights: [
//       "Five dedicated automated production lines",
//       "Integrated slitter re-winder for reel sizing",
//       "Built for instant and wholesale fulfillment",
//     ],
//   },
//   {
//     id: "flexo-printing",
//     code: "02",
//     tag: "Print Precision",
//     title: "High-precision Flexo 4-colour reel-to-reel printing platform",
//     icon: Palette,
//     summary:
//       "Every custom printed CarryB bag is produced on a fully automatic Flexo 4-colour printing platform. The automated reel-to-reel process achieves sharper ink adhesion, vibrant brand reproduction, and a clean surficial finish across customized bag formats.",
//     highlights: [
//       "Fully automatic 4-colour Flexo platform",
//       "Superior ink adhesion & uniform surface finish",
//       "Crisp branding tailored to client specifications",
//     ],
//   },
//   {
//     id: "virgin-vs-recycled",
//     code: "03",
//     tag: "Material Integrity",
//     title: "Virgin fibre & 100% recyclable paper bag options",
//     icon: Recycle,
//     summary:
//       "We give brands the freedom to choose between virgin and recycled paper based on application needs. Virgin paper is produced by chemically or mechanically separating cellulose fibres from wood or fibre crops without recycled material. Our recyclable paper bags are either 100% recyclable including handles, or contain at least 80% post-consumer recycled paper content.",
//     highlights: [
//       "Virgin cellulose fibre grades for specialty finishes",
//       "100% recyclable options including twisted/flat handles",
//       "Minimum 80% post-consumer recycled paper content",
//     ],
//   },
//   {
//     id: "circular-ecosystem",
//     code: "04",
//     tag: "Group Strength",
//     title: "Backed by Aditya Papers' closed-loop raw material network",
//     icon: Layers,
//     summary:
//       "Unlike standalone converters, CarryB is anchored by Aditya Papers (authorized dealer for TNPL, Gayathri Sakthi & 6+ premier Indian mills) and Aditya Fibers (Kerala's first fully automatic baling unit recovering 50–75 MT daily)—guaranteeing uninterrupted paper supply and reliable quality.",
//     highlights: [
//       "Direct sourcing from 8 major Indian paper mills",
//       "24,000 tons/year recycled feedstock via Aditya Fibers",
//       "Consistent bulk pricing & dependable lead times",
//     ],
//   },
//   {
//     id: "custom-specs",
//     code: "05",
//     tag: "Tailored Execution",
//     title: "Engineered strictly to your brand & industry specifications",
//     icon: Sparkles,
//     summary:
//       "From apparel boutiques and luxury retail counters to food chains, groceries, and wholesalers, every CarryB bag is designed around load strength, handle ergonomics, paper GSM, and visual positioning—turning everyday packaging into a lasting lifestyle expression.",
//     highlights: [
//       "Custom sizes, GSM grades & handle configurations",
//       "Food, apparel, grocery & luxury brand ready",
//       "Form and function balanced for shelf impact",
//     ],
//   },
//   {
//     id: "licensed-logistics",
//     code: "06",
//     tag: "Reliability & Reach",
//     title: "Fully licensed facility with skilled manpower & transit readiness",
//     icon: Truck,
//     summary:
//       "With all required statutory clearances and licenses in place, our modern plant pairs cutting-edge technology with experienced operators and dedicated transit provisions—ensuring smooth, on-schedule dispatch across Kerala, Tamil Nadu, and pan-India clients.",
//     highlights: [
//       "Full regulatory licensing & quality assurance",
//       "Skilled operations team across our 150+ workforce",
//       "Dedicated transit staging for timely delivery",
//     ],
//   },
// ];

// /* ============================================================================
//  * REUSABLE HELPER: Drop-In Image Frame Placeholder
//  * ============================================================================ */

// const MediaSlot = ({
//   src = null,
//   alt = "",
//   slotLabel,
//   title,
//   hint,
//   aspectClass = "aspect-[4/3]",
//   theme = "light",
//   roundedClass = "rounded-3xl",
// }) => {
//   if (src) {
//     return (
//       <div
//         className={`relative w-full overflow-hidden ${roundedClass} ${aspectClass} ${
//           theme === "dark" ? "bg-[#0D2E50]" : "bg-[#EAF3FC]"
//         }`}
//       >
//         <img
//           src={src}
//           alt={alt || title}
//           loading="lazy"
//           className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//         />
//       </div>
//     );
//   }

//   const isDark = theme === "dark";

//   return (
//     <div
//       role="img"
//       aria-label={`${slotLabel}: ${title}`}
//       className={`relative flex w-full flex-col items-center justify-center overflow-hidden border border-dashed p-6 text-center ${roundedClass} ${aspectClass} ${
//         isDark
//           ? "border-white/20 bg-gradient-to-br from-[#0D2E50]/90 via-[#0A2540] to-[#113A63]/75 text-white"
//           : "border-[#1883D8]/40 bg-gradient-to-br from-[#F7FAFD] via-[#EEF6FD] to-[#DCEBFA]/70 text-[#0B2239]"
//       }`}
//     >
//       {/* Subtle Blueprint Dot Grid */}
//       <div
//         aria-hidden="true"
//         style={{
//           backgroundImage: isDark
//             ? "radial-gradient(rgba(220,235,250,0.14) 1px, transparent 1px)"
//             : "radial-gradient(rgba(24,131,216,0.16) 1px, transparent 1px)",
//           backgroundSize: "20px 20px",
//         }}
//         className="pointer-events-none absolute inset-0 opacity-75"
//       />

//       {/* Corner Framing Marks */}
//       <span
//         aria-hidden="true"
//         className={`pointer-events-none absolute left-4 top-4 h-3.5 w-3.5 border-l-2 border-t-2 ${
//           isDark ? "border-[#1883D8]/70" : "border-[#1883D8]/50"
//         }`}
//       />
//       <span
//         aria-hidden="true"
//         className={`pointer-events-none absolute right-4 top-4 h-3.5 w-3.5 border-r-2 border-t-2 ${
//           isDark ? "border-[#1883D8]/70" : "border-[#1883D8]/50"
//         }`}
//       />
//       <span
//         aria-hidden="true"
//         className={`pointer-events-none absolute bottom-4 left-4 h-3.5 w-3.5 border-b-2 border-l-2 ${
//           isDark ? "border-[#1883D8]/70" : "border-[#1883D8]/50"
//         }`}
//       />
//       <span
//         aria-hidden="true"
//         className={`pointer-events-none absolute bottom-4 right-4 h-3.5 w-3.5 border-b-2 border-r-2 ${
//           isDark ? "border-[#1883D8]/70" : "border-[#1883D8]/50"
//         }`}
//       />

//       <div className="relative z-10 flex max-w-xs flex-col items-center gap-2.5">
//         <div
//           className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${
//             isDark
//               ? "bg-white/10 text-[#DCEBFA] ring-1 ring-white/15"
//               : "bg-white text-[#1883D8] ring-1 ring-[#DCEBFA]"
//           }`}
//         >
//           <ImageIcon className="h-5 w-5" aria-hidden="true" />
//         </div>

//         <span
//           className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
//             isDark
//               ? "bg-[#1883D8]/20 text-[#DCEBFA] ring-1 ring-white/10"
//               : "bg-white/95 text-[#1883D8] ring-1 ring-[#DCEBFA]"
//           }`}
//         >
//           {slotLabel}
//         </span>

//         <p
//           className={`text-sm font-bold sm:text-[15px] ${
//             isDark ? "text-white" : "text-[#0B2239]"
//           }`}
//         >
//           {title}
//         </p>

//         {hint && (
//           <p
//             className={`text-xs leading-relaxed ${
//               isDark ? "text-slate-300" : "text-[#475569]"
//             }`}
//           >
//             {hint}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// /* ============================================================================
//  * MAIN COMPONENT: WhyChooseUsSection (`id="why-choose-us"`)
//  * Combines:
//  * 1. Full-screen Corporate Film Video Hero (with drop-in video space & modal)
//  * 2. Manufacturing Facility editorial section (exact copy + drop-in portrait)
//  * 3. Why Choose Us interactive Accordion (CarryB visual feel)
//  * 4. Factory Gallery — CarryB's Manufacturing Journey (carousel space)
//  *
//  * Optional Props:
//  * - videoSrc (string | null): URL or imported MP4/WebM corporate film.
//  * - posterSrc (string | null): Poster image for the hero background video.
//  * - facilityImageSrc (string | null): Portrait/square facility photo.
//  * - galleryItems (Array): Array of `{ id, src, alt, title, slotLabel, hint }`.
//  * - galleryContent (ReactNode): Pass your own custom gallery component if desired.
//  * ============================================================================ */

// const WhyChooseUsSection = ({
//   videoSrc = DEFAULT_CORPORATE_FILM.videoSrc,
//   posterSrc = DEFAULT_CORPORATE_FILM.posterSrc,
//   filmTitle = DEFAULT_CORPORATE_FILM.title,
//   filmSubtitle = DEFAULT_CORPORATE_FILM.subtitle,
//   facilityImageSrc = DEFAULT_FACILITY_IMAGE.src,
//   galleryItems = DEFAULT_GALLERY_ITEMS,
//   galleryContent = null,
// }) => {
//   const [isVideoOpen, setIsVideoOpen] = useState(false);
//   const [openAccordionId, setOpenAccordionId] = useState(
//     whyChooseAccordionItems[0].id,
//   );
//   const [galleryIndex, setGalleryIndex] = useState(0);
//   const [visibleCards, setVisibleCards] = useState(3);
//   const swipeStartXRef = useRef(null);

//   const safeGalleryItems =
//     Array.isArray(galleryItems) && galleryItems.length > 0
//       ? galleryItems
//       : DEFAULT_GALLERY_ITEMS;

//   // Responsive visible card count for the gallery carousel (1 mobile / 2 tablet / 3 desktop)
//   useEffect(() => {
//     const updateVisibleCards = () => {
//       const width = window.innerWidth;
//       if (width < 640) setVisibleCards(1);
//       else if (width < 1024) setVisibleCards(2);
//       else setVisibleCards(3);
//     };
//     updateVisibleCards();
//     window.addEventListener("resize", updateVisibleCards);
//     return () => window.removeEventListener("resize", updateVisibleCards);
//   }, []);

//   const maxGalleryIndex = Math.max(0, safeGalleryItems.length - visibleCards);

//   useEffect(() => {
//     setGalleryIndex((prev) => Math.min(prev, maxGalleryIndex));
//   }, [maxGalleryIndex]);

//   // Close video lightbox modal with Escape key and lock background scroll while open
//   useEffect(() => {
//     if (!isVideoOpen) return undefined;

//     const handleKeyDown = (event) => {
//       if (event.key === "Escape") setIsVideoOpen(false);
//     };

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     document.addEventListener("keydown", handleKeyDown);

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       document.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [isVideoOpen]);

//   /**
//    * Smoothly scrolls to a section ID if present on the page.
//    */
//   const handleSmoothScroll = (event, targetId) => {
//     try {
//       const target = document.getElementById(targetId);
//       if (target) {
//         event.preventDefault();
//         target.scrollIntoView({ behavior: "smooth", block: "start" });
//       }
//     } catch {
//       // Fallback to native browser anchor behavior
//     }
//   };

//   /**
//    * Toggles an accordion row open/closed.
//    */
//   const handleToggleAccordion = (id) => {
//     setOpenAccordionId((prev) => (prev === id ? null : id));
//   };

//   const handlePrevGallery = () => {
//     setGalleryIndex((prev) => (prev <= 0 ? maxGalleryIndex : prev - 1));
//   };

//   const handleNextGallery = () => {
//     setGalleryIndex((prev) => (prev >= maxGalleryIndex ? 0 : prev + 1));
//   };

//   // Pointer/touch swipe gestures for the gallery carousel
//   const handleGalleryPointerDown = (event) => {
//     swipeStartXRef.current = event.clientX;
//   };

//   const handleGalleryPointerUp = (event) => {
//     if (swipeStartXRef.current === null) return;
//     const dx = event.clientX - swipeStartXRef.current;
//     swipeStartXRef.current = null;
//     if (Math.abs(dx) < 48) return;
//     if (dx < 0) handleNextGallery();
//     else handlePrevGallery();
//   };

//   const cardWidthPercent = 100 / visibleCards;

//   return (
//     <section
//       id="why-choose-us"
//       aria-label="Why Choose Us and Manufacturing Facility"
//       className="relative w-full overflow-x-clip text-[#0B2239]"
//     >
//       <Hero
//         videoSrc={videoSrc}
//         posterSrc={posterSrc}
//         filmTitle={filmTitle}
//         filmSubtitle={filmSubtitle}
//         onPlayVideo={() => setIsVideoOpen(true)}
//         onExploreClick={(e) =>
//           handleSmoothScroll(e, "manufacturing-facility-overview")
//         }
//       />

//       {/* =====================================================================
//           BAND 2: MANUFACTURING FACILITY OVERVIEW (MATCHING SCREENSHOT COPY)
//           ===================================================================== */}
//       <div
//         id="manufacturing-facility-overview"
//         className="w-full bg-white py-20 sm:py-24 lg:py-28"
//       >
//         <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
//           <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
//             {/* Left 6 Columns: Narrative matching the original Manufacturing Facility page */}
//             <motion.div
//               initial={{ opacity: 0, y: 26 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.25 }}
//               transition={{ duration: 0.75, ease: easeOutExpo }}
//               className="lg:col-span-6"
//             >
//               <div className="mb-4 flex items-center gap-2.5">
//                 <span
//                   aria-hidden="true"
//                   className="h-[2px] w-8 rounded-full bg-[#1883D8]"
//                 />
//                 <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
//                   Precision Packaging Engineering
//                 </span>
//               </div>

//               <h3 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-5xl">
//                 Manufacturing <span className="text-[#1883D8]">Facility</span>
//               </h3>

//               <p className="mt-6 text-base leading-relaxed text-[#475569] sm:text-[17px]">
//                 Our expansive manufacturing facility in Udumalpet, Tamil Nadu,
//                 consists of five high-tech paper bag making machines, a 4 colour
//                 reel to reel printer and slitter re-winder that together
//                 manufacture CarryB&apos;s range of products containing both
//                 virgin and recycled paper bags designed as per client
//                 specifications. It is of significance that CarryB&apos;s custom
//                 printed bags are created on a high precision Flexo 4 colour
//                 printing platform, a fully automatic machine that enables more
//                 efficient adhesion and surficial finish on all types of
//                 customized bags.
//               </p>

//               <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
//                 Virgin paper is manufactured by chemically or mechanically
//                 separating cellulose fibres from wood or fibre crops and does
//                 not contain any recycled material. Recyclable paper bags on the
//                 other hand are either 100% recyclable including the handles, or
//                 contain at least 80% post-consumer recycled paper content.
//               </p>

//               {/* Hairline Machinery & Material Specs Strip */}
//               <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#DCEBFA] pt-7 sm:grid-cols-4">
//                 {facilitySpecs.map((spec) => (
//                   <div key={spec.value}>
//                     <p className="text-2xl font-extrabold tracking-tight text-[#0A2540] sm:text-[26px]">
//                       {spec.value}
//                     </p>
//                     <p className="mt-1 text-xs leading-snug text-[#64748B]">
//                       {spec.label}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>

//             {/* Right 6 Columns: Framed Facility Portrait Space */}
//             <motion.div
//               initial={{ opacity: 0, y: 28, scale: 0.98 }}
//               whileInView={{ opacity: 1, y: 0, scale: 1 }}
//               viewport={{ once: true, amount: 0.25 }}
//               transition={{ duration: 0.85, delay: 0.1, ease: easeOutExpo }}
//               className="group relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none lg:pl-8"
//             >
//               <MediaSlot
//                 src={facilityImageSrc}
//                 alt={DEFAULT_FACILITY_IMAGE.alt}
//                 slotLabel={DEFAULT_FACILITY_IMAGE.slotLabel}
//                 title={DEFAULT_FACILITY_IMAGE.title}
//                 hint={DEFAULT_FACILITY_IMAGE.hint}
//                 aspectClass="aspect-[4/4] sm:aspect-[5/4] lg:aspect-[4/4]"
//               />
//             </motion.div>
//           </div>
//         </div>
//       </div>

//       {/* =====================================================================
//           BAND 3: WHY CHOOSE US — INTERACTIVE ACCORDION
//           Airy #F4F8FC band echoing SectionThree's CarryB visual DNA
//           ===================================================================== */}
//       <div className="w-full border-y border-[#DCEBFA] bg-[#F4F8FC] py-20 sm:py-24 lg:py-28">
//         <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
//           <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
//             {/* Left 5 Columns: Sticky-Style Intro & Signature Dark Proof Card */}
//             <motion.div
//               initial={{ opacity: 0, y: 24 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.25 }}
//               transition={{ duration: 0.75, ease: easeOutExpo }}
//               className="lg:sticky lg:top-24 lg:col-span-5"
//             >
//               <div className="mb-3 flex items-center gap-2.5">
//                 <span
//                   aria-hidden="true"
//                   className="h-[2px] w-8 rounded-full bg-[#1883D8]"
//                 />
//                 <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
//                   Why Choose CarryB
//                 </span>
//               </div>

//               <h3 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-[42px]">
//                 Built for strength, print clarity &amp;{" "}
//                 <span className="text-[#1883D8]">sustainable scale.</span>
//               </h3>

//               <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
//                 Every advantage of partnering with CarryB is backed by owned
//                 machinery, precision printing, and an integrated paper supply
//                 ecosystem across Kerala and Tamil Nadu.
//               </p>

//               {/* Signature Dark Mini Card mirroring SectionThree's hero card */}
//               <div className="relative mt-8 overflow-hidden rounded-3xl border border-[#0A2540] bg-[#0A2540] p-6 text-white shadow-lg shadow-[#0A2540]/15 sm:p-7">
//                 <div
//                   aria-hidden="true"
//                   className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#1883D8]/30 blur-2xl"
//                 />
//                 <div className="relative z-10">
//                   <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
//                     Need custom specs or wholesale quotes?
//                   </p>
//                   <p className="mt-2 text-lg font-extrabold leading-snug text-white">
//                     Share your bag dimensions, paper GSM, and print artwork with
//                     our manufacturing team.
//                   </p>
//                   <motion.a
//                     href="#Contact"
//                     onClick={(e) => handleSmoothScroll(e, "Contact")}
//                     whileHover={{ scale: 1.03, y: -1 }}
//                     whileTap={{ scale: 0.97 }}
//                     className="group mt-5 inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2540] shadow-md transition-colors hover:bg-[#1883D8] hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
//                   >
//                     <span>Talk to our team</span>
//                     <ArrowRight
//                       className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
//                       aria-hidden="true"
//                     />
//                   </motion.a>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Right 7 Columns: Smooth Interactive Accordion Stack */}
//             <div className="space-y-3.5 lg:col-span-7">
//               {whyChooseAccordionItems.map((item, idx) => {
//                 const Icon = item.icon;
//                 const isOpen = openAccordionId === item.id;

//                 return (
//                   <motion.div
//                     key={item.id}
//                     initial={{ opacity: 0, y: 18 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true, amount: 0.2 }}
//                     transition={{
//                       duration: 0.55,
//                       delay: idx * 0.05,
//                       ease: easeOutExpo,
//                     }}
//                     className={`overflow-hidden rounded-2xl border transition-all duration-300 sm:rounded-3xl ${
//                       isOpen
//                         ? "border-[#1883D8]/50 bg-white shadow-lg shadow-[#0A2540]/5"
//                         : "border-[#DCEBFA] bg-white/85 hover:border-[#1883D8]/40 hover:bg-white"
//                     }`}
//                   >
//                     <button
//                       type="button"
//                       id={`why-accordion-btn-${item.id}`}
//                       aria-expanded={isOpen}
//                       aria-controls={`why-accordion-panel-${item.id}`}
//                       onClick={() => handleToggleAccordion(item.id)}
//                       className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#1883D8]/25 sm:p-6"
//                     >
//                       <div className="flex min-w-0 items-center gap-4">
//                         <span
//                           className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 sm:h-12 sm:w-12 ${
//                             isOpen
//                               ? "bg-[#1883D8] text-white shadow-sm shadow-[#1883D8]/30"
//                               : "bg-[#DCEBFA] text-[#1883D8]"
//                           }`}
//                         >
//                           <Icon className="h-5 w-5" aria-hidden="true" />
//                         </span>

//                         <div className="min-w-0">
//                           <div className="flex flex-wrap items-center gap-2">
//                             <span className="font-mono text-[11px] font-bold text-[#1883D8]">
//                               {item.code}
//                             </span>
//                             <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#64748B]">
//                               {item.tag}
//                             </span>
//                           </div>
//                           <h4
//                             className={`mt-1 text-base font-extrabold leading-snug tracking-tight transition-colors sm:text-lg ${
//                               isOpen ? "text-[#0A2540]" : "text-[#0B2239]"
//                             }`}
//                           >
//                             {item.title}
//                           </h4>
//                         </div>
//                       </div>

//                       <span
//                         className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
//                           isOpen
//                             ? "rotate-180 border-[#1883D8] bg-[#DCEBFA]/60 text-[#1883D8]"
//                             : "border-[#DCEBFA] bg-[#F7FAFD] text-[#475569]"
//                         }`}
//                       >
//                         <ChevronDown className="h-4 w-4" aria-hidden="true" />
//                       </span>
//                     </button>

//                     <AnimatePresence initial={false}>
//                       {isOpen && (
//                         <motion.div
//                           id={`why-accordion-panel-${item.id}`}
//                           role="region"
//                           aria-labelledby={`why-accordion-btn-${item.id}`}
//                           initial={{ height: 0, opacity: 0 }}
//                           animate={{ height: "auto", opacity: 1 }}
//                           exit={{ height: 0, opacity: 0 }}
//                           transition={{ duration: 0.32, ease: easeOutExpo }}
//                           className="overflow-hidden"
//                         >
//                           <div className="border-t border-[#DCEBFA]/80 px-5 pb-6 pt-4 sm:px-6 sm:pl-[88px]">
//                             <p className="text-sm leading-relaxed text-[#475569] sm:text-[15px]">
//                               {item.summary}
//                             </p>

//                             <ul className="mt-4 flex flex-wrap gap-2">
//                               {item.highlights.map((chip) => (
//                                 <li
//                                   key={chip}
//                                   className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEBFA] bg-[#F4F8FC] px-3 py-1 text-xs font-semibold text-[#0A2540]"
//                                 >
//                                   <span
//                                     aria-hidden="true"
//                                     className="h-1.5 w-1.5 rounded-full bg-[#1883D8]"
//                                   />
//                                   <span>{chip}</span>
//                                 </li>
//                               ))}
//                             </ul>
//                           </div>
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* =====================================================================
//           BAND 4: FACTORY GALLERY — CARRYB'S MANUFACTURING JOURNEY
//           Dark #0A2540 gallery showcase space matching the screenshot flow
//           ===================================================================== */}
//       <div className="relative w-full overflow-hidden bg-[#0A2540] py-20 text-white sm:py-24 lg:py-28">
//         {/* Ambient Mesh echoing Products & SectionThree */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 overflow-hidden"
//         >
//           <div className="absolute -left-24 top-0 h-[400px] w-[400px] rounded-full bg-[#1883D8]/20 blur-3xl" />
//           <div className="absolute -bottom-28 -right-20 h-[420px] w-[420px] rounded-full bg-[#164E85]/35 blur-3xl" />
//         </div>

//         <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
//           {/* Header Row with Carousel Navigation Controls */}
//           <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:mb-12 md:flex-row md:items-end">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.3 }}
//               transition={{ duration: 0.7, ease: easeOutExpo }}
//             >
//               <div className="mb-3 flex items-center gap-2.5">
//                 <span
//                   aria-hidden="true"
//                   className="h-[2px] w-8 rounded-full bg-[#1883D8]"
//                 />
//                 <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#DCEBFA]">
//                   Factory Gallery
//                 </span>
//               </div>

//               <h3 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
//                 CarryB&apos;s Manufacturing{" "}
//                 <span className="text-[#DCEBFA]">Journey</span>
//               </h3>
//             </motion.div>

//             {/* Arrow Controls (hidden automatically if custom `galleryContent` is passed) */}
//             {!galleryContent && maxGalleryIndex > 0 && (
//               <div className="flex items-center gap-2.5">
//                 <button
//                   type="button"
//                   onClick={handlePrevGallery}
//                   aria-label="Previous gallery slide"
//                   className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors duration-200 hover:border-[#1883D8] hover:bg-[#1883D8] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
//                 >
//                   <ChevronLeft className="h-5 w-5" aria-hidden="true" />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleNextGallery}
//                   aria-label="Next gallery slide"
//                   className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors duration-200 hover:border-[#1883D8] hover:bg-[#1883D8] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
//                 >
//                   <ChevronRight className="h-5 w-5" aria-hidden="true" />
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Dedicated Gallery Slot: renders your custom gallery component or built-in drop-in carousel */}
//           {galleryContent ? (
//             <div className="w-full">{galleryContent}</div>
//           ) : (
//             <div>
//               <div
//                 onPointerDown={handleGalleryPointerDown}
//                 onPointerUp={handleGalleryPointerUp}
//                 className="overflow-hidden touch-pan-y select-none"
//               >
//                 <motion.div
//                   animate={{ x: `-${galleryIndex * cardWidthPercent}%` }}
//                   transition={{ duration: 0.55, ease: easeOutExpo }}
//                   className="-mx-2.5 flex sm:-mx-3"
//                 >
//                   {safeGalleryItems.map((item, idx) => (
//                     <div
//                       key={item.id || idx}
//                       style={{ flex: `0 0 ${cardWidthPercent}%` }}
//                       className="min-w-0 px-2.5 sm:px-3"
//                     >
//                       <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-2.5 transition-colors duration-300 hover:border-[#1883D8]/60 sm:p-3">
//                         <MediaSlot
//                           src={item.src}
//                           alt={item.alt || item.title}
//                           slotLabel={
//                             item.slotLabel ||
//                             `Gallery ${String(idx + 1).padStart(2, "0")}`
//                           }
//                           title={item.title}
//                           hint={item.hint}
//                           theme="dark"
//                           roundedClass="rounded-2xl"
//                           aspectClass="aspect-[4/3]"
//                         />

//                         {item.title && (
//                           <div className="flex items-center justify-between gap-3 px-2 pb-1.5 pt-3.5">
//                             <p className="truncate text-sm font-bold text-white">
//                               {item.title}
//                             </p>
//                             <span className="shrink-0 font-mono text-[11px] font-bold text-[#1883D8]">
//                               {String(idx + 1).padStart(2, "0")}
//                             </span>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   ))}
//                 </motion.div>
//               </div>

//               {/* Pagination Dots */}
//               {maxGalleryIndex > 0 && (
//                 <div className="mt-8 flex items-center justify-center gap-2">
//                   {Array.from({ length: maxGalleryIndex + 1 }).map(
//                     (_, dotIdx) => {
//                       const isActive = dotIdx === galleryIndex;
//                       return (
//                         <button
//                           key={dotIdx}
//                           type="button"
//                           onClick={() => setGalleryIndex(dotIdx)}
//                           aria-label={`Show gallery slide ${dotIdx + 1}`}
//                           aria-current={isActive ? "true" : undefined}
//                           className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1883D8] ${
//                             isActive
//                               ? "w-8 bg-[#1883D8]"
//                               : "w-2 bg-white/25 hover:bg-white/50"
//                           }`}
//                         />
//                       );
//                     },
//                   )}
//                 </div>
//               )}

//               {/* Subtle helper note visible until real images are added */}
//               {safeGalleryItems.every((item) => !item.src) && (
//                 <p className="mt-5 text-center text-xs font-medium text-slate-400">
//                   Reserved gallery space · Add photos in{" "}
//                   <span className="text-[#DCEBFA]">DEFAULT_GALLERY_ITEMS</span>{" "}
//                   or pass your custom component via{" "}
//                   <span className="text-[#DCEBFA]">galleryContent</span>.
//                 </p>
//               )}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* =====================================================================
//           FULLSCREEN CORPORATE FILM LIGHTBOX MODAL (No alert()/confirm())
//           ===================================================================== */}
//       <AnimatePresence>
//         {isVideoOpen && (
//           <motion.div
//             role="dialog"
//             aria-modal="true"
//             aria-label={filmTitle}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             onClick={() => setIsVideoOpen(false)}
//             className="fixed inset-0 z-50 flex items-center justify-center bg-[#061526]/90 p-4 backdrop-blur-md sm:p-6"
//           >
//             <motion.div
//               initial={{ opacity: 0, scale: 0.94, y: 16 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.96, y: 10 }}
//               transition={{ duration: 0.3, ease: easeOutExpo }}
//               onClick={(e) => e.stopPropagation()}
//               className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#0A2540] shadow-2xl"
//             >
//               {/* Close Button */}
//               <button
//                 type="button"
//                 onClick={() => setIsVideoOpen(false)}
//                 aria-label="Close corporate film player"
//                 className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0A2540]/80 text-white backdrop-blur transition-colors hover:border-white hover:bg-[#1883D8] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/50"
//               >
//                 <X className="h-5 w-5" aria-hidden="true" />
//               </button>

//               {videoSrc ? (
//                 <video
//                   src={videoSrc}
//                   poster={posterSrc || undefined}
//                   controls
//                   autoPlay
//                   playsInline
//                   className="aspect-video w-full bg-black object-contain"
//                 />
//               ) : (
//                 <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#081C30] via-[#0A2540] to-[#113A63] p-8 text-center">
//                   <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#DCEBFA]">
//                     <Film className="h-8 w-8" aria-hidden="true" />
//                   </div>
//                   <div className="max-w-md">
//                     <h4 className="text-xl font-extrabold text-white sm:text-2xl">
//                       {filmTitle}
//                     </h4>
//                     <p className="mt-2 text-sm leading-relaxed text-slate-300">
//                       This fullscreen player is ready. Pass your MP4/WebM file
//                       through the{" "}
//                       <span className="font-semibold text-[#DCEBFA]">
//                         videoSrc
//                       </span>{" "}
//                       prop (or update{" "}
//                       <span className="font-semibold text-[#DCEBFA]">
//                         DEFAULT_CORPORATE_FILM.videoSrc
//                       </span>
//                       ) to enable autoplay background film and full cinema
//                       playback.
//                     </p>
//                   </div>
//                 </div>
//               )}
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };

// export default WhyChooseUsSection;

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cog,
  Image as ImageIcon,
  Layers,
  Palette,
  Recycle,
  Sparkles,
  Truck,
} from "lucide-react";
import DroneShot from "../../assets/images/drone-shot.jpeg";
import Hero from "./components/Hero";

/**
 * Shared CarryB easing curve consistent with ParallaxSection, SectionThree,
 * About, Contact, and Footer.
 */
const easeOutExpo = [0.22, 1, 0.36, 1];

/* ============================================================================
 * DROP-IN MEDIA CONFIGURATION
 * ============================================================================ */

const DEFAULT_CORPORATE_FILM = {
  videoSrc:
    "https://res.cloudinary.com/wegs4bkr/video/upload/f_auto,q_auto/v1798028455/Carryb_Corperate_Film_for_website.mp4",
  posterSrc:
    "https://res.cloudinary.com/wegs4bkr/video/upload/so_0,f_auto,q_auto/v1798028455/Carryb_Corperate_Film_for_website.jpg",
  title: "CarryB Corporate Film",
  subtitle:
    "Inside our Udumalpet & Madathikulam automated manufacturing facility",
};

const DEFAULT_FACILITY_IMAGE = {
  src: DroneShot,
  alt: "CarryB manufacturing facility engineer beside kraft paper reel",
  slotLabel: "Image 01 · Add Facility Image",
  title: "Manufacturing Facility Portrait",
  hint: "Portrait or square photo of your engineer, paper reels, or plant floor (4:5 or 1:1 ratio recommended).",
};

const DEFAULT_GALLERY_ITEMS = [
  {
    id: "gallery-1",
    src: null,
    slotLabel: "Gallery 01",
    title: "Handle Finishing & Quality Check",
    hint: "Photo of bag finishing or quality inspection team (4:3 ratio).",
  },
  {
    id: "gallery-2",
    src: null,
    slotLabel: "Gallery 02",
    title: "Automated Bag Making Floor",
    hint: "Wide photo of operators running the paper bag line (4:3 ratio).",
  },
  {
    id: "gallery-3",
    src: null,
    slotLabel: "Gallery 03",
    title: "Finished Paper Bag Inspection",
    hint: "Close-up of CarryB finished bags ready for packing (4:3 ratio).",
  },
  {
    id: "gallery-4",
    src: null,
    slotLabel: "Gallery 04",
    title: "Flexo 4-Colour Reel-to-Reel Printer",
    hint: "Photo of the high-precision Flexo 4-colour print platform.",
  },
  {
    id: "gallery-5",
    src: null,
    slotLabel: "Gallery 05",
    title: "Slitter Re-Winder Operations",
    hint: "Photo of kraft reel slitting and precision rewinding.",
  },
  {
    id: "gallery-6",
    src: null,
    slotLabel: "Gallery 06",
    title: "Bulk Dispatch & Transit Staging",
    hint: "Photo of wholesale orders packed for distribution.",
  },
];

/* ============================================================================
 * MANUFACTURING METRICS & WHY CHOOSE US ACCORDION DATA
 * ============================================================================ */

const facilitySpecs = [
  {
    value: "5 Lines",
    label: "High-tech bag making machines",
  },
  {
    value: "4-Colour",
    label: "Flexo reel-to-reel printing",
  },
  {
    value: "100%",
    label: "Recyclable including handles",
  },
  {
    value: "80%+",
    label: "Post-consumer recycled option",
  },
];

const whyChooseAccordionItems = [
  {
    id: "high-tech-machinery",
    code: "01",
    tag: "Automation & Capacity",
    title: "Five high-tech paper bag making machines under one roof",
    icon: Cog,
    summary:
      "Our expansive manufacturing facility in Udumalpet, Tamil Nadu, runs five high-tech paper bag making machines alongside a slitter re-winder—delivering consistent dimensional accuracy, strong folds, and rapid turnaround across both bespoke retail runs and large wholesale orders.",
    highlights: [
      "Five dedicated automated production lines",
      "Integrated slitter re-winder for reel sizing",
      "Built for instant and wholesale fulfillment",
    ],
  },
  {
    id: "flexo-printing",
    code: "02",
    tag: "Print Precision",
    title: "High-precision Flexo 4-colour reel-to-reel printing platform",
    icon: Palette,
    summary:
      "Every custom printed CarryB bag is produced on a fully automatic Flexo 4-colour printing platform. The automated reel-to-reel process achieves sharper ink adhesion, vibrant brand reproduction, and a clean surficial finish across customized bag formats.",
    highlights: [
      "Fully automatic 4-colour Flexo platform",
      "Superior ink adhesion & uniform surface finish",
      "Crisp branding tailored to client specifications",
    ],
  },
  {
    id: "virgin-vs-recycled",
    code: "03",
    tag: "Material Integrity",
    title: "Virgin fibre & 100% recyclable paper bag options",
    icon: Recycle,
    summary:
      "We give brands the freedom to choose between virgin and recycled paper based on application needs. Virgin paper is produced by chemically or mechanically separating cellulose fibres from wood or fibre crops without recycled material. Our recyclable paper bags are either 100% recyclable including handles, or contain at least 80% post-consumer recycled paper content.",
    highlights: [
      "Virgin cellulose fibre grades for specialty finishes",
      "100% recyclable options including twisted/flat handles",
      "Minimum 80% post-consumer recycled paper content",
    ],
  },
  {
    id: "circular-ecosystem",
    code: "04",
    tag: "Group Strength",
    title: "Backed by Aditya Papers' closed-loop raw material network",
    icon: Layers,
    summary:
      "Unlike standalone converters, CarryB is anchored by Aditya Papers (authorized dealer for TNPL, Gayathri Sakthi & 6+ premier Indian mills) and Aditya Fibers (Kerala's first fully automatic baling unit recovering 50–75 MT daily)—guaranteeing uninterrupted paper supply and reliable quality.",
    highlights: [
      "Direct sourcing from 8 major Indian paper mills",
      "24,000 tons/year recycled feedstock via Aditya Fibers",
      "Consistent bulk pricing & dependable lead times",
    ],
  },
  {
    id: "custom-specs",
    code: "05",
    tag: "Tailored Execution",
    title: "Engineered strictly to your brand & industry specifications",
    icon: Sparkles,
    summary:
      "From apparel boutiques and luxury retail counters to food chains, groceries, and wholesalers, every CarryB bag is designed around load strength, handle ergonomics, paper GSM, and visual positioning—turning everyday packaging into a lasting lifestyle expression.",
    highlights: [
      "Custom sizes, GSM grades & handle configurations",
      "Food, apparel, grocery & luxury brand ready",
      "Form and function balanced for shelf impact",
    ],
  },
  {
    id: "licensed-logistics",
    code: "06",
    tag: "Reliability & Reach",
    title: "Fully licensed facility with skilled manpower & transit readiness",
    icon: Truck,
    summary:
      "With all required statutory clearances and licenses in place, our modern plant pairs cutting-edge technology with experienced operators and dedicated transit provisions—ensuring smooth, on-schedule dispatch across Kerala, Tamil Nadu, and pan-India clients.",
    highlights: [
      "Full regulatory licensing & quality assurance",
      "Skilled operations team across our 150+ workforce",
      "Dedicated transit staging for timely delivery",
    ],
  },
];

/* ============================================================================
 * REUSABLE HELPER: Drop-In Image Frame Placeholder
 * ============================================================================ */

const MediaSlot = ({
  src = null,
  alt = "",
  slotLabel,
  title,
  hint,
  aspectClass = "aspect-[4/3]",
  theme = "light",
  roundedClass = "rounded-3xl",
}) => {
  if (src) {
    return (
      <div
        className={`relative w-full overflow-hidden ${roundedClass} ${aspectClass} ${
          theme === "dark" ? "bg-[#0D2E50]" : "bg-[#EAF3FC]"
        }`}
      >
        <img
          src={src}
          alt={alt || title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    );
  }

  const isDark = theme === "dark";

  return (
    <div
      role="img"
      aria-label={`${slotLabel}: ${title}`}
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden border border-dashed p-6 text-center ${roundedClass} ${aspectClass} ${
        isDark
          ? "border-white/20 bg-gradient-to-br from-[#0D2E50]/90 via-[#0A2540] to-[#113A63]/75 text-white"
          : "border-[#1883D8]/40 bg-gradient-to-br from-[#F7FAFD] via-[#EEF6FD] to-[#DCEBFA]/70 text-[#0B2239]"
      }`}
    >
      <div
        aria-hidden="true"
        style={{
          backgroundImage: isDark
            ? "radial-gradient(rgba(220,235,250,0.14) 1px, transparent 1px)"
            : "radial-gradient(rgba(24,131,216,0.16) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
        className="pointer-events-none absolute inset-0 opacity-75"
      />

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-4 top-4 h-3.5 w-3.5 border-l-2 border-t-2 ${
          isDark ? "border-[#1883D8]/70" : "border-[#1883D8]/50"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-4 top-4 h-3.5 w-3.5 border-r-2 border-t-2 ${
          isDark ? "border-[#1883D8]/70" : "border-[#1883D8]/50"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-4 left-4 h-3.5 w-3.5 border-b-2 border-l-2 ${
          isDark ? "border-[#1883D8]/70" : "border-[#1883D8]/50"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-4 right-4 h-3.5 w-3.5 border-b-2 border-r-2 ${
          isDark ? "border-[#1883D8]/70" : "border-[#1883D8]/50"
        }`}
      />

      <div className="relative z-10 flex max-w-xs flex-col items-center gap-2.5">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${
            isDark
              ? "bg-white/10 text-[#DCEBFA] ring-1 ring-white/15"
              : "bg-white text-[#1883D8] ring-1 ring-[#DCEBFA]"
          }`}
        >
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
        </div>

        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
            isDark
              ? "bg-[#1883D8]/20 text-[#DCEBFA] ring-1 ring-white/10"
              : "bg-white/95 text-[#1883D8] ring-1 ring-[#DCEBFA]"
          }`}
        >
          {slotLabel}
        </span>

        <p
          className={`text-sm font-bold sm:text-[15px] ${
            isDark ? "text-white" : "text-[#0B2239]"
          }`}
        >
          {title}
        </p>

        {hint && (
          <p
            className={`text-xs leading-relaxed ${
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

/* ============================================================================
 * MAIN COMPONENT: WhyChooseUsSection (`id="why-choose-us"`)
 * ============================================================================ */

const WhyChooseUsSection = ({
  videoSrc = DEFAULT_CORPORATE_FILM.videoSrc,
  posterSrc = DEFAULT_CORPORATE_FILM.posterSrc,
  filmTitle = DEFAULT_CORPORATE_FILM.title,
  filmSubtitle = DEFAULT_CORPORATE_FILM.subtitle,
  facilityImageSrc = DEFAULT_FACILITY_IMAGE.src,
  galleryItems = DEFAULT_GALLERY_ITEMS,
  galleryContent = null,
}) => {
  const [openAccordionId, setOpenAccordionId] = useState(
    whyChooseAccordionItems[0].id,
  );
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);
  const swipeStartXRef = useRef(null);

  const safeGalleryItems =
    Array.isArray(galleryItems) && galleryItems.length > 0
      ? galleryItems
      : DEFAULT_GALLERY_ITEMS;

  useEffect(() => {
    const updateVisibleCards = () => {
      const width = window.innerWidth;
      if (width < 640) setVisibleCards(1);
      else if (width < 1024) setVisibleCards(2);
      else setVisibleCards(3);
    };
    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);
    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  const maxGalleryIndex = Math.max(0, safeGalleryItems.length - visibleCards);

  useEffect(() => {
    setGalleryIndex((prev) => Math.min(prev, maxGalleryIndex));
  }, [maxGalleryIndex]);

  const handleSmoothScroll = (event, targetId) => {
    try {
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch {
      // Fallback to native browser anchor behavior
    }
  };

  const handleToggleAccordion = (id) => {
    setOpenAccordionId((prev) => (prev === id ? null : id));
  };

  const handlePrevGallery = () => {
    setGalleryIndex((prev) => (prev <= 0 ? maxGalleryIndex : prev - 1));
  };

  const handleNextGallery = () => {
    setGalleryIndex((prev) => (prev >= maxGalleryIndex ? 0 : prev + 1));
  };

  const handleGalleryPointerDown = (event) => {
    swipeStartXRef.current = event.clientX;
  };

  const handleGalleryPointerUp = (event) => {
    if (swipeStartXRef.current === null) return;
    const dx = event.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(dx) < 48) return;
    if (dx < 0) handleNextGallery();
    else handlePrevGallery();
  };

  const cardWidthPercent = 100 / visibleCards;

  return (
    <section
      id="why-choose-us"
      aria-label="Why Choose Us and Manufacturing Facility"
      className="relative w-full overflow-x-clip text-[#0B2239]"
    >
      <Hero
        videoSrc={videoSrc}
        posterSrc={posterSrc}
        filmTitle={filmTitle}
        filmSubtitle={filmSubtitle}
        onExploreClick={(e) =>
          handleSmoothScroll(e, "manufacturing-facility-overview")
        }
      />

      {/* =====================================================================
          BAND 2: MANUFACTURING FACILITY OVERVIEW
          ===================================================================== */}
      <div
        id="manufacturing-facility-overview"
        className="w-full bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: easeOutExpo }}
              className="lg:col-span-6"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-8 rounded-full bg-[#1883D8]"
                />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                  Precision Packaging Engineering
                </span>
              </div>

              <h3 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-5xl">
                Manufacturing <span className="text-[#1883D8]">Facility</span>
              </h3>

              <p className="mt-6 text-base leading-relaxed text-[#475569] sm:text-[17px]">
                Our expansive manufacturing facility in Udumalpet, Tamil Nadu,
                consists of five high-tech paper bag making machines, a 4 colour
                reel to reel printer and slitter re-winder that together
                manufacture CarryB&apos;s range of products containing both
                virgin and recycled paper bags designed as per client
                specifications. It is of significance that CarryB&apos;s custom
                printed bags are created on a high precision Flexo 4 colour
                printing platform, a fully automatic machine that enables more
                efficient adhesion and surficial finish on all types of
                customized bags.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                Virgin paper is manufactured by chemically or mechanically
                separating cellulose fibres from wood or fibre crops and does
                not contain any recycled material. Recyclable paper bags on the
                other hand are either 100% recyclable including the handles, or
                contain at least 80% post-consumer recycled paper content.
              </p>

              <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#DCEBFA] pt-7 sm:grid-cols-4">
                {facilitySpecs.map((spec) => (
                  <div key={spec.value}>
                    <p className="text-2xl font-extrabold tracking-tight text-[#0A2540] sm:text-[26px]">
                      {spec.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[#64748B]">
                      {spec.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.1, ease: easeOutExpo }}
              className="group relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none lg:pl-8"
            >
              <MediaSlot
                src={facilityImageSrc}
                alt={DEFAULT_FACILITY_IMAGE.alt}
                slotLabel={DEFAULT_FACILITY_IMAGE.slotLabel}
                title={DEFAULT_FACILITY_IMAGE.title}
                hint={DEFAULT_FACILITY_IMAGE.hint}
                aspectClass="aspect-[4/4] sm:aspect-[5/4] lg:aspect-[4/4]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          BAND 3: WHY CHOOSE US — INTERACTIVE ACCORDION
          ===================================================================== */}
      <div className="w-full border-y border-[#DCEBFA] bg-[#F4F8FC] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: easeOutExpo }}
              className="lg:sticky lg:top-24 lg:col-span-5"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-8 rounded-full bg-[#1883D8]"
                />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                  Why Choose CarryB
                </span>
              </div>

              <h3 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-[42px]">
                Built for strength, print clarity &amp;{" "}
                <span className="text-[#1883D8]">sustainable scale.</span>
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                Every advantage of partnering with CarryB is backed by owned
                machinery, precision printing, and an integrated paper supply
                ecosystem across Kerala and Tamil Nadu.
              </p>

              <div className="relative mt-8 overflow-hidden rounded-3xl border border-[#0A2540] bg-[#0A2540] p-6 text-white shadow-lg shadow-[#0A2540]/15 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#1883D8]/30 blur-2xl"
                />
                <div className="relative z-10">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
                    Need custom specs or wholesale quotes?
                  </p>
                  <p className="mt-2 text-lg font-extrabold leading-snug text-white">
                    Share your bag dimensions, paper GSM, and print artwork with
                    our manufacturing team.
                  </p>
                  <motion.a
                    href="#Contact"
                    onClick={(e) => handleSmoothScroll(e, "Contact")}
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="group mt-5 inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2540] shadow-md transition-colors hover:bg-[#1883D8] hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
                  >
                    <span>Talk to our team</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            <div className="space-y-3.5 lg:col-span-7">
              {whyChooseAccordionItems.map((item, idx) => {
                const Icon = item.icon;
                const isOpen = openAccordionId === item.id;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.05,
                      ease: easeOutExpo,
                    }}
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 sm:rounded-3xl ${
                      isOpen
                        ? "border-[#1883D8]/50 bg-white shadow-lg shadow-[#0A2540]/5"
                        : "border-[#DCEBFA] bg-white/85 hover:border-[#1883D8]/40 hover:bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      id={`why-accordion-btn-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`why-accordion-panel-${item.id}`}
                      onClick={() => handleToggleAccordion(item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#1883D8]/25 sm:p-6"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 sm:h-12 sm:w-12 ${
                            isOpen
                              ? "bg-[#1883D8] text-white shadow-sm shadow-[#1883D8]/30"
                              : "bg-[#DCEBFA] text-[#1883D8]"
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-[#1883D8]">
                              {item.code}
                            </span>
                            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#64748B]">
                              {item.tag}
                            </span>
                          </div>
                          <h4
                            className={`mt-1 text-base font-extrabold leading-snug tracking-tight transition-colors sm:text-lg ${
                              isOpen ? "text-[#0A2540]" : "text-[#0B2239]"
                            }`}
                          >
                            {item.title}
                          </h4>
                        </div>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 border-[#1883D8] bg-[#DCEBFA]/60 text-[#1883D8]"
                            : "border-[#DCEBFA] bg-[#F7FAFD] text-[#475569]"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`why-accordion-panel-${item.id}`}
                          role="region"
                          aria-labelledby={`why-accordion-btn-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: easeOutExpo }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#DCEBFA]/80 px-5 pb-6 pt-4 sm:px-6 sm:pl-[88px]">
                            <p className="text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                              {item.summary}
                            </p>

                            <ul className="mt-4 flex flex-wrap gap-2">
                              {item.highlights.map((chip) => (
                                <li
                                  key={chip}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEBFA] bg-[#F4F8FC] px-3 py-1 text-xs font-semibold text-[#0A2540]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-[#1883D8]"
                                  />
                                  <span>{chip}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          BAND 4: FACTORY GALLERY — CARRYB'S MANUFACTURING JOURNEY
          ===================================================================== */}
      <div className="relative w-full overflow-hidden bg-[#0A2540] py-20 text-white sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-24 top-0 h-[400px] w-[400px] rounded-full bg-[#1883D8]/20 blur-3xl" />
          <div className="absolute -bottom-28 -right-20 h-[420px] w-[420px] rounded-full bg-[#164E85]/35 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:mb-12 md:flex-row md:items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: easeOutExpo }}
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-8 rounded-full bg-[#1883D8]"
                />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#DCEBFA]">
                  Factory Gallery
                </span>
              </div>

              <h3 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
                CarryB&apos;s Manufacturing{" "}
                <span className="text-[#DCEBFA]">Journey</span>
              </h3>
            </motion.div>

            {!galleryContent && maxGalleryIndex > 0 && (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrevGallery}
                  aria-label="Previous gallery slide"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors duration-200 hover:border-[#1883D8] hover:bg-[#1883D8] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextGallery}
                  aria-label="Next gallery slide"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors duration-200 hover:border-[#1883D8] hover:bg-[#1883D8] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {galleryContent ? (
            <div className="w-full">{galleryContent}</div>
          ) : (
            <div>
              <div
                onPointerDown={handleGalleryPointerDown}
                onPointerUp={handleGalleryPointerUp}
                className="overflow-hidden touch-pan-y select-none"
              >
                <motion.div
                  animate={{ x: `-${galleryIndex * cardWidthPercent}%` }}
                  transition={{ duration: 0.55, ease: easeOutExpo }}
                  className="-mx-2.5 flex sm:-mx-3"
                >
                  {safeGalleryItems.map((item, idx) => (
                    <div
                      key={item.id || idx}
                      style={{ flex: `0 0 ${cardWidthPercent}%` }}
                      className="min-w-0 px-2.5 sm:px-3"
                    >
                      <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-2.5 transition-colors duration-300 hover:border-[#1883D8]/60 sm:p-3">
                        <MediaSlot
                          src={item.src}
                          alt={item.alt || item.title}
                          slotLabel={
                            item.slotLabel ||
                            `Gallery ${String(idx + 1).padStart(2, "0")}`
                          }
                          title={item.title}
                          hint={item.hint}
                          theme="dark"
                          roundedClass="rounded-2xl"
                          aspectClass="aspect-[4/3]"
                        />

                        {item.title && (
                          <div className="flex items-center justify-between gap-3 px-2 pb-1.5 pt-3.5">
                            <p className="truncate text-sm font-bold text-white">
                              {item.title}
                            </p>
                            <span className="shrink-0 font-mono text-[11px] font-bold text-[#1883D8]">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {maxGalleryIndex > 0 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  {Array.from({ length: maxGalleryIndex + 1 }).map(
                    (_, dotIdx) => {
                      const isActive = dotIdx === galleryIndex;
                      return (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => setGalleryIndex(dotIdx)}
                          aria-label={`Show gallery slide ${dotIdx + 1}`}
                          aria-current={isActive ? "true" : undefined}
                          className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1883D8] ${
                            isActive
                              ? "w-8 bg-[#1883D8]"
                              : "w-2 bg-white/25 hover:bg-white/50"
                          }`}
                        />
                      );
                    },
                  )}
                </div>
              )}

              {safeGalleryItems.every((item) => !item.src) && (
                <p className="mt-5 text-center text-xs font-medium text-slate-400">
                  Reserved gallery space · Add photos in{" "}
                  <span className="text-[#DCEBFA]">DEFAULT_GALLERY_ITEMS</span>{" "}
                  or pass your custom component via{" "}
                  <span className="text-[#DCEBFA]">galleryContent</span>.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
