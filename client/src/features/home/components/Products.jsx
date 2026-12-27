// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { motion } from "motion/react";
// import { ArrowRight, MoveHorizontal } from "lucide-react";
// import CircularGallery from "../../../components/CircularGallery";
// const productModules = import.meta.glob(
//   "../../../assets/images/products/*.{jpg,jpeg,png,webp}",
//   { eager: true, import: "default" },
// );

// const products = Object.entries(productModules)
//   .sort(([a], [b]) => a.localeCompare(b))
//   .map(([, image], index) => ({
//     image,
//     text: `Product ${String(index + 1).padStart(2, "0")}`,
//     description: "Eco-friendly CarryB paper packaging crafted for modern brands.",
//   }));

// const easeOutExpo = [0.22, 1, 0.36, 1];

// const Products = () => {
//   const navigate = useNavigate();

//   return (
//     <section
//       id="Products"
//       className="relative w-full overflow-hidden border-y border-white/10 bg-[#0A2540] py-20 text-white sm:py-24 lg:py-28"
//     >
//       {/* Subtle Ambient Mesh matching SectionThree's dark card */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 overflow-hidden"
//       >
//         <div
//           style={{
//             backgroundImage:
//               "linear-gradient(120deg, #092038 0%, #0A2540 35%, #113A63 65%, #0A2540 100%)",
//           }}
//           className="absolute inset-0"
//         />
//         <motion.div
//           animate={{
//             x: ["-15%", "25%", "-10%", "-15%"],
//             y: ["-15%", "20%", "5%", "-15%"],
//             scale: [1, 1.2, 0.95, 1],
//           }}
//           transition={{
//             duration: 14,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#164E85]/55 via-[#1883D8]/25 to-transparent blur-3xl will-change-transform"
//         />
//         <motion.div
//           animate={{
//             x: ["20%", "-25%", "10%", "20%"],
//             y: ["15%", "-20%", "20%", "15%"],
//             scale: [1.05, 0.92, 1.18, 1.05],
//           }}
//           transition={{
//             duration: 16,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//           className="absolute -bottom-28 -right-16 h-[460px] w-[460px] rounded-full bg-gradient-to-bl from-[#134678]/55 via-[#1883D8]/20 to-transparent blur-3xl will-change-transform"
//         />
//       </div>

//       <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-12">
//           <motion.div
//             initial={{ opacity: 0, y: 24 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.75, ease: easeOutExpo }}
//             className="max-w-2xl"
//           >
//             <div className="mb-3 flex items-center gap-2.5">
//               <span
//                 aria-hidden="true"
//                 className="h-[2px] w-8 rounded-full bg-[#1883D8]"
//               />
//               <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
//                 Our Products
//               </span>
//             </div>

//             <h2 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
//               Explore our range of{" "}
//               <span className="text-[#DCEBFA]">sustainable packaging.</span>
//             </h2>
//           </motion.div>

//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
//             className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base"
//           >
//             Discover thoughtfully crafted paper bags, cotton bags, and custom
//             packaging built for everyday strength and lasting brand presence.
//           </motion.p>
//         </div>

//         {/* Crisp Theme Divider */}
//         <div aria-hidden="true" className="h-px w-full bg-white/10" />

//         {/* Circular Gallery Stage */}
//         <motion.div
//           initial={{ opacity: 0, y: 28 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.15 }}
//           transition={{ duration: 0.85, delay: 0.1, ease: easeOutExpo }}
//           className="mt-6 h-[420px] w-full sm:mt-8 sm:h-[520px] lg:h-[600px]"
//         >
//           <CircularGallery
//             items={products}
//             bend={2}
//             textColor="#ffffff"
//             borderRadius={0.06}
//             font="600 26px Figtree"
//             scrollSpeed={2}
//             scrollEase={0.05}
//             itemSize={1}
//             itemAspect={0.78}
//             gap={0.3}
//             wave={1}
//             fadeEdges={0.12}
//             shadow={0.2}
//             grayscale={false}
//             showTitles={true}
//             snap={true}
//             autoScroll={0}
//             openOnClick={true}
//           />
//         </motion.div>

//         {/* Bottom Utility Bar: Interaction Cue + CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.7, delay: 0.15, ease: easeOutExpo }}
//           className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row"
//         >
//           <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300">
//             <MoveHorizontal
//               className="h-4 w-4 text-[#1883D8]"
//               aria-hidden="true"
//             />
//             <span>Drag or scroll to browse · Click any item for details</span>
//           </div>

//           <motion.button
//             type="button"
//             onClick={() => navigate("/our-products")}
//             whileHover={{ scale: 1.03, y: -2 }}
//             whileTap={{ scale: 0.97 }}
//             className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A2540] shadow-lg shadow-black/15 transition-colors duration-300 hover:bg-[#1883D8] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
//           >
//             <span>Explore</span>
//             <ArrowRight
//               className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
//               aria-hidden="true"
//             />
//           </motion.button>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Products;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import CircularGallery from "../../../components/CircularGallery";

