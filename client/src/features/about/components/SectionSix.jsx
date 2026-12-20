import React from "react";
import { motion } from "motion/react";
import { ArrowRight, TrendingUp } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1];

/**
 * Band 6: Forward-Looking Vision Banner
 */
const SectionSix = () => {
  const handleSmoothScroll = (event, targetId) => {
    try {
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch {
      // Fallback to default browser anchor navigation
    }
  };

  return (
    <section
      aria-label="CarryB FY 2028 Vision"
      className="w-full bg-white pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="relative overflow-hidden rounded-3xl border border-[#DCEBFA] bg-[#0A2540] p-8 text-white sm:p-12 lg:p-14"
        >
          {/* Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1883D8]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#134678]/45 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#DCEBFA]">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Road to ₹350 Cr by FY 2028</span>
              </span>

              <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                Never resting on our laurels—building for a greener tomorrow.
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Our journey has brought us here, and we look forward with
                undiminished optimism—expanding our team, scaling sustainable
                manufacturing, and continuously striving to exceed the demands
                of every client we partner with.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <motion.a
                href="#Contact"
                onClick={(e) => handleSmoothScroll(e, "Contact")}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0A2540] shadow-lg shadow-black/15 transition-colors duration-300 hover:bg-[#1883D8] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40 sm:text-base"
              >
                <span>Partner With Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="#Products"
                onClick={(e) => handleSmoothScroll(e, "Products")}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-[#DCEBFA] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40 sm:text-base"
              >
                <span>Explore Products</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionSix;
