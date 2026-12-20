import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Factory,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";

/**
 * Shared CarryB easing curve matching ParallaxSection, SectionThree, About, and Footer.
 */
const easeOutExpo = [0.22, 1, 0.36, 1];

/* ============================================================================
 * OFFICIAL CARRYB CONTACT & MAP CONFIGURATION
 * ============================================================================ */

const GOOGLE_MAPS_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4895.242731573956!2d76.34604427587898!3d10.060466971989834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d5636dbbb9f%3A0xea7582619f628c73!2sCarryB%20Paper%20Bags!5e1!3m2!1sen!2sin!4v1797755560258!5m2!1sen!2sin";

const CONTACT_DETAILS = {
  email: "info@carryb.in",
  phones: [
    { display: "+91 73566 02952", href: "tel:+917356602952" },
    { display: "+91 73566 02954", href: "tel:+917356602954" },
  ],
  addresses: [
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
  ],
};

/**
 * Inline social icons matching Footer to avoid icon-library version mismatches.
 */
const FacebookIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14A22.8 22.8 0 0 0 14.32 3c-2.44 0-4.12 1.49-4.12 4.23V9.6H7.44v3.2h2.76V21h3.3z" />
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
    name: "Facebook",
    href: "https://facebook.com",
    icon: FacebookIcon,
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: InstagramIcon,
  },
];

/**
 * Exact 4 form fields matching the original CarryB contact form:
 * First Name, Last Name, Email *, and Message.
 */
const INITIAL_FORM_STATE = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
};

/**
 * ContactSection
 * Clean split-screen contact section (`id="Contact"`) inspired by the Untitled UI
 * reference layout and styled to CarryB's visual system.
 *
 * Optional Props:
 * - onSubmitInquiry (async function): Connect your API, EmailJS, or Formspree handler.
 *   Receives `{ firstName, lastName, email, message, submittedAt }`.
 */
