import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, Leaf } from "lucide-react";

import ParallaxImage from "../../../assets/images/parallax/parallax-bg.jpg";

const ParallaxSection = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.0005,
  });

  const imageY = useTransform(
    smoothProgress,
    [0, 1],
    ["-6%", "6%"]
  );

  const imageScale = useTransform(
    smoothProgress,
    [0, 1],
    [1.15, 1.22]
  );

  const centerOpacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.5],
    [1, 1, 0]
  );

  const centerY = useTransform(
    smoothProgress,
    [0, 0.4],
    [0, -80]
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0A2540]"
    >
      {/* Sticky background */}
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Parallax image */}
        <motion.div
          style={{
            y: imageY,
            scale: imageScale,
          }}
          className="absolute inset-0 h-full w-full will-change-transform transform-gpu"
        >
          <img
            src={ParallaxImage}
            alt="Sustainable packaging"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-[62%_center] md:object-center"
          />
        </motion.div>

        {/* Dark overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[#0A2540]/35" />

        {/* Center content */}
        <div className="relative z-10 flex h-full items-center justify-center px-5 text-center">
          <motion.div
            style={{
              opacity: centerOpacity,
              y: centerY,
            }}
            className="max-w-3xl text-white will-change-transform transform-gpu"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0A2540]/45 px-5 py-2"
            >
              <Leaf className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                CarryB Sustainability
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl"
            >
              A Better Way
              <br />
              <span className="text-[#DCEBFA]">
                to Carry.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Thoughtfully designed packaging that brings
              together sustainability, quality and creativity.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* First overlapping white panel */}
      <div className="relative z-20 -mt-24 rounded-t-[40px] bg-[#f5f5f5] py-20 sm:-mt-32 sm:rounded-t-[64px] lg:py-28">

        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-3 sm:px-4 lg:grid-cols-2 lg:gap-20 lg:px-6">

          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#1883D8]"
            >
              Our philosophy
            </motion.p>

            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl font-extrabold leading-tight text-[#0A2540] sm:text-5xl"
            >
              Packaging should do more than just carry.
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              Every bag tells a story. At CarryB, we create
              packaging that represents your brand while
              making thoughtful choices for the environment.
            </motion.p>

            <motion.a
              href="#About"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ x: 4 }}
              className="group mt-8 inline-flex items-center gap-3 font-semibold text-[#1883D8]"
            >
              <span>Discover our story</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-[#F4F8FC] p-8 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-[#0A2540]/5 sm:p-12"
          >
            <div className="grid grid-cols-2 gap-8">

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="text-4xl font-extrabold text-[#1883D8] sm:text-5xl">
                  100%
                </h4>
                <p className="mt-2 text-sm text-slate-600">
                  Thoughtful design
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="text-4xl font-extrabold text-[#0A2540] sm:text-5xl">
                  Custom
                </h4>
                <p className="mt-2 text-sm text-slate-600">
                  Brand-focused solutions
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-2 border-t border-slate-200 pt-6"
              >
                <p className="text-lg font-semibold text-[#0A2540]">
                  Designed with purpose. Made to make an impact.
                </p>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Reveal spacer so the white panel scrolls up and reveals the full parallax image again */}
      <div aria-hidden="true" className="h-screen" />
    </section>
  );
};

export default ParallaxSection;
