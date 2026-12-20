import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Leaf, Check } from "lucide-react";

/**
 * Shared CarryB easing curve matching ParallaxSection, SectionThree, and Footer.
 */
const easeOutExpo = [0.22, 1, 0.36, 1];

/**
 * Default editorial caption shown in the bottom-right corner
 * when no individual manifesto line is highlighted.
 */
const DEFAULT_CAPTION =
  "Backed by Aditya Papers and group companies—a ₹200+ Cr paper ecosystem of 150+ people across industrial distribution, recycling, and automated manufacturing, scaling toward ₹350 Cr by FY 2028.";

/**
 * Crossed-out industry limitations paired with the real group company pillar
 * that powers CarryB's end-to-end paper ecosystem.
 * Keeping each phrase concise (~20 chars) preserves crisp single-line strikethrough alignment.
 */
const manifestoLines = [
  {
    id: "supply",
    text: "Carry fragile supply",
    replacement: "Aditya Papers · Est. 2017",
    detail:
      "Backed by one of South India's largest industrial-grade paper distributors—partnering with TNPL, Gayathri, and Saakthi across Tirupur, Chennai, and leading corrugators.",
  },
  {
    id: "waste",
    text: "Carry careless waste",
    replacement: "Aditya Fibers · 50–75 MT/Day",
    detail:
      "Closed-loop recovery through Kerala's first waste paper management unit in Kalamassery, Ernakulam with a fully automatic baler handling 50–75 MT daily.",
  },
  {
    id: "production",
    text: "Carry slow production",
    replacement: "Adhav Packs · Automated Plant",
    detail:
      "Produced at Adhav Packs Pvt. Ltd., our fully licensed, modern automatic plant in Madathikulam (commercial since April 2024) built for instant and wholesale demand.",
  },
];

/**
 * AboutHero
 * Opening manifesto section for the CarryB About page/section.
 *
 * Props:
 * - nextSectionId (string): Target element ID for the "Learn more" smooth scroll cue.
 */
const AboutHero = ({ nextSectionId = "about-story" }) => {
  // Tracks which struck-through line is currently hovered or tapped to reveal CarryB's replacement promise
  const [activeId, setActiveId] = useState(null);

  const activeLine =
    manifestoLines.find((item) => item.id === activeId) || null;

  /**
   * Smoothly scrolls down to the next About story section if present,
   * or nudges the viewport down smoothly when used standalone.
   */
  const handleLearnMore = (event) => {
    try {
      const target = document.getElementById(nextSectionId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      // Graceful fallback when the follow-up section hasn't been mounted yet
      event.preventDefault();
      window.scrollBy({
        top: Math.round(window.innerHeight * 0.85),
        behavior: "smooth",
      });
    } catch {
      // Allow default anchor fallback on unsupported environments
    }
  };

  /**
   * Toggles a manifesto line on click/tap so touchscreen users get the same
   * interactive reveal as desktop hover users.
   */
  const handleToggleLine = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="About"
      aria-labelledby="about-manifesto-heading"
      className="relative w-full overflow-hidden border-b border-[#DCEBFA] bg-[#F7FAFD] text-[#0B2239]"
    >
      {/* Subtle CarryB Ambient Surface Wash (preserves clean editorial negative space) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-gradient-to-bl from-[#DCEBFA]/70 via-[#1883D8]/10 to-transparent blur-3xl sm:h-[560px] sm:w-[560px]" />
        <div className="absolute -bottom-40 -left-24 h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-[#DCEBFA]/60 via-white/40 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-[1440px] flex-col justify-between px-4 py-12 sm:min-h-[92vh] sm:px-6 md:py-16 lg:px-8 lg:py-20">
        {/* Top Micro-Header: Signature CarryB Eyebrow + Subtle Location/Mission Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-[2px] w-8 rounded-full bg-[#1883D8]"
            />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
              About CarryB
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCEBFA] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0A2540] shadow-sm backdrop-blur-sm">
            <Leaf className="h-3.5 w-3.5 text-[#1883D8]" aria-hidden="true" />
            <span>Aditya Papers Group · Est. 2017</span>
          </div>
        </motion.div>

        {/* Center Editorial Manifesto Stack */}
        <div className="my-14 sm:my-16 lg:my-20 lg:pl-8 xl:pl-14">
          <div className="flex flex-col items-start gap-0.5 sm:gap-1 lg:gap-1.5">
            {/* Primary Statement (Hero Promise) */}
            <motion.h1
              id="about-manifesto-heading"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
              onClick={() => setActiveId(null)}
              className="cursor-default text-[clamp(1.65rem,5.8vw,5.25rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#1883D8]"
            >
              Carry Responsibly
            </motion.h1>

            {/* Crossed-Out Industry Habits with Choreographed Sweeping Strikethroughs */}
            <ul
              aria-label="What CarryB stands against"
              className="flex flex-col items-start gap-0.5 sm:gap-1 lg:gap-1.5"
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
                      className={`group relative inline-flex cursor-pointer items-center text-left focus:outline-none focus-visible:rounded-lg focus-visible:ring-4 focus-visible:ring-[#1883D8]/30`}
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

                        {/* Animated Sweeping Strikethrough Line */}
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

                    {/* Subtle Signature Reveal Chip: Shows What CarryB Does Instead */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.span
                          initial={{ opacity: 0, x: -10, scale: 0.94 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -6, scale: 0.95 }}
                          transition={{ duration: 0.28, ease: easeOutExpo }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1883D8]/25 bg-[#DCEBFA]/90 px-3.5 py-1 text-xs font-semibold text-[#0A2540] shadow-sm sm:text-sm"
                        >
                          <Check
                            className="h-3.5 w-3.5 text-[#1883D8]"
                            aria-hidden="true"
                          />
                          <span>{line.replacement}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Editorial Anchor Bar: Learn More (Left) + Mission Statement (Right) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.35, ease: easeOutExpo }}
          className="flex flex-col items-start justify-between gap-8 border-t border-[#DCEBFA] pt-6 sm:flex-row sm:items-end sm:pt-8"
        >
          {/* Left: Minimal "Learn more" Scroll Trigger matching the reference */}
          <motion.a
            href={`#${nextSectionId}`}
            onClick={handleLearnMore}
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

          {/* Right: Editorial Copy (Smoothly Reflects Any Highlighted Manifesto Line) */}
          <div className="min-h-[72px] max-w-md sm:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLine ? activeLine.id : "default"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: easeOutExpo }}
              >
                {activeLine && (
                  <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1883D8]">
                    Group Pillar · {activeLine.replacement}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                  {activeLine ? activeLine.detail : DEFAULT_CAPTION}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
