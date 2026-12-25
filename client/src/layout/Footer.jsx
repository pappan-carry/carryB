import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Logo from "../assets/logo/CarryB-Logo.svg";

/**
 * Primary navigation links matching the website's section IDs.
 */
const menuItems = [
  { name: "Home", id: "home" },
  { name: "Products", id: "Products" },
  { name: "About", id: "About" },
  { name: "Why Choose Us", id: "why-choose-us" },
  { name: "Contact", id: "Contact" },
];

/**
 * Product/solution links reflecting CarryB's core offerings.
 */
const solutionLinks = [
  { name: "Paper Bags", href: "#Products" },
  { name: "Cotton Bags", href: "#Products" },
  { name: "Custom Packaging", href: "#Products" },
  { name: "Plastic-Free Solutions", href: "#Products" },
];

/**
 * Legal / policy links. Update hrefs when dedicated routes are added.
 */
const legalLinks = [
  { name: "Privacy Policy", href: "#privacy-policy" },
  { name: "Terms of Service", href: "#terms" },
  { name: "Sustainability Pledge", href: "#About" },
];

/**
 * Inline social icons to prevent icon-library version mismatches.
 */
const LinkedInIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: LinkedInIcon,
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: InstagramIcon,
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1];

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  /**
   * Smoothly scrolls to a target section ID if present on the page.
   */
  const handleSmoothScroll = (event, id) => {
    try {
      const target = document.getElementById(id);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch {
      // Fallback to default anchor navigation if scrollIntoView fails
    }
  };

  return (
    <footer
      aria-label="Site Footer"
      className="relative w-full overflow-hidden border-t border-[#C4E0FA] bg-[#E8F3FD] text-[#0B2239]"
    >
      {/* Animated Multi-Layer Sky Gradient Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Shifting Diagonal Base Wash */}
        <motion.div
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage:
              "linear-gradient(120deg, #B8DCFA 0%, #D9ECFD 28%, #9BCFF9 55%, #CFE7FC 80%, #B8DCFA 100%)",
            backgroundSize: "300% 300%",
          }}
          className="absolute inset-0"
        />

        {/* Drifting Upper-Left CarryB Blue Orb */}
        <motion.div
          animate={{
            x: ["-15%", "30%", "-5%", "-15%"],
            y: ["-15%", "20%", "5%", "-15%"],
            scale: [1, 1.25, 0.95, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#1883D8]/35 via-[#5EB3F6]/30 to-transparent blur-3xl sm:h-[520px] sm:w-[520px]"
        />

        {/* Drifting Upper-Right Deep Sky Orb */}
        <motion.div
          animate={{
            x: ["20%", "-30%", "10%", "20%"],
            y: ["-10%", "25%", "-5%", "-10%"],
            scale: [1.1, 0.9, 1.2, 1.1],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-24 -top-16 h-[440px] w-[440px] rounded-full bg-gradient-to-bl from-[#1268B3]/25 via-[#1883D8]/30 to-transparent blur-3xl sm:h-[540px] sm:w-[540px]"
        />

        {/* Sweeping Mid-Section Glow */}
        <motion.div
          animate={{
            x: ["-20%", "25%", "-15%", "-20%"],
            y: ["10%", "-15%", "15%", "10%"],
            scale: [0.95, 1.15, 1, 0.95],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/3 top-1/4 h-[360px] w-[520px] rounded-full bg-gradient-to-r from-[#1883D8]/25 via-[#88C9FA]/35 to-transparent blur-3xl"
        />

        {/* Soft Bottom Fade to Clean White so Original Black-Text Logo Pops */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/35 to-white" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-8 pt-16 sm:px-6 md:pt-20 lg:px-8 lg:pt-24">
        {/* Top Stage: Statement Headline + Signature CarryB Pill CTA */}
        <div className="flex flex-col items-start justify-between gap-8 pb-12 sm:pb-14 lg:flex-row lg:items-end">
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
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Carry Goodness
              </p>
            </div>

            <h2 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-[46px]">
              Sustainable packaging your{" "}
              <span className="text-[#1883D8]">customers count on.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1, ease: easeOutExpo }}
            className="shrink-0"
          >
            <motion.button
              type="button"
              onClick={() => navigate("/contact")}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#0A2540] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0A2540]/15 transition-colors duration-300 hover:bg-[#1883D8] hover:shadow-[#1883D8]/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/35 sm:text-base"
            >
              <span>Get in Touch</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>
          </motion.div>
        </div>

        {/* Crisp Theme Divider */}
        <div aria-hidden="true" className="h-px w-full bg-[#1883D8]/15" />

        {/* Middle Stage: Navigation Columns (Left) + Social & Contact (Right) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
          className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left Link Groups */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Column 1: Site Navigation (menuItems) */}
            <nav aria-label="Footer Navigation">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Navigation
              </p>
              <ul className="space-y-3">
                {menuItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleSmoothScroll(e, item.id)}
                      className="text-sm font-medium text-[#475569] transition-colors duration-200 hover:text-[#0B2239] focus-visible:outline-none focus-visible:underline"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Column 2: Solutions */}
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Solutions
              </p>
              <ul className="space-y-3">
                {solutionLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) =>
                        handleSmoothScroll(e, link.href.replace("#", ""))
                      }
                      className="text-sm font-medium text-[#475569] transition-colors duration-200 hover:text-[#0B2239] focus-visible:outline-none focus-visible:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div className="col-span-2 sm:col-span-1">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Legal
              </p>
              <ul className="space-y-3">
                {legalLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-[#475569] transition-colors duration-200 hover:text-[#0B2239] focus-visible:outline-none focus-visible:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Group: Follow & Contact */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4 lg:col-start-9">
            {/* Follow */}
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Follow
              </p>
              <div className="flex items-center gap-2.5">
                {socialLinks.map(({ name, href, icon: SocialIcon }) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    whileHover={{ y: -2, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCEBFA] bg-white text-[#1883D8] shadow-sm transition-colors duration-200 hover:border-[#1883D8] hover:bg-[#1883D8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1883D8]/40"
                  >
                    <SocialIcon />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                Contact
              </p>
              <div className="space-y-2.5 text-sm font-medium text-[#475569]">
                <a
                  href="mailto:info@carryb.in"
                  className="group inline-flex items-center gap-1 font-semibold text-[#0B2239] transition-colors duration-200 hover:text-[#1883D8] focus-visible:outline-none focus-visible:underline"
                >
                  <span>info@carryb.in</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#1883D8] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <p className="text-[#475569]">Kerala, India</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Oversized Brand Wordmark / Logo Stage on Pure White Base */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.15, ease: easeOutExpo }}
          className="mt-16 sm:mt-20 lg:mt-24"
        >
          <div
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            onCopy={(e) => e.preventDefault()}
            className="relative block w-full select-none [-webkit-touch-callout:none] [-webkit-user-drag:none]"
          >
            <img
              src={Logo}
              alt="CarryB"
              loading="lazy"
              draggable={false}
              className="pointer-events-none mx-auto max-h-[110px] w-full select-none object-contain [-webkit-touch-callout:none] [-webkit-user-drag:none] sm:max-h-[165px] md:max-h-[210px] lg:max-h-[250px]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 z-10 select-none"
            />
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 border-t border-[#DCEBFA]/80 pt-6 text-center sm:mt-12">
          <p className="text-xs font-medium text-[#64748B]">
            &copy; {currentYear} CarryB. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
