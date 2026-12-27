import React from "react";
import { motion } from "motion/react";
import DroneShot from "../../../assets/images/drone-shot.webp";

const easeOutExpo = [0.22, 1, 0.36, 1];

const DEFAULT_FACILITY_IMAGE = {
  src: DroneShot,
  alt: "CarryB manufacturing facility engineer beside kraft paper reel",
  slotLabel: "Image 01 · Add Facility Image",
  title: "Manufacturing Facility Portrait",
  hint: "Portrait or square photo of your engineer, paper reels, or plant floor (4:5 or 1:1 ratio recommended).",
};

const facilitySpecs = [
  {
    value: "5 Lines",
    label: "High-tech bag making machines",
  },
  {
    value: "4-Colour",
    label: "Flexo reel-to-reel printing",
  },
  {
    value: "100%",
    label: "Recyclable including handles",
  },
  {
    value: "80%+",
    label: "Post-consumer recycled option",
  },
];

/**
 * Band 2: Manufacturing Facility Overview
 */
const ManufacturingFacility = ({
  facilityImageSrc = DEFAULT_FACILITY_IMAGE.src,
}) => {
  return (
    <div
      id="manufacturing-facility-overview"
      className="w-full bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#1883D8]"
              />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Precision Packaging Engineering
              </span>
            </div>

            <h3 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-5xl">
              Manufacturing <span className="text-[#1883D8]">Facility</span>
            </h3>

            <p className="mt-6 text-base leading-relaxed text-[#475569] sm:text-[17px]">
              Our expansive manufacturing facility in Udumalpet, Tamil Nadu,
              consists of five high-tech paper bag making machines, a 4 colour
              reel to reel printer and slitter re-winder that together
              manufacture CarryB&apos;s range of products containing both virgin
              and recycled paper bags designed as per client specifications. It
              is of significance that CarryB&apos;s custom printed bags are
              created on a high precision Flexo 4 colour printing platform, a
              fully automatic machine that enables more efficient adhesion and
              surficial finish on all types of customized bags.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              Virgin paper is manufactured by chemically or mechanically
              separating cellulose fibres from wood or fibre crops and does not
              contain any recycled material. Recyclable paper bags on the other
              hand are either 100% recyclable including the handles, or contain
              at least 80% post-consumer recycled paper content.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#DCEBFA] pt-7 sm:grid-cols-4">
              {facilitySpecs.map((spec) => (
                <div key={spec.value}>
                  <p className="text-2xl font-extrabold tracking-tight text-[#0A2540] sm:text-[26px]">
                    {spec.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#64748B]">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: easeOutExpo }}
            className="group relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none lg:pl-8"
          >
            <div className="relative aspect-[4/4] w-full overflow-hidden rounded-3xl bg-[#EAF3FC] sm:aspect-[5/4] lg:aspect-[4/4]">
              <img
                src={facilityImageSrc}
                alt={DEFAULT_FACILITY_IMAGE.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ManufacturingFacility;
