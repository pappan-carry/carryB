import React from "react";
import { motion } from "motion/react";
import { Award, Users } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

const easeOutExpo = [0.22, 1, 0.36, 1];

const directors = [
  {
    name: "A. Padmanabhan",
    role: "Managing Director",
    initials: "AP",
    experience: "30+ Years in Paper Industry",
    imageSlot: "IMAGE 03 · Director Portrait",
    imageHint: "Portrait of A. Padmanabhan (4:5 ratio recommended)",
    // To add a real image later, pass your imported photo into `imageSrc`
    imageSrc: null,
    bio: "An engineering graduate with 30 years of professional experience, Padmanabhan has worked across every facet of the paper industry—manufacturing, paper trading, and waste paper management. CarryB's range of products is the fruition of his vision to deliver sustainable, eco-friendly packaging solutions that replace single-use plastic.",
  },
  {
    name: "Sindhu Padmanabhan",
    role: "Director",
    initials: "SP",
    experience: "Supply Chain & Eco-Retail",
    imageSlot: "IMAGE 04 · Director Portrait",
    imageHint: "Portrait of Sindhu Padmanabhan (4:5 ratio recommended)",
    imageSrc: null,
    bio: "A homemaker turned entrepreneur, Sindhu's core competence lies in building resilient, dependable supply chains and retailing healthy, eco-friendly food products free from additives and preservatives—bringing customer empathy and operational rigor to CarryB.",
  },
  {
    name: "Cherian Thomas",
    role: "Director & Mentor",
    initials: "CT",
    experience: "40+ Years · Ex-Hindustan Paper Corp.",
    imageSlot: "IMAGE 05 · Director Portrait",
    imageHint: "Portrait of Cherian Thomas (4:5 ratio recommended)",
    imageSrc: null,
    bio: "A consummate professional and veritable storehouse of industry knowledge, Cherian serves as CarryB's mentor and driving momentum since inception. Spanning four decades in the public sector—including a two-decade tenure at Hindustan Paper Corporation—he brings a sharp eye for detail to design, product development, and marketing.",
  },
];

/**
 * Band 5: Leadership — About The Directors
 */
const SectionFive = () => {
  return (
    <section
      aria-labelledby="directors-heading"
      className="w-full bg-white pt-20 text-[#0B2239] sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="max-w-2xl"
          >
            <div className="mb-3 flex items-center gap-2">
              <Award className="h-4 w-4 text-[#1883D8]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                About The Directors
              </span>
            </div>

            <h2
              id="directors-heading"
              className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-5xl"
            >
              Leadership shaped by{" "}
              <span className="text-[#1883D8]">decades of craft.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#DCEBFA] bg-[#F4F8FC] px-4 py-2 text-xs font-semibold text-[#0A2540]"
          >
            <Users className="h-4 w-4 text-[#1883D8]" aria-hidden="true" />
            <span>150+ Group Employees Driving Our FY 2028 Vision</span>
          </motion.div>
        </div>

        {/* 3-Column Directors Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {directors.map((director, index) => (
            <motion.article
              key={director.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
                ease: easeOutExpo,
              }}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCEBFA] bg-[#F7FAFD] p-5 transition-all duration-300 hover:border-[#1883D8]/60 hover:bg-white hover:shadow-xl hover:shadow-[#0A2540]/5 sm:p-6"
            >
              {/* Director Portrait Image Placeholder (Drop-in Ready) */}
              <ImagePlaceholder
                src={director.imageSrc}
                alt={director.name}
                slotLabel={director.imageSlot}
                title={director.name}
                hint={director.imageHint}
                initials={director.initials}
                aspectClass="aspect-[4/3]"
              />

              {/* Bio Content */}
              <div className="mt-6 flex flex-1 flex-col">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1883D8]">
                  {director.role}
                </span>

                <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B2239]">
                  {director.name}
                </h3>

                <span className="mt-2.5 inline-flex w-fit items-center rounded-full border border-[#DCEBFA] bg-white px-3 py-1 text-[11px] font-semibold text-[#475569]">
                  {director.experience}
                </span>

                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  {director.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectionFive;
