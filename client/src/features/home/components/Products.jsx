// import React from "react";
// import CircularGallery from "../../../components/CircularGallery";
// import product1 from "../../../assets/images/products/1.png";
// import product2 from "../../../assets/images/products/2.png";
// import product4 from "../../../assets/images/products/4.png";
// import product5 from "../../../assets/images/products/5.png";

// const products = [
//   {
//     image: product1,
//     text: "Product One",
//     description: "A short description of the first product.",
//   },
//   {
//     image: product2,
//     text: "Product Two",
//     description: "A short description of the second product.",
//   },
//   {
//     image: product4,
//     text: "Product Four",
//     description: "A short description of the fourth product.",
//   },
//   {
//     image: product5,
//     text: "Product Five",
//     description: "A short description of the fifth product.",
//   },
// ];

// const Products = () => {
//   return (
//     <section
//       id="products"
//       className="relative w-full overflow-hidden bg-[#052A5C] py-20 sm:py-24"
//     >
//       <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
//         <div className="mb-10 flex flex-col gap-4 sm:mb-14">
//           <span className="text-sm font-medium uppercase tracking-[0.2em] text-blue-200">
//             Our Products
//           </span>

//           <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
//             <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
//               Explore our range of products
//             </h2>

//             <p className="max-w-md text-sm leading-7 text-blue-100/80 sm:text-base">
//               Discover thoughtfully crafted products designed to meet your needs
//               with quality and reliability.
//             </p>
//           </div>
//         </div>

//         <div className="h-[420px] w-full sm:h-[520px] lg:h-[600px]">
//           <CircularGallery
//             items={products}
//             bend={2}
//             textColor="#ffffff"
//             borderRadius={0.06}
//             font="600 26px Figtree"
//             scrollSpeed={2}
//             scrollEase={0.05}
//             itemSize={1}
//             itemAspect={0.78}
//             gap={0.3}
//             wave={1}
//             fadeEdges={0.12}
//             shadow={0.2}
//             grayscale={false}
//             showTitles={true}
//             snap={true}
//             autoScroll={0}
//             openOnClick={true}
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Products;

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import CircularGallery from "../../../components/CircularGallery";
import product1 from "../../../assets/images/products/1.png";
import product2 from "../../../assets/images/products/2.png";
import product4 from "../../../assets/images/products/4.png";
import product5 from "../../../assets/images/products/5.png";

const products = [
  {
    image: product1,
    text: "Product One",
    description: "A short description of the first product.",
  },
  {
    image: product2,
    text: "Product Two",
    description: "A short description of the second product.",
  },
  {
    image: product4,
    text: "Product Four",
    description: "A short description of the fourth product.",
  },
  {
    image: product5,
    text: "Product Five",
    description: "A short description of the fifth product.",
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1];

const Products = () => {
  const handleSmoothScroll = (event, id) => {
    try {
      const target = document.getElementById(id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch {
      // Fallback to default anchor navigation
    }
  };

  return (
    <section
      id="Products"
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#0A2540] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Mesh matching SectionThree's dark card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          style={{
            backgroundImage:
              "linear-gradient(120deg, #092038 0%, #0A2540 35%, #113A63 65%, #0A2540 100%)",
          }}
          className="absolute inset-0"
        />
        <motion.div
          animate={{
            x: ["-15%", "25%", "-10%", "-15%"],
            y: ["-15%", "20%", "5%", "-15%"],
            scale: [1, 1.2, 0.95, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#164E85]/55 via-[#1883D8]/25 to-transparent blur-3xl will-change-transform"
        />
        <motion.div
          animate={{
            x: ["20%", "-25%", "10%", "20%"],
            y: ["15%", "-20%", "20%", "15%"],
            scale: [1.05, 0.92, 1.18, 1.05],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-28 -right-16 h-[460px] w-[460px] rounded-full bg-gradient-to-bl from-[#134678]/55 via-[#1883D8]/20 to-transparent blur-3xl will-change-transform"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="max-w-2xl"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#1883D8]"
              />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DCEBFA]">
                Our Products
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Explore our range of{" "}
              <span className="text-[#DCEBFA]">sustainable packaging.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
            className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            Discover thoughtfully crafted paper bags, cotton bags, and custom
            packaging built for everyday strength and lasting brand presence.
          </motion.p>
        </div>

        {/* Crisp Theme Divider */}
        <div aria-hidden="true" className="h-px w-full bg-white/10" />

        {/* Circular Gallery Stage */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, delay: 0.1, ease: easeOutExpo }}
          className="mt-6 h-[420px] w-full sm:mt-8 sm:h-[520px] lg:h-[600px]"
        >
          <CircularGallery
            items={products}
            bend={2}
            textColor="#ffffff"
            borderRadius={0.06}
            font="600 26px Figtree"
            scrollSpeed={2}
            scrollEase={0.05}
            itemSize={1}
            itemAspect={0.78}
            gap={0.3}
            wave={1}
            fadeEdges={0.12}
            shadow={0.2}
            grayscale={false}
            showTitles={true}
            snap={true}
            autoScroll={0}
            openOnClick={true}
          />
        </motion.div>

        {/* Bottom Utility Bar: Interaction Cue + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15, ease: easeOutExpo }}
          className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300">
            <MoveHorizontal
              className="h-4 w-4 text-[#1883D8]"
              aria-hidden="true"
            />
            <span>Drag or scroll to browse · Click any item for details</span>
          </div>

          <motion.a
            href="#Contact"
            onClick={(e) => handleSmoothScroll(e, "Contact")}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A2540] shadow-lg shadow-black/15 transition-colors duration-300 hover:bg-[#1883D8] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
          >
            <span>Request Custom Packaging</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
