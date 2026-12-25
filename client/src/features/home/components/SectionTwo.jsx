import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Leaf, Recycle, Shirt, Palette, ArrowRight, Play } from "lucide-react";

import SectioTwoImg from "../../../assets/images/section-two/1im.png";

const features = [
  { icon: Recycle, label: "Recycled paper" },
  { icon: Shirt, label: "Organic cotton" },
  { icon: Palette, label: "Custom printing" },
];

const SectionTwo = () => {
  const navigate = useNavigate();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : true,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (e) => setIsDesktop(e.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  return (
    <section className="w-full overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-3 py-12 sm:px-4 md:py-16 lg:px-6 lg:py-24">
        <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1883D8]/20 bg-white px-4 py-2 shadow-sm"
            >
              <Leaf className="h-4 w-4 text-[#1883D8]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#0A2540] sm:text-sm">
                Sustainable packaging leader
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[clamp(2.5rem,7vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight text-[#0B2239]"
            >
              Packaging with a{" "}
              <span className="relative inline-block text-[#1883D8]">
                purpose.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-2 w-full text-[#1883D8]/30 sm:h-3"
                >
                  <path
                    d="M2 9 C 50 2, 150 2, 198 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-5 text-lg font-semibold text-[#0A2540] sm:text-xl"
            >
              Carry goodness. Make an impact.
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-[#475569] sm:text-lg lg:mx-0"
            >
              Premium paper bags, cotton bags and custom packaging solutions
              designed to help your brand stand out while making a better,
              greener choice.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <motion.button
                type="button"
                onClick={() => navigate("/our-products")}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0A2540] px-7 py-4 font-semibold text-white shadow-lg shadow-[#0A2540]/20 transition-colors duration-300 hover:bg-[#1883D8] hover:shadow-[#1883D8]/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
              >
                Explore catalog
                <ArrowRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => navigate("/why-choose-us")}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex cursor-pointer items-center justify-center gap-3 rounded-full border border-[#0A2540]/20 bg-white/70 px-6 py-4 font-semibold text-[#0A2540] backdrop-blur transition-all duration-300 hover:border-[#1883D8] hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DCEBFA] text-[#1883D8] transition-colors group-hover:bg-[#1883D8] group-hover:text-white">
                  <Play
                    className="ml-0.5 h-3 w-3 fill-current"
                    aria-hidden="true"
                  />
                </span>
                Watch film
              </motion.button>
            </motion.div>

            {/* Feature chips */}
            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                    delayChildren: 0.2,
                  },
                },
              }}
              className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-slate-200 pt-6 lg:justify-start"
            >
              {features.map(({ icon: Icon, label }) => (
                <motion.li
                  key={label}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="flex items-center gap-2 text-sm font-medium text-slate-700"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCEBFA] text-[#1883D8]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {label}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Image */}
          <motion.div
            initial={
              isDesktop
                ? { opacity: 0, scale: 0.94, x: 30 }
                : { opacity: 0, scale: 0.94, y: 30 }
            }
            whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <motion.img
              src={SectioTwoImg}
              alt="CarryB sustainable paper and cotton bags"
              className="h-auto w-full max-w-sm object-contain sm:max-w-md lg:max-w-none"
              loading="eager"
              whileHover={{ scale: 1.025 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SectionTwo;
