import React from "react";
import { motion } from "motion/react";
import { Building2, Check, Factory, MapPin, Recycle, Route } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import PaperCraftman from "../../../assets/images/about/paper-craftsman.jpeg";

const easeOutExpo = [0.22, 1, 0.36, 1];

const ecosystemPillars = [
  {
    step: "01",
    year: "Est. 2017",
    name: "Aditya Papers",
    role: "Industrial Paper Distribution",
    location: "HQ: Kalamassery (Cochin) · Branches: Tirupur & Chennai",
    icon: Building2,
    variant: "light",
    highlight: "South India's Trusted Corrugator Network",  
    description:
      "A partnership firm and one of the largest distributors of industrial-grade paper in South India. With authorized dealerships for premier Indian paper mills and a deeply knitted consumer network across major corrugators, Aditya Papers anchors our group's material excellence.",
    bullets: [
      "Direct dealerships with TNPL, Gayathri Sakthi & leading mills",
      "Strategic regional hubs in Cochin, Tirupur, and Chennai",
      "Consistent bulk supply across industrial kraft & board grades",
    ],
  },
  {
    step: "02",
    year: "Est. 2017",
    name: "Aditya Fibers",
    role: "Automated Waste Paper Management",
    location: "Kalamassery, Ernakulam · Kerala",
    icon: Recycle,
    variant: "tint",
    highlight: "Kerala's First Fully Automatic Baling Facility",
    description:
      "Closing the sustainability loop at scale. Aditya Fibers operates Kerala's first fully automatic baling plant plugged directly into the waste paper trading network—processing 50 to 75 MT daily (24,000 tons/annum, ₹25+ Cr turnover) to supply recycled fiber back to major South Indian paper mills.",
    bullets: [
      "50–75 MT daily automated waste paper baling capacity",
      "24,000 tons per annum circular recovery output",
      "Primary recycled paper feedstock supporting CarryB bags",
    ],
  },
  {
    step: "03",
    year: "Est. 2022 · Live Apr 2024",
    name: "Adhav Packs Pvt. Ltd.",
    role: "State-of-the-Art Packaging Plant · Home of CarryB",
    location: "Madathikulam, Udumalpet · Tamil Nadu",
    icon: Factory,
    variant: "dark",
    highlight: "Fully Licensed Modern Automatic Production Unit",
    description:
      "The progenitors of CarryB. Having cleared every statutory milestone and commenced commercial production in April 2024, our modern automatic plant combines cutting-edge machinery, skilled manpower, and dedicated transit provisions to fulfill both instantaneous and wholesale packaging requirements.",
    bullets: [
      "Recycled paper sourced through our own Aditya Fibers loop",
      "Full regulatory licensing, modern automation & quality control",
      "Built for rapid turnaround across retail & wholesale orders",
    ],
  },
];

/**
 * Band 3: Our Journey & Three-Company Circular Ecosystem
 */