const productModules = import.meta.glob(
  "../../../assets/images/products/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);

const RAW_PRODUCTS = Object.entries(productModules)
  .filter(([path]) => {
    const fileName =
      path
        .split("/")
        .pop()
        ?.replace(/\.[^.]+$/, "") ?? "";
    return !/\d/.test(fileName);
  })
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, image], index) => ({
    image,
    text: `Product ${String(index + 1).padStart(2, "0")}`,
    description:
      "Eco-friendly CarryB paper packaging crafted for modern brands.",
  }));

const easeOutExpo = [0.22, 1, 0.36, 1];

// Output studio texture settings matching CircularGallery's 1:1 square itemAspect
const STUDIO_CANVAS_SIZE = 900;
const BAG_FILL_RATIO = 0.8; // Keeps a balanced 10% breathing margin around every bag
const SCAN_MAX_DIM = 256; // Fast downsampled bounds scan so normalization takes milliseconds

/**
 * Loads an image URL into an HTMLImageElement.
 */
const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/**
 * Detects the visual bounding box of the bag inside a white or transparent studio image.
 * Trims uneven excess whitespace so every product renders at a consistent visual scale
 * while preserving white twisted handles and subtle base shadows.
 */
const detectProductBounds = (img) => {
  const natW = img.naturalWidth;
  const natH = img.naturalHeight;

  const scale = Math.min(1, SCAN_MAX_DIM / Math.max(natW, natH));
  const scanW = Math.max(1, Math.round(natW * scale));
  const scanH = Math.max(1, Math.round(natH * scale));

  const scanCanvas = document.createElement("canvas");
  scanCanvas.width = scanW;
  scanCanvas.height = scanH;
  const ctx = scanCanvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, scanW, scanH);

  const { data } = ctx.getImageData(0, 0, scanW, scanH);

  const readPixel = (x, y) => {
    const idx = (y * scanW + x) * 4;
    return [data[idx], data[idx + 1], data[idx + 2], data[idx + 3]];
  };

  // Sample slightly inset corner pixels to avoid edge compression artifacts
  const insetX = Math.min(2, scanW - 1);
  const insetY = Math.min(2, scanH - 1);
  const corners = [
    readPixel(insetX, insetY),
    readPixel(scanW - 1 - insetX, insetY),
    readPixel(insetX, scanH - 1 - insetY),
    readPixel(scanW - 1 - insetX, scanH - 1 - insetY),
  ];

  const transparentCorners = corners.filter(([, , , a]) => a < 240).length;
  const isTransparentBg = transparentCorners >= 3;
  const isWhiteBg =
    !isTransparentBg &&
    corners.every(
      ([r, g, b, a]) => a >= 240 && r >= 232 && g >= 232 && b >= 232,
    );

  // Full-bleed non-white photo: keep full image intact without trimming
  if (!isTransparentBg && !isWhiteBg) {
    return {
      sx: 0,
      sy: 0,
      sw: natW,
      sh: natH,
      bgFill: "#FFFFFF",
    };
  }

  // Average the sampled near-white corners so the padded canvas matches seamlessly
  const avgR = Math.round(
    corners.reduce((sum, [r]) => sum + r, 0) / corners.length,
  );
  const avgG = Math.round(
    corners.reduce((sum, [, g]) => sum + g, 0) / corners.length,
  );
  const avgB = Math.round(
    corners.reduce((sum, [, , b]) => sum + b, 0) / corners.length,
  );
  const bgFill = isWhiteBg ? `rgb(${avgR}, ${avgG}, ${avgB})` : "#FFFFFF";

  let minX = scanW;
  let minY = scanH;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < scanH; y++) {
    for (let x = 0; x < scanW; x++) {
      const idx = (y * scanW + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      const isSubjectPixel = isTransparentBg
        ? a > 12
        : Math.abs(r - avgR) > 10 ||
          Math.abs(g - avgG) > 10 ||
          Math.abs(b - avgB) > 10;

      if (isSubjectPixel) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // Fallback if image is blank or threshold matched nothing
  if (maxX < minX || maxY < minY) {
    return { sx: 0, sy: 0, sw: natW, sh: natH, bgFill };
  }

  // Add a small 2% safety bleed so white handles & subtle shadows are never clipped
  const bleedX = natW * 0.02;
  const bleedY = natH * 0.02;
  const sx = Math.max(0, Math.floor(minX / scale - bleedX));
  const sy = Math.max(0, Math.floor(minY / scale - bleedY));
  const ex = Math.min(natW, Math.ceil((maxX + 1) / scale + bleedX));
  const ey = Math.min(natH, Math.ceil((maxY + 1) / scale + bleedY));

  return {
    sx,
    sy,
    sw: Math.max(1, ex - sx),
    sh: Math.max(1, ey - sy),
    bgFill,
  };
};

/**
 * Normalizes any product image onto a clean 1:1 square studio canvas
 * so CircularGallery renders every bag centered, uncropped, and visually uniform.
 */
const normalizeProductImage = async (src) => {
  try {
    const img = await loadImage(src);
    const { sx, sy, sw, sh, bgFill } = detectProductBounds(img);

    const outCanvas = document.createElement("canvas");
    outCanvas.width = STUDIO_CANVAS_SIZE;
    outCanvas.height = STUDIO_CANVAS_SIZE;
    const ctx = outCanvas.getContext("2d");

    // Fill studio background matching the photo's white backdrop
    ctx.fillStyle = bgFill;
    ctx.fillRect(0, 0, STUDIO_CANVAS_SIZE, STUDIO_CANVAS_SIZE);

    // Preserve exact aspect ratio while fitting inside the uniform inner studio box
    const maxInner = STUDIO_CANVAS_SIZE * BAG_FILL_RATIO;
    const fitScale = Math.min(maxInner / sw, maxInner / sh);
    const dw = sw * fitScale;
    const dh = sh * fitScale;
    const dx = (STUDIO_CANVAS_SIZE - dw) / 2;
    const dy = (STUDIO_CANVAS_SIZE - dh) / 2;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);

    const blob = await new Promise((resolve) =>
      outCanvas.toBlob(resolve, "image/webp", 0.92),
    );

    if (blob) {
      return { url: URL.createObjectURL(blob), isObjectUrl: true };
    }
    return { url: outCanvas.toDataURL("image/png"), isObjectUrl: false };
  } catch {
    // Gracefully fall back to the original image if canvas access fails
    return { url: src, isObjectUrl: false };
  }
};

const Products = () => {
  const navigate = useNavigate();
  const [normalizedProducts, setNormalizedProducts] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 639px)").matches
      : false,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const handleChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Normalize all product textures once so CircularGallery mounts with uniform studio cards
  useEffect(() => {
    let cancelled = false;
    const createdObjectUrls = [];

    const buildNormalizedProducts = async () => {
      const processed = await Promise.all(
        RAW_PRODUCTS.map(async (item) => {
          const { url, isObjectUrl } = await normalizeProductImage(item.image);
          if (isObjectUrl) createdObjectUrls.push(url);
          return { ...item, image: url };
        }),
      );

      if (cancelled) {
        createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
        return;
      }

      setNormalizedProducts(processed);
    };

    buildNormalizedProducts();

    return () => {
      cancelled = true;
      createdObjectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  return (
    <section
      id="Products"
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#0A2540] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Mesh matching SectionThree's dark card */}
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
          className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#164E85]/55 via-[#1883D8]/25 to-transparent blur-3xl will-change-transform"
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
          className="absolute -bottom-28 -right-16 h-[460px] w-[460px] rounded-full bg-gradient-to-bl from-[#134678]/55 via-[#1883D8]/20 to-transparent blur-3xl will-change-transform"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="max-w-2xl"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#1883D8]"
              />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
                Our Products
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Explore our range of{" "}
              <span className="text-[#DCEBFA]">sustainable packaging.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
            className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            Discover thoughtfully crafted paper bags, cotton bags, and custom
            packaging built for everyday strength and lasting brand presence.
          </motion.p>
        </div>

        {/* Crisp Theme Divider */}
        <div aria-hidden="true" className="h-px w-full bg-white/10" />

        {/* Circular Gallery Stage */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, delay: 0.1, ease: easeOutExpo }}
          className="mt-6 h-[420px] w-full sm:mt-8 sm:h-[520px] lg:h-[600px]"
        >
          {normalizedProducts ? (
            <CircularGallery
              items={normalizedProducts}
              bend={2}
              textColor="#ffffff"
              borderRadius={0.06}
              font="600 26px Figtree"
              scrollSpeed={2}
              scrollEase={0.05}
              itemSize={1}
              itemAspect={1}
              gap={isMobile ? 0.18 : 0.3}
              wave={1}
              fadeEdges={isMobile ? 0.06 : 0.12}
              shadow={0.2}
              grayscale={false}
              showTitles={true}
              snap={true}
              autoScroll={0}
              scrollWithPage={isMobile ? false : 0.45}
              openOnClick={true}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center gap-6 px-4">
              {[0, 1, 2].map((skeletonIdx) => (
                <div
                  key={skeletonIdx}
                  className="aspect-square w-56 animate-pulse rounded-2xl border border-white/10 bg-white/[0.06] sm:w-64 lg:w-72"
                />
              ))}
            </div>
          )}
        </motion.div>

        {/* Bottom Utility Bar: Interaction Cue + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15, ease: easeOutExpo }}
          className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300">
            <MoveHorizontal
              className="h-4 w-4 text-[#1883D8]"
              aria-hidden="true"
            />
            <span>Drag or scroll to browse · Click any item for details</span>
          </div>

          <motion.button
            type="button"
            onClick={() => navigate("/our-products")}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A2540] shadow-lg shadow-black/15 transition-colors duration-300 hover:bg-[#1883D8] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
          >
            <span>Explore</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