const ContactSection = ({ onSubmitInquiry }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // "idle" | "submitting" | "success" | "error"
  const [submitError, setSubmitError] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  /**
   * Copies the email address with a fallback for restricted clipboard environments.
   */
  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_DETAILS.email);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = CONTACT_DETAILS.email;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  };

  /**
   * Updates an individual form field and clears its inline error message.
   */
  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setSubmitError("");
    }
  };

  /**
   * Validates the form fields (Email is strictly required, matching the original UI).
   */
  const validateForm = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    return nextErrors;
  };

  /**
   * Submits the form payload with loading state and safe error handling.
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("submitting");
    setSubmitError("");

    const payload = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      if (typeof onSubmitInquiry === "function") {
        await onSubmitInquiry(payload);
      } else {
        // Brief simulated delay until wired to your email/backend endpoint
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setSubmitError(
        err?.message ||
          `We couldn't send your message right now. Please email us directly at ${CONTACT_DETAILS.email}.`,
      );
    }
  };

  /**
   * Resets the form so another inquiry can be submitted.
   */
  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setStatus("idle");
    setSubmitError("");
  };

  return (
    <section
      id="Contact"
      aria-labelledby="contact-heading"
      className="relative w-full overflow-hidden py-10 text-[#0B2239] sm:py-12 lg:py-19"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Split Layout matching Reference: Left Form & Quick Actions | Right Full Map + Addresses */}
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* =================================================================
              LEFT COLUMN: HEADER + DIRECT ACTION LINKS + MINIMAL 4-FIELD FORM
              ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="flex flex-col justify-center lg:col-span-6 lg:py-2"
          >
            <div className="w-full max-w-xl">
              {/* Eyebrow */}
              <div className="mb-3 flex items-center gap-2">
                <MessageSquare
                  className="h-4 w-4 text-[#1883D8]"
                  aria-hidden="true"
                />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1883D8]">
                  Let&apos;s Connect
                </span>
              </div>

              {/* Heading */}
              <h2
                id="contact-heading"
                className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0B2239] sm:text-4xl lg:text-[44px]"
              >
                How can we help?
              </h2>

              {/* Subtitle from Original CarryB Contact Page */}
              <p className="mt-3.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                Your reliable Paper Bag Manufacturer for Eco-friendly, Custom,
                and Wholesale paper bags with Sustainable packaging solutions.
              </p>

              {/* Quick Contact Action Links (Inspired by Reference's Blue Icon Link Stack) */}
              <div className="mt-6 space-y-2.5 border-b border-[#DCEBFA] pb-6">
                {/* Email Action */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#1883D8] transition-colors hover:text-[#0A2540]"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Shoot us an email — {CONTACT_DETAILS.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      copiedEmail ? "Email copied" : "Copy email address"
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DCEBFA] bg-[#F7FAFD] px-2.5 py-0.5 text-[11px] font-semibold text-[#475569] transition-colors hover:border-[#1883D8] hover:text-[#1883D8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1883D8]/40"
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className="h-3 w-3 text-[#1883D8]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Actions */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#1883D8]">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <a
                      href={CONTACT_DETAILS.phones[0].href}
                      className="transition-colors hover:text-[#0A2540] hover:underline"
                    >
                      {CONTACT_DETAILS.phones[0].display}
                    </a>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      /
                    </span>
                    <a
                      href={CONTACT_DETAILS.phones[1].href}
                      className="transition-colors hover:text-[#0A2540] hover:underline"
                    >
                      {CONTACT_DETAILS.phones[1].display}
                    </a>
                  </div>
                </div>

                {/* Social Actions */}
                <div className="flex items-center gap-3 pt-1">
                  {socialLinks.map(({ name, href, icon: SocialIcon }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1883D8] transition-colors hover:text-[#0A2540]"
                    >
                      <SocialIcon />
                      <span>{name}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-70"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>

              {/* Minimal 4-Field Contact Form (First Name, Last Name, Email *, Message) */}
              <div className="mt-7">
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: easeOutExpo }}
                      className="rounded-3xl border border-[#DCEBFA] bg-[#F7FAFD] p-8 text-center"
                    >
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCEBFA] text-[#1883D8]">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </div>

                      <h3 className="mt-4 text-xl font-extrabold text-[#0B2239]">
                        Message sent
                        {formData.firstName ? `, ${formData.firstName}` : ""}!
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        Thank you for reaching out to CarryB. Our team will get
                        back to{" "}
                        <span className="font-semibold text-[#0A2540]">
                          {formData.email}
                        </span>{" "}
                        shortly.
                      </p>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#0A2540] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1883D8] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/35"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-5"
                    >
                      {/* Row 1: First Name & Last Name */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-first-name"
                            className="mb-1.5 block text-sm font-semibold text-[#0B2239]"
                          >
                            First name
                          </label>
                          <input
                            id="contact-first-name"
                            name="firstName"
                            type="text"
                            autoComplete="given-name"
                            value={formData.firstName}
                            onChange={(e) =>
                              handleChange("firstName", e.target.value)
                            }
                            placeholder="First name"
                            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B2239] shadow-xs placeholder:text-slate-400 transition-colors focus:border-[#1883D8] focus:outline-none focus:ring-4 focus:ring-[#1883D8]/15"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-last-name"
                            className="mb-1.5 block text-sm font-semibold text-[#0B2239]"
                          >
                            Last name
                          </label>
                          <input
                            id="contact-last-name"
                            name="lastName"
                            type="text"
                            autoComplete="family-name"
                            value={formData.lastName}
                            onChange={(e) =>
                              handleChange("lastName", e.target.value)
                            }
                            placeholder="Last name"
                            className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B2239] shadow-xs placeholder:text-slate-400 transition-colors focus:border-[#1883D8] focus:outline-none focus:ring-4 focus:ring-[#1883D8]/15"
                          />
                        </div>
                      </div>

                      {/* Row 2: Email * */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-sm font-semibold text-[#0B2239]"
                        >
                          Email <span className="text-[#1883D8]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) =>
                            handleChange("email", e.target.value)
                          }
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          placeholder="you@company.com"
                          className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#0B2239] shadow-xs placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-4 focus:ring-[#1883D8]/15 ${
                            errors.email
                              ? "border-rose-400 focus:border-rose-500"
                              : "border-[#CBD5E1] focus:border-[#1883D8]"
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 text-xs font-medium text-rose-600"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Row 3: Message */}
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-sm font-semibold text-[#0B2239]"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={5}
                          value={formData.message}
                          onChange={(e) =>
                            handleChange("message", e.target.value)
                          }
                          placeholder="Leave us a message..."
                          className="w-full resize-y rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm leading-relaxed text-[#0B2239] shadow-xs placeholder:text-slate-400 transition-colors focus:border-[#1883D8] focus:outline-none focus:ring-4 focus:ring-[#1883D8]/15"
                        />
                      </div>

                      {/* Error Banner (No alert()) */}
                      {status === "error" && submitError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 sm:text-sm"
                        >
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{submitError}</span>
                        </div>
                      )}

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        disabled={status === "submitting"}
                        whileHover={
                          status === "submitting" ? undefined : { scale: 1.01 }
                        }
                        whileTap={
                          status === "submitting" ? undefined : { scale: 0.99 }
                        }
                        className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#0A2540] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0A2540]/15 transition-colors duration-300 hover:bg-[#1883D8] hover:shadow-[#1883D8]/25 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/35 disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                      >
                        <span>
                          {status === "submitting" ? "Sending..." : "Send"}
                        </span>
                        <Send
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
          {/* =================================================================
              RIGHT COLUMN: FULL-HEIGHT EMBEDDED GOOGLE MAP + OFFICE ADDRESSES
              ================================================================= */}

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
            className="flex flex-col gap-4 lg:col-span-6"
          >
            {/* Interactive Google Maps Container matching Reference's Tall Right Map Panel */}
            <div className="relative min-h-[380px] w-full flex-1 overflow-hidden rounded-3xl border border-[#DCEBFA] bg-[#F4F8FC] shadow-sm sm:min-h-[460px] lg:min-h-[540px]">
              <iframe
                title="CarryB Paper Bags Location on Google Maps"
                src={GOOGLE_MAPS_EMBED_SRC}
                className="h-full min-h-[380px] w-full border-0  sm:min-h-[460px] lg:min-h-[540px]"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            {/* Clean Registered Office & Factory Address Strip */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CONTACT_DETAILS.addresses.map(({ label, line, icon: Icon }) => (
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
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {line}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
