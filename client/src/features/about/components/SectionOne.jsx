import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Leaf, Sparkles } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1];

const ROTATION_INTERVAL_MS = 4500;

const manifestoLines = [
  {
    id: "supply",
    text: "Carry fragile supply",
  },
  {
    id: "waste",
    text: "Carry careless waste",
  },
  {
    id: "production",
    text: "Carry slow production",
  },
];

const rotatingDetails = [
  {
    id: "overview",
    eyebrow: "Aditya Papers Group · Ecosystem",
    detail:
      "Backed by Aditya Papers and group companies—a ₹200+ Cr paper ecosystem of 150+ people across industrial distribution, recycling, and automated manufacturing, scaling toward ₹350 Cr by FY 2028.",
  },
  {
    id: "supply",
    eyebrow: "Group Pillar · Aditya Papers · Est. 2017",
    detail:
      "Backed by one of South India's largest industrial-grade paper distributors—partnering with TNPL, Gayathri Sakthi, and leading mills across Tirupur, Chennai, and major corrugators.",
  },
  {
    id: "waste",
    eyebrow: "Group Pillar · Aditya Fibers · 50–75 MT/Day",
    detail:
      "Closed-loop recovery through Kerala's first waste paper management facility in Kalamassery, Ernakulam with a fully automatic baler handling 50–75 MT daily.",
  },
  {
    id: "production",
    eyebrow: "Group Pillar · Adhav Packs · Automated Plant",
    detail:
      "Produced at Adhav Packs Pvt. Ltd., our fully licensed, modern automatic plant in Madathikulam (commercial since April 2024) built for instant and wholesale demand.",
  },
];

/**
 * Band 1: Opening Editorial Manifesto Hero
 */
const SectionOne = () => {
  const [activeId, setActiveId] = useState(null);
  const [detailIndex, setDetailIndex] = useState(0);

  const currentDetail = rotatingDetails[detailIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setDetailIndex((prev) => (prev + 1) % rotatingDetails.length);
    }, ROTATION_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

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

  const handleToggleLine = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="about-manifesto-heading"
      className="relative w-full overflow-hidden border-b border-[#DCEBFA] text-[#0B2239]"
    >
      {/* Subtle CarryB Ambient Surface Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-bl from-[#DCEBFA]/70 via-[#1883D8]/10 to-transparent blur-3xl sm:h-[560px] sm:w-[560px]" />
        <div className="absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-[#DCEBFA]/60 via-white/40 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[86vh] max-w-[1440px] flex-col justify-between px-4 py-12 sm:min-h-[90vh] sm:px-6 md:py-16 lg:px-8 lg:py-20">
        {/* Top Micro-Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#1883D8]" aria-hidden="true" />
            <span className="text-xs font-bold upperca  se tracking-[0.2em] text-[#1883D8]">
              About CarryB
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCEBFA] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#0A2540] shadow-sm backdrop-blur-sm">
            <Leaf className="h-3.5 w-3.5 text-[#1883D8]" aria-hidden="true" />
            <span>Aditya Papers Group · Est. 2017</span>
          </div>
        </motion.div>

        {/* Center Editorial Manifesto Stack */}
        <div className="my-12 sm:my-16 lg:my-20 lg:pl-8 xl:pl-14">
          <div className="flex flex-col items-start gap-2 sm:gap-3 lg:gap-4">
            <motion.h1
              id="about-manifesto-heading"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
              onClick={() => setActiveId(null)}
              className="cursor-default text-[clamp(1.75rem,5.8vw,5.25rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#1883D8]"
            >
              Carry Responsibly
            </motion.h1>

            <ul
              aria-label="What CarryB stands against"
              className="flex flex-col items-start gap-2 sm:gap-3 lg:gap-4"
            >
              {manifestoLines.map((line, index) => {
                const isSelected = activeId === line.id;
                const isDimmed = activeId !== null && !isSelected;

                return (
                  <motion.li
                    key={line.id}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.14 + index * 0.12,
                      ease: easeOutExpo,
                    }}
                    className="flex flex-wrap items-center gap-x-4 gap-y-2"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveId(line.id)}
                      onMouseLeave={() => setActiveId(null)}
                      onFocus={() => setActiveId(line.id)}
                      onBlur={() => setActiveId(null)}
                      onClick={() => handleToggleLine(line.id)}
                      aria-pressed={isSelected}
                      className="group relative inline-flex cursor-pointer items-center text-left focus:outline-none focus-visible:rounded-lg focus-visible:ring-4 focus-visible:ring-[#1883D8]/30"
                    >
                      <span
                        className={`relative inline-block whitespace-nowrap text-[clamp(1.5rem,5.4vw,5.15rem)] font-bold leading-[1.08] tracking-[-0.03em] transition-colors duration-300 ${
                          isSelected
                            ? "text-[#0A2540]"
                            : isDimmed
                              ? "text-[#0B2239]/35"
                              : "text-[#0B2239]"
                        }`}
                      >
                        {line.text}

                        {/* Choreographed Sweeping Strikethrough */}
                        <motion.span
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{
                            duration: 0.72,
                            delay: 0.42 + index * 0.18,
                            ease: easeOutExpo,
                          }}
                          className={`pointer-events-none absolute left-0 right-0 top-[53%] h-[3px] origin-left -translate-y-1/2 rounded-full transition-colors duration-300 sm:h-[4px] lg:h-[5px] ${
                            isSelected ? "bg-[#1883D8]" : "bg-[#0B2239]"
                          }`}
                        />
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Anchor Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.3, ease: easeOutExpo }}
          className="flex flex-col items-start justify-between gap-8 border-t border-[#DCEBFA] pt-6 sm:flex-row sm:items-end sm:pt-8"
        >
          <motion.a
            href="#about-story"
            onClick={(e) => handleSmoothScroll(e, "about-story")}
            whileHover={{ y: 2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 py-1.5 text-sm font-semibold text-[#0B2239] transition-colors duration-200 hover:text-[#1883D8] focus:outline-none focus-visible:rounded-full focus-visible:ring-4 focus-visible:ring-[#1883D8]/30 sm:text-base"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCEBFA] bg-white text-[#0B2239] shadow-sm transition-all duration-300 group-hover:border-[#1883D8] group-hover:bg-[#1883D8] group-hover:text-white">
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            <span>Learn more</span>
          </motion.a>

          {/* Independent Auto-Rotating Detail Ticker (Bottom -> Up) */}
          <div className="w-full max-w-md sm:text-left">
            <div className="relative min-h-[104px] overflow-hidden sm:min-h-[96px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentDetail.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.45, ease: easeOutExpo }}
                >
                  <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1883D8]">
                    {currentDetail.eyebrow}
                  </p>
                  <p className="text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                    {currentDetail.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtle Progress Dots */}
            <div
              aria-label="Highlight indicators"
              className="mt-3 flex items-center gap-1.5"
            >
              {rotatingDetails.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDetailIndex(idx)}
                  aria-label={`Show ${item.eyebrow}`}
                  aria-current={idx === detailIndex ? "true" : undefined}
                  className={`h-1 cursor-pointer rounded-full transition-all duration-300 ${
                    idx === detailIndex
                      ? "w-6 bg-[#1883D8]"
                      : "w-1.5 bg-[#DCEBFA] hover:bg-[#1883D8]/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionOne;
