import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1];

const HERO_HIGHLIGHTS = [
  "100% Recyclable Kraft",
  "Custom Sizes & GSM",
  "Vibrant Brand Printing",
  "Bulk Wholesale Supply",
];

/**
 * Editorial CarryB Navy Hero Banner for the Products Page.
 */
const ProductsHero = ({ onContact, onViewCollection }) => {
  return (
    <section className="relative overflow-hidden bg-[#06111F] pb-16 pt-16 text-white sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      {/* Studio Navy Radial Depth & Subtle Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 65% at 50% 0%, rgba(16, 56, 98, 0.72) 0%, rgba(10, 37, 64, 0.34) 48%, rgba(6, 17, 31, 0) 82%)",
          }}
        />
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#1883D8]/15 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#164E85]/25 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="max-w-3xl"
          >
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1883D8] shadow-[0_0_8px_rgba(24,131,216,0.9)]" />
              <span>Our Products</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Packaging Crafted to{" "}
              <span className="bg-gradient-to-r from-[#DCEBFA] via-white to-[#7CC4FA] bg-clip-text text-transparent">
                Carry Your Brand.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Explore our showcase of eco-friendly paper carry bags made for
              modern retail, electronics, fashion, and hospitality brands. Need
              something tailored? Every design can be custom manufactured to
              your specifications.
            </p>

            {/* Capability Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {HERO_HIGHLIGHTS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium text-[#DCEBFA]/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Primary Hero Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={onContact}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0A2540] shadow-lg shadow-black/20 transition-all duration-300 hover:bg-[#1883D8] hover:text-white"
            >
              <span>Request Custom Bags</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onViewCollection}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
            >
              <span>View Collection</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductsHero;
