import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Maximize2 } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1];

/**
 * Clean Studio Product Card.
 */
const ProductCard = ({ item, index, onOpen }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min((index % 4) * 0.06, 0.24),
        ease: easeOutExpo,
      }}
      className="group relative flex flex-col"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Inspect CarryB bag ${item.number}`}
        className="relative flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden rounded-3xl border border-[#0A2540]/[0.08] bg-white p-5 shadow-[0_10px_30px_-14px_rgba(10,37,64,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1883D8]/40 hover:shadow-[0_24px_48px_-18px_rgba(10,37,64,0.26)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/35 sm:p-6"
      >
        {/* Minimal Corner Index */}
        <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-[#0A2540]/[0.08] bg-[#F4F7FB]/90 px-2.5 py-1 text-[11px] font-bold tracking-[0.14em] text-[#0A2540]/60 transition-colors duration-300 group-hover:border-[#1883D8]/25 group-hover:bg-[#DCEBFA]/70 group-hover:text-[#0A2540]">
          {item.number}
        </span>

        {/* Subtle Expand Affordance on Hover */}
        <span className="pointer-events-none absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#0A2540]/10 bg-white/95 text-[#0A2540] opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </span>

        {/* Normalized Product Image */}
        <img
          src={item.displayImage || item.image}
          alt={`CarryB custom paper bag showcase ${item.number}`}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />

        {/* Bottom Subtle Hover Pill */}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex translate-y-2 items-center justify-between rounded-2xl border border-[#0A2540]/[0.08] bg-white/92 px-3.5 py-2 text-xs font-semibold text-[#0A2540] opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span>Custom Made Available</span>
          <ArrowRight
            className="h-3.5 w-3.5 text-[#1883D8]"
            aria-hidden="true"
          />
        </div>
      </button>
    </motion.article>
  );
};

export default ProductCard;
