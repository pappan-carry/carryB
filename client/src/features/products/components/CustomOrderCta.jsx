import React from "react";
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";

/**
 * Bold Custom Order Contact CTA Section.
 */
const CustomOrderCta = ({ onContact }) => {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-[32px] bg-[#0A2540] px-6 py-12 text-white shadow-[0_28px_70px_-20px_rgba(10,37,64,0.45)] sm:px-12 sm:py-16 lg:px-16">
        {/* Ambient Brand Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1883D8]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#164E85]/40 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCEBFA]/20 bg-white/[0.07] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
              <Sparkles className="h-3.5 w-3.5 text-[#1883D8]" />
              <span>Custom Orders &amp; Bulk Quotes</span>
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Have a custom size, print, or design in mind?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Tell us what you need—whether it&apos;s bespoke dimensions,
              multi-color logo printing, or high-volume recurring supply. Our
              team is ready to help bring your packaging to life.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onContact}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0A2540] shadow-xl transition-all duration-300 hover:bg-[#1883D8] hover:text-white"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Contact Us Now</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomOrderCta;
