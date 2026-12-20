import React from "react";
import { motion } from "motion/react";
import { Lightbulb, Package, Sparkles, TrendingUp } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import FacilityImage from "../../../assets/images/about/facility-image.jpeg";

const easeOutExpo = [0.22, 1, 0.36, 1];

const industriesServed = [
  "Apparel & Textiles",
  "Retail Food & Groceries",
  "Luxury & Lifestyle Brands",
  "Wholesale & Custom Retail",
];

const groupMetrics = [
  {
    value: "₹200+ Cr",
    label: "Combined group topline across allied paper operations",
    accent: true,
  },
  {
    value: "₹350 Cr",
    label: "Projected topline milestone targeted for FY 2028",
    accent: false,
  },
  {
    value: "150+",
    label: "Skilled professionals and specialists across our group",
    accent: false,
  },
  {
    value: "24,000 MT",
    label: "Annual waste paper recovered (50–75 MT daily capacity)",
    accent: true,
  },
];

/**
 * Band 2: Brand Story, Philosophy & Group Scale
 */
const SectionTwo = () => {
  return (
    <section
      id="about-story"
      aria-labelledby="about-story-heading"
      className="w-full bg-white py-20 text-[#0B2239] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-[#1883D8]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Finding Inspiration in Every Turn
              </span>
            </div>

            <h2
              id="about-story-heading"
              className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-5xl"
            >
              Exquisitely designed{" "}
              <span className="text-[#1883D8]">paper packaging</span> built for
              modern brands.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
            className="lg:col-span-6"
          >
            <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
              CarryB is an umbrella brand offering thoughtfully crafted paper
              packaging solutions across a broad spectrum of industries—from
              apparel and textiles to retailed food, groceries, and bespoke
              luxury brands. Helmed by visionaries with decades of experience in
              paper and retail food, our mission is simple: create
              environmentally sustainable packaging that elevates every brand
              interaction.
            </p>

            {/* Industry Chips */}
            <div className="mt-6 flex flex-wrap gap-2">
              {industriesServed.map((industry) => (
                <span
                  key={industry}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCEBFA] bg-[#F4F8FC] px-3.5 py-1.5 text-xs font-semibold text-[#0A2540]"
                >
                  <Package
                    className="h-3.5 w-3.5 text-[#1883D8]"
                    aria-hidden="true"
                  />
                  {industry}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* IMAGE PLACEHOLDER 01: Wide Team & Facility Banner */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="mt-12 sm:mt-16"
        >
          {/* Replace `src={null}` with your CarryB facility / team banner image */}
          <ImagePlaceholder
            src={FacilityImage}
            alt="CarryB team and packaging facility"
            slotLabel="Image 01 · Add Image Here"
            title="CarryB Team & Packaging Facility Banner"
            hint="Wide horizontal photo of your team inspecting packaging / plant floor (recommended 21:9 or 16:7 landscape)."
            aspectClass="aspect-[16/10] sm:aspect-[16/7] lg:aspect-[21/8]"
          />
        </motion.div>

        {/* Brand Philosophy Statement + Group Scale Metrics Card */}
        <div className="mt-14 grid items-center gap-10 sm:mt-20 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="lg:col-span-6"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1883D8]/20 bg-[#F4F8FC] px-4 py-1.5 text-xs font-semibold text-[#1883D8]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Design Meets Strategic Positioning</span>
            </div>

            <blockquote className="text-2xl font-bold leading-snug tracking-tight text-[#0A2540] sm:text-3xl">
              “When form and function, design and packaging work in tandem,
              products are elevated from commodities to{" "}
              <span className="text-[#1883D8]">
                expressions of a consumer&apos;s lifestyle.
              </span>
              ”
            </blockquote>

            <p className="mt-5 text-base leading-relaxed text-[#475569]">
              The design and quality of a product&apos;s packaging are vital to
              its brand personality and strategic positioning—capturing
              attention across retail counters and shop shelves while keeping
              sustainability at the core of every detail.
            </p>
          </motion.div>

          {/* CarryB Scale Bento Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
            className="rounded-3xl border border-[#DCEBFA] bg-[#F4F8FC] p-7 shadow-sm sm:p-10 lg:col-span-6"
          >
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#DCEBFA] pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                  Group Strength &amp; Trajectory
                </p>
                <p className="mt-1 text-sm font-medium text-[#475569]">
                  Aditya Papers &amp; Group Companies
                </p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1883D8] shadow-sm">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              {groupMetrics.map((metric) => (
                <div key={metric.value}>
                  <h3
                    className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
                      metric.accent ? "text-[#1883D8]" : "text-[#0A2540]"
                    }`}
                  >
                    {metric.value}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SectionTwo;
