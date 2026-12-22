import React from "react";
import { motion } from "motion/react";
import { Building2, Factory } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1];

const GOOGLE_MAPS_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4895.242731573956!2d76.34604427587898!3d10.060466971989834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d5636dbbb9f%3A0xea7582619f628c73!2sCarryB%20Paper%20Bags!5e1!3m2!1sen!2sin!4v1797755560258!5m2!1sen!2sin";

const ADDRESSES = [
  {
    label: "Reg. Office",
    line: "Adhav Packs Pvt Ltd, 6th Floor, 62/89, Ernakulam, Kerala - 682016",
    icon: Building2,
  },
  {
    label: "Factory",
    line: "Adhav Packs Pvt Ltd, No. 2/314, Dindigul, Tamil Nadu - 624618",
    icon: Factory,
  },
];

const ContactMap = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
      className="flex flex-col gap-4 lg:col-span-6"
    >
      {/* Interactive Google Maps Container */}
      <div className="relative isolate min-h-[380px] w-full flex-1 overflow-hidden rounded-3xl border border-[#DCEBFA] bg-[#F4F8FC] shadow-sm sm:min-h-[460px] lg:min-h-[540px]">
        <iframe
          title="CarryB Paper Bags Location on Google Maps"
          src={GOOGLE_MAPS_EMBED_SRC}
          className="absolute inset-0 h-full w-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      {/* Registered Office & Factory Address Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ADDRESSES.map(({ label, line, icon: Icon }) => (
          <div
            key={label}
            className="flex items-start gap-3 rounded-2xl border border-[#DCEBFA] bg-[#F7FAFD] p-4 transition-colors duration-200 hover:border-[#1883D8]/50"
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DCEBFA] text-[#1883D8]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1883D8]">
                {label}
              </p>
              <address className="mt-1 break-words text-xs not-italic leading-relaxed text-[#475569]">
                {line}
              </address>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ContactMap;
