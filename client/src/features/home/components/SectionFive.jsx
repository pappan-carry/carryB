// import React from "react";
// import { motion } from "motion/react";
// import { ArrowRight, Eye, Sparkles, Target } from "lucide-react";
// import BgImg from "../../../assets/images/section-five/931f2d_fb788f96c7e24e8297531cb53b48e9d5~mv2.avif";

// const pillars = [
//   {
//     title: "Our Mission",
//     description:
//       "To deliver innovative, high-quality and plastic-free packaging that creates value for people, brands and the planet.",
//     icon: Target,
//   },
//   {
//     title: "Our Vision",
//     description:
//       "To be a leading sustainable packaging partner in India, driving a cleaner and greener future.",
//     icon: Eye,
//   },
// ];

// const SectionFive = () => {
//   return (
//     <section id="About" className="w-full overflow-hidden">
//       <div className="mx-auto max-w-[1440px] px-3 py-14 sm:px-4 md:py-20 lg:px-6 lg:py-24">
//         <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
//           {/* Left Column: About Copy & CTA */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.25 }}
//             transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
//             className="lg:col-span-4"
//           >
//             <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8] sm:text-sm">
//               About CarryB
//             </p>

//             <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0B2239] sm:text-4xl xl:text-[42px]">
//               Sustainable Packaging for a{" "}
//               <span className="text-[#1883D8]">Greener Tomorrow</span>
//             </h2>

//             <p className="mt-5 text-base leading-relaxed text-[#475569]">
//               CarryB is a Kerala-based sustainable packaging manufacturer,
//               delivering high-quality, eco-friendly paper bags and packaging
//               solutions for brands across industries.
//             </p>

//             <motion.a
//               href="#Contact"
//               whileHover={{ scale: 1.03 }}
//               whileTap={{ scale: 0.97 }}
//               className="group mt-8 inline-flex items-center gap-3 rounded-full border border-[#0A2540]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#0A2540] shadow-sm transition-all duration-300 hover:border-[#1883D8] hover:bg-[#0A2540] hover:text-white sm:text-base"
//             >
//               <span>Know More</span>
//               <ArrowRight
//                 className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
//                 aria-hidden="true"
//               />
//             </motion.a>
//           </motion.div>

//           {/* Center Column: Manufacturing Image */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.95, y: 24 }}
//             whileInView={{ opacity: 1, scale: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.25 }}
//             transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
//             className="lg:col-span-4"
//           >
//             <div className="group relative overflow-hidden rounded-3xl border border-[#DCEBFA] bg-white shadow-lg shadow-[#0A2540]/5">
//               <img
//                 src={BgImg}
//                 alt="CarryB sustainable kraft paper roll manufacturing"
//                 className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 lg:aspect-[5/4]"
//               />
//             </div>
//           </motion.div>

//           {/* Right Column: Mission & Vision */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.25 }}
//             transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
//             className="flex flex-col gap-4 lg:col-span-4"
//           >
//             {pillars.map(({ title, description, icon: Icon }) => (
//               <div
//                 key={title}
//                 className="group rounded-2xl border border-[#DCEBFA] bg-white p-5 transition-all duration-300 hover:border-[#1883D8] hover:shadow-lg hover:shadow-[#0A2540]/5 sm:p-6"
//               >
//                 <div className="flex items-start gap-4">
//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DCEBFA] text-[#1883D8] transition-colors duration-300 group-hover:bg-[#1883D8] group-hover:text-white">
//                     <Icon className="h-6 w-6" aria-hidden="true" />
//                   </div>

//                   <div>
//                     <h3 className="mb-1.5 text-lg font-bold text-[#0B2239]">
//                       {title}
//                     </h3>
//                     <p className="text-sm leading-relaxed text-slate-600">
//                       {description}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SectionFive;


import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Eye, Sparkles, Target } from "lucide-react";
import BgImg from "../../../assets/images/section-five/931f2d_fb788f96c7e24e8297531cb53b48e9d5~mv2.avif";

const pillars = [
  {
    step: "01",
    title: "Our Mission",
    description:
      "To deliver innovative, high-quality and plastic-free packaging that creates value for people, brands and the planet.",
    icon: Target,
  },
  {
    step: "02",
    title: "Our Vision",
    description:
      "To be a leading sustainable packaging partner in India, driving a cleaner and greener future.",
    icon: Eye,
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1];

const SectionFive = () => {
  const navigate = useNavigate();

  return (
    <section
      id="About"
      aria-labelledby="about-carryb-heading"
      className="relative w-full overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1440px] px-4 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
        {/* Upper Stage: 50/50 Editorial Copy & Clean Photography */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Clean Framed Image (No Overlays) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
            className="relative lg:col-span-6"
          >
            {/* Geometric Offset Accent */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-full w-full rounded-[28px] border-2 border-[#DCEBFA] sm:-bottom-4 sm:-left-4"
            />
            <div
              aria-hidden="true"
              className="absolute -right-2 -top-2 h-24 w-24 rounded-tr-[28px] border-r-4 border-t-4 border-[#1883D8]"
            />

            <div className="group relative overflow-hidden rounded-[26px] bg-white shadow-xl shadow-[#0B2239]/8">
              <img
                src={BgImg}
                alt="CarryB sustainable kraft paper roll manufacturing"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover object-[center_75%] scale-110 translate-x-3 md:scale-100 md:translate-x-0 transition-transform duration-700 ease-out md:group-hover:scale-105 lg:aspect-[5/4]"
              />
            </div>
          </motion.div>

          {/* Right Column: Narrative & Action */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.08, ease: easeOutExpo }}
            className="lg:col-span-6 lg:pl-4"
          >
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#1883D8]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1883D8] sm:text-sm">
                About CarryB
              </p>
            </div>

            <h2
              id="about-carryb-heading"
              className="text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0B2239] sm:text-4xl xl:text-[46px]"
            >
              Sustainable Packaging for a{" "}
              <span className="text-[#1883D8]">Greener Tomorrow</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              CarryB is a Kerala-based sustainable packaging manufacturer,
              delivering high-quality, eco-friendly paper bags and packaging
              solutions for brands across industries.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <motion.button
                type="button"
                onClick={() => navigate("/about")}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#0B2239] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0B2239]/15 transition-colors duration-300 hover:bg-[#1883D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1883D8] focus-visible:ring-offset-2 sm:text-base"
              >
                <span>Know More</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0B2239]/80">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1883D8]" />
                <span>100% Plastic-Free Solutions</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Lower Stage: Anchored Dark-Navy Mission & Vision Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15, ease: easeOutExpo }}
          className="relative mt-14 overflow-hidden rounded-[28px] bg-[#0B2239] shadow-2xl shadow-[#0B2239]/15 lg:mt-20"
        >
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#1883D8]/25 blur-3xl"
          />

          <div className="relative grid grid-cols-1 divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
            {pillars.map(({ step, title, description, icon: Icon }) => (
              <div
                key={title}
                className="group relative p-7 transition-colors duration-300 hover:bg-white/[0.03] sm:p-9 lg:p-11"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#1883D8]/15 text-[#5BB4F8] ring-1 ring-[#1883D8]/30 transition-all duration-300 group-hover:bg-[#1883D8] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#1883D8]/30">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-xl font-bold tracking-tight text-white">
                        {title}
                      </h3>
                      <span className="font-mono text-xs font-semibold tracking-widest text-[#5BB4F8]/60">
                        {step}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionFive;