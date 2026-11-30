// import React from "react";
// import {
//   Leaf,
//   Gem,
//   SlidersHorizontal,
//   Feather,
//   Store,
//   Sparkles,
// } from "lucide-react";

// // Card spans form a tidy grid:
// //  sm (2 cols): wide, 1, 1, wide, 1, 1
// //  lg (3 cols): [wide 1] [1 wide] [1 wide]
// const features = [
//   {
//     title: "Eco-friendly & sustainable",
//     description: "Better choices for a greener tomorrow.",
//     icon: Leaf,
//     span: "sm:col-span-2 lg:col-span-2",
//     variant: "dark",
//   },
//   {
//     title: "Premium quality",
//     description: "Crafted with attention to every detail.",
//     icon: Gem,
//     span: "",
//     variant: "light",
//   },
//   {
//     title: "Fully customizable",
//     description: "Packaging that reflects your identity.",
//     icon: SlidersHorizontal,
//     span: "",
//     variant: "light",
//   },
//   {
//     title: "Lightweight & durable",
//     description: "Made for everyday strength and ease.",
//     icon: Feather,
//     span: "sm:col-span-2 lg:col-span-2",
//     variant: "tint",
//   },
//   {
//     title: "Perfect for your brand",
//     description: "Make every package memorable.",
//     icon: Store,
//     span: "",
//     variant: "light",
//   },
//   {
//     title: "Made to make an impact",
//     description: "Thoughtful packaging with purpose.",
//     icon: Sparkles,
//     span: "sm:col-span-1 lg:col-span-2",
//     variant: "light",
//   },
// ];

// const styles = {
//   dark: {
//     card: "bg-[#0A2540] border-[#0A2540] text-white",
//     icon: "bg-white/10 text-white",
//     title: "text-white",
//     desc: "text-slate-300",
//   },
//   tint: {
//     card: "bg-[#DCEBFA] border-[#DCEBFA]",
//     icon: "bg-white text-[#1883D8]",
//     title: "text-[#0B2239]",
//     desc: "text-slate-600",
//   },
//   light: {
//     card: "bg-white border-[#DCEBFA] hover:border-[#1883D8]",
//     icon: "bg-[#DCEBFA] text-[#1883D8] group-hover:bg-[#1883D8] group-hover:text-white",
//     title: "text-[#0B2239]",
//     desc: "text-slate-500",
//   },
// };

// const SectionThree = () => {
//   return (
//     <section className="w-full border-y border-[#DCEBFA] bg-[#F4F8FC]">
//       <div className="mx-auto max-w-[1440px] px-3 py-14 sm:px-4 md:py-16 lg:px-6 lg:py-20">
//         {/* Header */}
//         <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-12">
//           <div>
//             <p className="mb-2 text-sm font-semibold text-[#1883D8]">
//               The CarryB difference
//             </p>
//             <h2 className="text-3xl font-extrabold tracking-tight text-[#0B2239] sm:text-4xl">
//               More than just packaging.
//             </h2>
//           </div>

//           <p className="max-w-sm text-sm leading-relaxed text-slate-600 sm:text-base">
//             Every detail is designed to bring quality, functionality and
//             sustainability together.
//           </p>
//         </div>

//         {/* Grid */}
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
//           {features.map(({ title, description, icon: Icon, span, variant }) => {
//             const s = styles[variant];
//             const isDark = variant === "dark";

//             return (
//               <div
//                 key={title}
//                 className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:shadow-lg hover:shadow-[#0A2540]/10 sm:p-6 ${s.card} ${span} ${
//                   isDark ? "lg:gap-6 lg:p-8" : ""
//                 }`}
//               >
//                 {isDark && (
//                   <div
//                     aria-hidden="true"
//                     className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#1883D8]/30 blur-2xl"
//                   />
//                 )}

//                 <div
//                   className={`relative flex shrink-0 items-center justify-center rounded-xl transition-colors ${s.icon} ${
//                     isDark ? "h-12 w-12 lg:h-16 lg:w-16" : "h-12 w-12"
//                   }`}
//                 >
//                   <Icon
//                     className={isDark ? "h-6 w-6 lg:h-8 lg:w-8" : "h-6 w-6"}
//                     aria-hidden="true"
//                   />
//                 </div>

//                 <div className="relative">
//                   <h3
//                     className={`mb-1 font-bold ${s.title} ${
//                       isDark ? "text-lg lg:text-2xl" : "text-base sm:text-lg"
//                     }`}
//                   >
//                     {title}
//                   </h3>
//                   <p
//                     className={`leading-relaxed ${s.desc} ${
//                       isDark ? "text-sm lg:text-base" : "text-sm"
//                     }`}
//                   >
//                     {description}
//                   </p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default SectionThree;



import React from "react";
import { motion } from "motion/react";
import {
  Leaf,
  Gem,
  SlidersHorizontal,
  Feather,
  Store,
  Sparkles,
} from "lucide-react";

