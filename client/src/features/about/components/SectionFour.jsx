import React from "react";
import { motion } from "motion/react";
import { Layers, Recycle, ShieldCheck } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1];

const paperProductRange = [
  {
    title: "Recycled Kraft Paper",
    detail:
      "Eco-conscious recycled kraft engineered for dependable tensile strength and smooth printability across retail bags and everyday packaging.",
  },
  {
    title: "Indigenous Kraft & Kraftliner Boards",
    detail:
      "Locally sourced, high-performance kraftliner grades tailored for South India's leading corrugators and heavy-duty packaging lines.",
  },
  {
    title: "Duplex Board",
    detail:
      "Crisp, uniform-finish boards designed for structured cartons, retail displays, and high-definition brand printing.",
  },
  {
    title: "Imported Kraft & Kraft Liner Boards",
    detail:
      "Specialty international grades curated for luxury retail finishes, high burst strength, and bespoke commercial applications.",
  },
];

const paperMillPrincipals = [
  "Gayathri Sakthi Paper and Paper Boards",
  "Tamil Nadu Newsprint and Paper Limited (TNPL)",
  "Seshasayee Paper and Paper Boards Limited",
  "Sripathi Paper and Boards",
  "Anamalai Paper Mills Pvt Ltd",
  "Om Sree Papertek Ltd",
  "Vaitheeshwara Paper and Paperboards",
  "Deevyasakthi India Pvt Ltd",
];

/**
 * Band 4: Paper Product Range & Mill Principals (Dark Navy Stage)
 */
const SectionFour = () => {
  return (
    <section
      aria-labelledby="principals-heading"
      className="relative w-full overflow-hidden bg-[#0A2540] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Ambient Mesh Matching Products & SectionThree Dark Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          style={{
            backgroundImage:
              "linear-gradient(125deg, #081C30 0%, #0A2540 40%, #113A63 75%, #0A2540 100%)",
          }}
          className="absolute inset-0"
        />
        <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#1883D8]/20 blur-3xl" />
        <div className="absolute -bottom-28 -right-20 h-[440px] w-[440px] rounded-full bg-[#164E85]/35 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 Columns: Industrial Paper & Board Portfolio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="lg:col-span-5"
          >
            <div className="mb-3 flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#1883D8]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
                Our Paper Range
              </span>
            </div>

            <h2
              id="principals-heading"
              className="text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl"
            >
              Industrial-grade{" "}
              <span className="text-[#DCEBFA]">paper &amp; boards.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Through Aditya Papers, we supply an extensive portfolio of
              recycled, indigenous, and imported paper grades that power
              corrugators and packaging converters across South India.
            </p>

            <div className="mt-8 space-y-3.5">
              {paperProductRange.map((grade, idx) => (
                <motion.div
                  key={grade.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: easeOutExpo,
                  }}
                  className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors duration-300 hover:border-[#1883D8]/60 hover:bg-white/[0.07]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1883D8]/20 text-[#DCEBFA] transition-colors group-hover:bg-[#1883D8] group-hover:text-white">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {grade.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {grade.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right 7 Columns: Authorized Paper Mill Principals */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck
                    className="h-5 w-5 text-[#1883D8]"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
                    Our Principals
                  </span>
                </div>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-[#DCEBFA]">
                  8 Premier Indian Mills
                </span>
              </div>

              <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Authorized dealers for India&apos;s major paper mills.
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Long-standing mill partnerships ensure uninterrupted supply,
                certified paper consistency, and competitive wholesale pricing
                for every client we serve.
              </p>

              {/* 2-Column Mill Directory Grid */}
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {paperMillPrincipals.map((mill, index) => (
                  <motion.li
                    key={mill}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.05,
                      ease: easeOutExpo,
                    }}
                    className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#0D2E50]/65 px-4 py-3.5 transition-all duration-200 hover:border-[#1883D8]/60 hover:bg-[#103860]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1883D8]/20 text-[11px] font-bold text-[#DCEBFA]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold leading-snug text-white">
                      {mill}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Subtle Circular Supply Note */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                Every wholesale CarryB paper bag benefits directly from our mill
                network and Aditya Fibers&apos; recycled paper loop.
              </p>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1883D8]/20 px-3.5 py-1.5 text-xs font-semibold text-[#DCEBFA]">
                <Recycle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Circular Supply Chain</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SectionFour;
