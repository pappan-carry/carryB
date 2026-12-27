import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Cog,
  Layers,
  Palette,
  Recycle,
  Sparkles,
  Truck,
} from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1];

const whyChooseAccordionItems = [
  {
    id: "high-tech-machinery",
    code: "01",
    tag: "Automation & Capacity",
    title: "Five high-tech paper bag making machines under one roof",
    icon: Cog,
    summary:
      "Our expansive manufacturing facility in Udumalpet, Tamil Nadu, runs five high-tech paper bag making machines alongside a slitter re-winder—delivering consistent dimensional accuracy, strong folds, and rapid turnaround across both bespoke retail runs and large wholesale orders.",
    highlights: [
      "Five dedicated automated production lines",
      "Integrated slitter re-winder for reel sizing",
      "Built for instant and wholesale fulfillment",
    ],
  },
  {
    id: "flexo-printing",
    code: "02",
    tag: "Print Precision",
    title: "High-precision Flexo 4-colour reel-to-reel printing platform",
    icon: Palette,
    summary:
      "Every custom printed CarryB bag is produced on a fully automatic Flexo 4-colour printing platform. The automated reel-to-reel process achieves sharper ink adhesion, vibrant brand reproduction, and a clean surficial finish across customized bag formats.",
    highlights: [
      "Fully automatic 4-colour Flexo platform",
      "Superior ink adhesion & uniform surface finish",
      "Crisp branding tailored to client specifications",
    ],
  },
  {
    id: "virgin-vs-recycled",
    code: "03",
    tag: "Material Integrity",
    title: "Virgin fibre & 100% recyclable paper bag options",
    icon: Recycle,
    summary:
      "We give brands the freedom to choose between virgin and recycled paper based on application needs. Virgin paper is produced by chemically or mechanically separating cellulose fibres from wood or fibre crops without recycled material. Our recyclable paper bags are either 100% recyclable including handles, or contain at least 80% post-consumer recycled paper content.",
    highlights: [
      "Virgin cellulose fibre grades for specialty finishes",
      "100% recyclable options including twisted/flat handles",
      "Minimum 80% post-consumer recycled paper content",
    ],
  },
  {
    id: "circular-ecosystem",
    code: "04",
    tag: "Group Strength",
    title: "Backed by Aditya Papers' closed-loop raw material network",
    icon: Layers,
    summary:
      "Unlike standalone converters, CarryB is anchored by Aditya Papers (authorized dealer for TNPL, Gayathri Sakthi & 6+ premier Indian mills) and Aditya Fibers (Kerala's first fully automatic baling unit recovering 50–75 MT daily)—guaranteeing uninterrupted paper supply and reliable quality.",
    highlights: [
      "Direct sourcing from 8 major Indian paper mills",
      "24,000 tons/year recycled feedstock via Aditya Fibers",
      "Consistent bulk pricing & dependable lead times",
    ],
  },
  {
    id: "custom-specs",
    code: "05",
    tag: "Tailored Execution",
    title: "Engineered strictly to your brand & industry specifications",
    icon: Sparkles,
    summary:
      "From apparel boutiques and luxury retail counters to food chains, groceries, and wholesalers, every CarryB bag is designed around load strength, handle ergonomics, paper GSM, and visual positioning—turning everyday packaging into a lasting lifestyle expression.",
    highlights: [
      "Custom sizes, GSM grades & handle configurations",
      "Food, apparel, grocery & luxury brand ready",
      "Form and function balanced for shelf impact",
    ],
  },
  {
    id: "licensed-logistics",
    code: "06",
    tag: "Reliability & Reach",
    title: "Fully licensed facility with skilled manpower & transit readiness",
    icon: Truck,
    summary:
      "With all required statutory clearances and licenses in place, our modern plant pairs cutting-edge technology with experienced operators and dedicated transit provisions—ensuring smooth, on-schedule dispatch across Kerala, Tamil Nadu, and pan-India clients.",
    highlights: [
      "Full regulatory licensing & quality assurance",
      "Skilled operations team across our 150+ workforce",
      "Dedicated transit staging for timely delivery",
    ],
  },
];

