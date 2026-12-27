import React from "react";
import { motion } from "motion/react";
import { Layers, PackageCheck, Palette, Ruler } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1];

const CUSTOM_CAPABILITIES = [
  {
    icon: Ruler,
    title: "Custom Sizes & Gussets",
    description:
      "From compact boutique pouches to wide-base retail carryalls, built to your exact product dimensions.",
  },
  {
    icon: Palette,
    title: "High-Impact Brand Printing",
    description:
      "Sharp, color-accurate Flexo and offset printing that turns every carry bag into a moving storefront.",
  },
  {
    icon: Layers,
    title: "Paper & Handle Choices",
    description:
      "Choose brown kraft, bleached white, twisted paper ropes, or flat handles matched to your brand feel.",
  },
  {
    icon: PackageCheck,
    title: "Automated Bulk Reliability",
    description:
      "Consistent adhesive strength, neat folding, and dependable turnaround for retail chains and growing brands.",
  },
];

/**
 * Custom Made Capabilities Section.
 */
const CustomCapabilities = () => {
  return (
    <section className="border-y border-[#0A2540]/[0.08] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#1883D8]"
            />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
              Tailored to You
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0A2540] sm:text-4xl">
            Need Custom-Made Packaging? We Build to Order.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Don&apos;t settle for generic off-the-shelf bags. Share your brand
            guidelines and load requirements, and we&apos;ll manufacture bags
            engineered specifically for your store.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOM_CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: easeOutExpo,
                }}
                className="rounded-3xl border border-[#0A2540]/[0.08] bg-[#F4F7FB]/70 p-6 transition-colors duration-300 hover:border-[#1883D8]/35 hover:bg-white hover:shadow-[0_18px_36px_-18px_rgba(10,37,64,0.18)]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0A2540] text-white shadow-sm">
                  <Icon
                    className="h-5 w-5 text-[#7CC4FA]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#0A2540]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {cap.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CustomCapabilities;