const SectionThree = () => {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="w-full border-y border-[#DCEBFA] bg-[#F4F8FC] py-20 text-[#0B2239] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="max-w-2xl"
          >
            <div className="mb-3 flex items-center gap-2">
              <Route className="h-4 w-4 text-[#1883D8]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Our Journey
              </span>
            </div>

            <h2
              id="journey-heading"
              className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-5xl"
            >
              From industrial paper distribution to a{" "}
              <span className="text-[#1883D8]">closed-loop ecosystem.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
            className="max-w-lg text-sm leading-relaxed text-[#475569] sm:text-base"
          >
            From the inception of Aditya Papers in 2017 to commercial packaging
            production at Adhav Packs in 2024, our journey has been powered by
            over 150 committed professionals across Kerala and Tamil
            Nadu—building a self-sustaining cycle of paper trading, waste
            recovery, and bag manufacturing.
          </motion.p>
        </div>

        {/* Three Group Companies Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ecosystemPillars.map((company, index) => {
            const Icon = company.icon;
            const isDark = company.variant === "dark";
            const isTint = company.variant === "tint";

            return (
              <motion.article
                key={company.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                  ease: easeOutExpo,
                }}
                whileHover={{ y: -5 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 transition-shadow duration-300 hover:shadow-xl hover:shadow-[#0A2540]/10 sm:p-8 ${
                  isDark
                    ? "border-[#0A2540] bg-[#0A2540] text-white"
                    : isTint
                      ? "border-[#C7E1FA] bg-[#DCEBFA]/70 text-[#0B2239]"
                      : "border-[#DCEBFA] bg-white text-[#0B2239]"
                }`}
              >
                {/* Signature Subtle Navy Mesh on Featured Adhav Packs / CarryB Card */}
                {isDark && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                  >
                    <div
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, #092038 0%, #0A2540 40%, #13426F 80%, #0A2540 100%)",
                      }}
                      className="absolute inset-0"
                    />
                    <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#1883D8]/25 blur-3xl" />
                  </div>
                )}

                <div className="relative z-10">
                  {/* Step + Year Pill */}
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-300 ${
                        isDark
                          ? "bg-white/10 text-[#DCEBFA]"
                          : isTint
                            ? "bg-white text-[#1883D8]"
                            : "bg-[#DCEBFA] text-[#1883D8] group-hover:bg-[#1883D8] group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>

                    <span
                      className={`rounded-full px-3.5 py-1 text-xs font-bold tracking-wide ${
                        isDark
                          ? "border border-white/15 bg-white/10 text-[#DCEBFA]"
                          : "border border-[#1883D8]/20 bg-white/90 text-[#1883D8]"
                      }`}
                    >
                      {company.step} · {company.year}
                    </span>
                  </div>

                  <p
                    className={`text-xs font-bold uppercase tracking-[0.16em] ${
                      isDark ? "text-[#DCEBFA]" : "text-[#1883D8]"
                    }`}
                  >
                    {company.role}
                  </p>

                  <h3
                    className={`mt-1.5 text-2xl font-extrabold tracking-tight ${
                      isDark ? "text-white" : "text-[#0B2239]"
                    }`}
                  >
                    {company.name}
                  </h3>

                  <p
                    className={`mt-2 flex items-start gap-1.5 text-xs font-medium ${
                      isDark ? "text-slate-300" : "text-[#475569]"
                    }`}
                  >
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1883D8]"
                      aria-hidden="true"
                    />
                    <span>{company.location}</span>
                  </p>

                  <p
                    className={`mt-5 text-sm leading-relaxed ${
                      isDark ? "text-slate-200/90" : "text-[#475569]"
                    }`}
                  >
                    {company.description}
                  </p>
                </div>

                {/* Bullet Highlights */}
                <ul
                  className={`relative z-10 mt-6 space-y-2.5 border-t pt-5 text-xs font-medium sm:text-sm ${
                    isDark
                      ? "border-white/15 text-slate-200"
                      : "border-[#1883D8]/15 text-[#0A2540]"
                  }`}
                >
                  {company.bullets.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                          isDark
                            ? "bg-[#1883D8]/30 text-[#DCEBFA]"
                            : "bg-[#1883D8]/15 text-[#1883D8]"
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* IMAGE PLACEHOLDER 02: Paper Craftsmanship / Journey Banner */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: easeOutExpo }}
          className="mt-12 sm:mt-14"
        >
          {/* Replace `src={null}` with your paper texture / production journey banner image */}
          <ImagePlaceholder
            src={PaperCraftman}
            alt="Paper craftsmanship and manufacturing journey"
            slotLabel="Image 02 · Add Image Here"
            title="Paper Craftsmanship & Manufacturing Journey"
            hint="Wide editorial image of kraft paper textures, automated baling, or bag production line (recommended 21:8 landscape)."
            aspectClass="aspect-[16/10] sm:aspect-[16/7] lg:aspect-[21/8]"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default SectionThree;