const features = [
  {
    title: "Eco-friendly & sustainable",
    description: "Better choices for a greener tomorrow.",
    icon: Leaf,
    span: "sm:col-span-2 lg:col-span-2",
    variant: "dark",
  },
  {
    title: "Premium quality",
    description: "Crafted with attention to every detail.",
    icon: Gem,
    span: "",
    variant: "light",
  },
  {
    title: "Fully customizable",
    description: "Packaging that reflects your identity.",
    icon: SlidersHorizontal,
    span: "",
    variant: "light",
  },
  {
    title: "Lightweight & durable",
    description: "Made for everyday strength and ease.",
    icon: Feather,
    span: "sm:col-span-2 lg:col-span-2",
    variant: "tint",
  },
  {
    title: "Perfect for your brand",
    description: "Make every package memorable.",
    icon: Store,
    span: "",
    variant: "light",
  },
  {
    title: "Made to make an impact",
    description: "Thoughtful packaging with purpose.",
    icon: Sparkles,
    span: "sm:col-span-1 lg:col-span-2",
    variant: "light",
  },
];

const styles = {
  dark: {
    card: "bg-[#0A2540] border-[#0A2540] text-white",
    icon: "bg-white/10 text-white",
    title: "text-white",
    desc: "text-slate-300",
  },
  tint: {
    card: "bg-[#DCEBFA] border-[#DCEBFA]",
    icon: "bg-white text-[#1883D8]",
    title: "text-[#0B2239]",
    desc: "text-slate-600",
  },
  light: {
    card: "bg-white border-[#DCEBFA] hover:border-[#1883D8]",
    icon: "bg-[#DCEBFA] text-[#1883D8] group-hover:bg-[#1883D8] group-hover:text-white",
    title: "text-[#0B2239]",
    desc: "text-slate-500",
  },
};

const SectionThree = () => {
  return (
    <section className="w-full border-y border-[#DCEBFA] bg-[#F4F8FC]">
      <div className="mx-auto max-w-[1440px] px-3 py-14 sm:px-4 md:py-16 lg:px-6 lg:py-20">

        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-12">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="mb-2 text-sm font-semibold text-[#1883D8]">
              The CarryB difference
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B2239] sm:text-4xl">
              More than just packaging.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-sm text-sm leading-relaxed text-slate-600 sm:text-base"
          >
            Every detail is designed to bring quality, functionality and
            sustainability together.
          </motion.p>

        </div>

        {/* Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
              },
            },
          }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          {features.map(({ title, description, icon: Icon, span, variant }) => {
            const s = styles[variant];
            const isDark = variant === "dark";

            return (
              <motion.div
                key={title}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 35,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                  },
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25 },
                }}
                className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border p-5 transition-shadow duration-300 hover:shadow-lg hover:shadow-[#0A2540]/10 sm:p-6 ${s.card} ${span} ${
                  isDark ? "lg:gap-6 lg:p-8" : ""
                }`}
              >
                {/* Animated multi-gradient mesh for dark card */}
                {isDark && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                  >
                    <motion.div
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                      }}
                      transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      style={{
                        backgroundImage:
                          "linear-gradient(120deg, #092038 0%, #0A2540 30%, #13426F 55%, #0E3357 80%, #092038 100%)",
                        backgroundSize: "300% 300%",
                      }}
                      className="absolute inset-0"
                    />
                    <motion.div
                      animate={{
                        x: ["-20%", "40%", "-10%", "-20%"],
                        y: ["-20%", "30%", "10%", "-20%"],
                        scale: [1, 1.3, 0.95, 1],
                      }}
                      transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-tr from-[#164E85]/65 via-[#1883D8]/35 to-transparent blur-2xl"
                    />
                    <motion.div
                      animate={{
                        x: ["30%", "-35%", "15%", "30%"],
                        y: ["20%", "-25%", "35%", "20%"],
                        scale: [1.1, 0.9, 1.25, 1.1],
                      }}
                      transition={{
                        duration: 11,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-gradient-to-bl from-[#134678]/65 via-[#1883D8]/30 to-transparent blur-3xl"
                    />
                    <motion.div
                      animate={{
                        x: ["-10%", "25%", "-25%", "-10%"],
                        y: ["30%", "-15%", "10%", "30%"],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 14,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute left-1/3 top-1/4 h-56 w-56 rounded-full bg-gradient-to-r from-[#0C2C4D]/70 via-[#185691]/45 to-transparent blur-2xl"
                    />
                  </div>
                )}

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  transition={{ duration: 0.25 }}
                  className={`relative z-10 flex shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${s.icon} ${
                    isDark ? "h-12 w-12 lg:h-16 lg:w-16" : "h-12 w-12"
                  }`}
                >
                  <Icon
                    className={isDark ? "h-6 w-6 lg:h-8 lg:w-8" : "h-6 w-6"}
                    aria-hidden="true"
                  />
                </motion.div>

                {/* Text */}
                <div className="relative z-10">
                  <h3
                    className={`mb-1 font-bold ${s.title} ${
                      isDark ? "text-lg lg:text-2xl" : "text-base sm:text-lg"
                    }`}
                  >
                    {title}
                  </h3>

                  <p
                    className={`leading-relaxed ${s.desc} ${
                      isDark ? "text-sm lg:text-base" : "text-sm"
                    }`}
                  >
                    {description}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default SectionThree;
