import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductsHero from "./components/ProductsHero";
import ProductGrid from "./components/ProductGrid";
import CustomCapabilities from "./components/CustomCapabilities";
import CustomOrderCta from "./components/CustomOrderCta";
import ProductPreviewModal from "./components/ProductPreviewModal";

const STUDIO_CANVAS_SIZE = 900;
const BAG_FILL_RATIO = 0.82;
const SCAN_MAX_DIM = 240;

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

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

  // Full-bleed non-white photos stay intact
  if (!isTransparentBg && !isWhiteBg) {
    return { sx: 0, sy: 0, sw: natW, sh: natH, bgFill: "#FFFFFF" };
  }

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

      const isSubject = isTransparentBg
        ? a > 12
        : Math.abs(r - avgR) > 10 ||
          Math.abs(g - avgG) > 10 ||
          Math.abs(b - avgB) > 10;

      if (isSubject) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return { sx: 0, sy: 0, sw: natW, sh: natH, bgFill };
  }

  // Keep a 2% safety bleed so white twisted handles & base shadows never clip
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
 * Centers and scales any bag onto a uniform 1:1 white studio canvas
 * while keeping its exact natural aspect ratio.
 */
const normalizeProductImage = async (src) => {
  try {
    const img = await loadImage(src);
    const { sx, sy, sw, sh, bgFill } = detectProductBounds(img);

    const outCanvas = document.createElement("canvas");
    outCanvas.width = STUDIO_CANVAS_SIZE;
    outCanvas.height = STUDIO_CANVAS_SIZE;
    const ctx = outCanvas.getContext("2d");

    ctx.fillStyle = bgFill;
    ctx.fillRect(0, 0, STUDIO_CANVAS_SIZE, STUDIO_CANVAS_SIZE);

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
    return { url: src, isObjectUrl: false };
  }
};

/**
 * Automatically imports all product images from your products folder.
 * Adjust the relative path depth if this page lives in a different folder.
 */
const productModules = import.meta.glob(
  "../../assets/images/products/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);

const RAW_PRODUCTS = Object.entries(productModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, image], index) => ({
    id: `carryb-product-${index + 1}`,
    number: String(index + 1).padStart(2, "0"),
    image,
    label: "Custom Paper Bag",
  }));

/**
 * Full CarryB Products Page
 *
 * Designed for image-only catalogs:
 * - Auto-normalizes every bag onto a balanced 1:1 white studio canvas so mixed
 *   aspect ratios look cohesive and uncropped.
 * - Pairs the visual catalog with custom-manufacturing messaging & direct contact CTAs.
 */
const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState(RAW_PRODUCTS);
  const [activeIndex, setActiveIndex] = useState(null);

  // Normalize bag framing in the background so raw images appear immediately
  // and upgrade smoothly to perfectly centered uniform studio frames.
  useEffect(() => {
    let cancelled = false;
    const createdUrls = [];

    const runNormalization = async () => {
      const normalized = await Promise.all(
        RAW_PRODUCTS.map(async (item) => {
          const { url, isObjectUrl } = await normalizeProductImage(item.image);
          if (isObjectUrl) createdUrls.push(url);
          return { ...item, displayImage: url };
        }),
      );

      if (cancelled) {
        createdUrls.forEach((url) => URL.revokeObjectURL(url));
        return;
      }

      setProducts(normalized);
    };

    runNormalization();

    return () => {
      cancelled = true;
      createdUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || products.length === 0) return null;
      return (prev - 1 + products.length) % products.length;
    });
  }, [products.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || products.length === 0) return null;
      return (prev + 1) % products.length;
    });
  }, [products.length]);

  const handleGoToContact = useCallback(() => {
    setActiveIndex(null);
    navigate("/contact");
  }, [navigate]);

  const scrollToCollection = useCallback(() => {
    document
      .getElementById("product-showcase-grid")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#F4F7FB] text-[#0A2540]">
      <ProductsHero
        onContact={handleGoToContact}
        onViewCollection={scrollToCollection}
      />

      <ProductGrid products={products} onOpenProduct={setActiveIndex} />

      <CustomCapabilities />

      <CustomOrderCta onContact={handleGoToContact} />

      <ProductPreviewModal
        items={products}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onContact={handleGoToContact}
      />
    </main>
  );
};

export default Products;
