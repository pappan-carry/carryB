import React from "react";
import ContactForm from "./components/ContactForm";
import ContactMap from "./components/ContactMap";

const ContactSection = ({ onSubmitInquiry }) => {
  return (
    <section
      id="Contact"
      aria-labelledby="contact-heading"
      className="relative w-full overflow-hidden py-10 text-[#0B2239] sm:py-12 lg:py-19"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          <ContactForm onSubmitInquiry={onSubmitInquiry} />
          <ContactMap />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