/**
 * Band 3: Why Choose Us — Interactive Accordion
 */
const WhyChooseAccordion = () => {
  const navigate = useNavigate();
  const [openAccordionId, setOpenAccordionId] = useState(
    whyChooseAccordionItems[0].id,
  );

  const handleToggleAccordion = (id) => {
    setOpenAccordionId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full border-y border-[#DCEBFA] bg-[#F4F8FC] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#1883D8]"
              />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Why Choose CarryB
              </span>
            </div>

            <h3 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-[42px]">
              Built for strength, print clarity &amp;{" "}
              <span className="text-[#1883D8]">sustainable scale.</span>
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              Every advantage of partnering with CarryB is backed by owned
              machinery, precision printing, and an integrated paper supply
              ecosystem across Kerala and Tamil Nadu.
            </p>

            <div className="relative mt-8 overflow-hidden rounded-3xl border border-[#0A2540] bg-[#0A2540] p-6 text-white shadow-lg shadow-[#0A2540]/15 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#1883D8]/30 blur-2xl"
              />
              <div className="relative z-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
                  Need custom specs or wholesale quotes?
                </p>
                <p className="mt-2 text-lg font-extrabold leading-snug text-white">
                  Share your bag dimensions, paper GSM, and print artwork with
                  our manufacturing team.
                </p>
                <motion.button
                  type="button"
                  onClick={() => navigate("/contact")}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="group mt-5 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2540] shadow-md transition-colors hover:bg-[#1883D8] hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
                >
                  <span>Talk to our team</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </div>
          </motion.div>

          <div className="space-y-3.5 lg:col-span-7">
            {whyChooseAccordionItems.map((item, idx) => {
              const Icon = item.icon;
              const isOpen = openAccordionId === item.id;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: easeOutExpo,
                  }}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 sm:rounded-3xl ${
                    isOpen
                      ? "border-[#1883D8]/50 bg-white shadow-lg shadow-[#0A2540]/5"
                      : "border-[#DCEBFA] bg-white/85 hover:border-[#1883D8]/40 hover:bg-white"
                  }`}
                >
                  <button
                    type="button"
                    id={`why-accordion-btn-${item.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`why-accordion-panel-${item.id}`}
                    onClick={() => handleToggleAccordion(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#1883D8]/25 sm:p-6"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 sm:h-12 sm:w-12 ${
                          isOpen
                            ? "bg-[#1883D8] text-white shadow-sm shadow-[#1883D8]/30"
                            : "bg-[#DCEBFA] text-[#1883D8]"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#1883D8]">
                            {item.code}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#64748B]">
                            {item.tag}
                          </span>
                        </div>
                        <h4
                          className={`mt-1 text-base font-extrabold leading-snug tracking-tight transition-colors sm:text-lg ${
                            isOpen ? "text-[#0A2540]" : "text-[#0B2239]"
                          }`}
                        >
                          {item.title}
                        </h4>
                      </div>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 border-[#1883D8] bg-[#DCEBFA]/60 text-[#1883D8]"
                          : "border-[#DCEBFA] bg-[#F7FAFD] text-[#475569]"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`why-accordion-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`why-accordion-btn-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: easeOutExpo }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#DCEBFA]/80 px-5 pb-6 pt-4 sm:px-6 sm:pl-[88px]">
                          <p className="text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                            {item.summary}
                          </p>

                          <ul className="mt-4 flex flex-wrap gap-2">
                            {item.highlights.map((chip) => (
                              <li
                                key={chip}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEBFA] bg-[#F4F8FC] px-3 py-1 text-xs font-semibold text-[#0A2540]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-[#1883D8]"
                                />
                                <span>{chip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseAccordion;
