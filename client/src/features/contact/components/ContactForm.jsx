import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  submitContactInquiry,
} from "../services/ContactService";

const easeOutExpo = [0.22, 1, 0.36, 1];

const CONTACT_PHONES = [
  { display: "+91 73566 02952", href: "tel:+917356602952" },
  { display: "+91 73566 02954", href: "tel:+917356602954" },
];

const VALIDATION_RULES = {
  firstName: { min: 2, max: 50 },
  lastName: { min: 1, max: 50 },
  email: { max: 254 },
  message: { min: 10, max: 1000 },
};

const REQUIRED_FIELDS = ["firstName", "email", "message"];

const FIELD_LABELS = {
  firstName: "First name",
  lastName: "Last name",
  email: "Email",
  message: "Message",
};

const NAME_PATTERN = /^[\p{L}][\p{L}\s'.-]*$/u;
const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const TLD_PATTERN = /\.[a-zA-Z]{2,}$/;

const FIELD_IDS = {
  firstName: "contact-first-name",
  lastName: "contact-last-name",
  email: "contact-email",
  message: "contact-message",
};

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

const INITIAL_FORM_STATE = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
  companyWebsite: "", // Honeypot field for spam bots
};

const normalizeText = (value) => value.trim().replace(/\s+/g, " ");

const formatFieldList = (labels) => {
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")}, and ${labels[labels.length - 1]}`;
};

const getValidationToast = (validationErrors, formData) => {
  const errorKeys = Object.keys(validationErrors);
  const missingKeys = errorKeys.filter((key) => !formData[key].trim());
  const invalidKeys = errorKeys.filter((key) => Boolean(formData[key].trim()));

  // 1. Single field issue — show a friendly title and exact guidance
  if (errorKeys.length === 1) {
    const key = errorKeys[0];
    const label = FIELD_LABELS[key].toLowerCase();
    return {
      title: missingKeys.length
        ? `Just need your ${label}`
        : `Take another look at your ${label}`,
      description: validationErrors[key],
    };
  }
  // 2. All required fields were left blank (and optional Last name isn't invalid)
  const allRequiredEmpty = REQUIRED_FIELDS.every(
    (key) => !formData[key].trim(),
  );
  if (allRequiredEmpty && invalidKeys.length === 0) {
    return {
      title: "A few details are needed",
      description: `Please share your ${formatFieldList(
        REQUIRED_FIELDS.map((key) => FIELD_LABELS[key].toLowerCase()),
      )} so we can get back to you.`,
    };
  }

  // 3. Multiple required fields are empty
  if (invalidKeys.length === 0) {
    const missingLabels = missingKeys.map((key) =>
      FIELD_LABELS[key].toLowerCase(),
    );
    return {
      title: "Almost there",
      description: `Please add your ${formatFieldList(missingLabels)} to continue.`,
    };
  }

  // 4. Multiple fields have invalid formatting/length
  if (missingKeys.length === 0) {
    const invalidLabels = invalidKeys.map((key) =>
      FIELD_LABELS[key].toLowerCase(),
    );
    return {
      title: "A quick fix needed",
      description: `Please double-check your ${formatFieldList(invalidLabels)}, then try again.`,
    };
  }

  // 5. Mix of missing and invalid fields
  const missingLabels = missingKeys.map((key) =>
    FIELD_LABELS[key].toLowerCase(),
  );
  const invalidLabels = invalidKeys.map((key) =>
    FIELD_LABELS[key].toLowerCase(),
  );
  return {
    title: "A few details need your attention",
    description: `Please add your ${formatFieldList(
      missingLabels,
    )}, and double-check your ${formatFieldList(invalidLabels)}.`,
  };
};

const validateField = (field, rawValue) => {
  const value = rawValue.trim();

  switch (field) {
    case "firstName": {
      if (!value) return "Please enter your first name.";
      if (value.length < VALIDATION_RULES.firstName.min) {
        return `First name must be at least ${VALIDATION_RULES.firstName.min} characters.`;
      }
      if (value.length > VALIDATION_RULES.firstName.max) {
        return `First name must be under ${VALIDATION_RULES.firstName.max} characters.`;
      }
      if (!NAME_PATTERN.test(value)) {
        return "First name can only contain letters, spaces, hyphens, or periods.";
      }
      return "";
    }

    case "lastName": {
      if (!value) return ""; // Optional field
      if (value.length > VALIDATION_RULES.lastName.max) {
        return `Last name must be under ${VALIDATION_RULES.lastName.max} characters.`;
      }
      if (!NAME_PATTERN.test(value)) {
        return "Last name can only contain letters, spaces, hyphens, or periods.";
      }
      return "";
    }

    case "email": {
      if (!value) return "Please enter your email address.";
      if (value.length > VALIDATION_RULES.email.max) {
        return "Email address is too long.";
      }
      if (
        value.includes("..") ||
        !EMAIL_PATTERN.test(value) ||
        !TLD_PATTERN.test(value)
      ) {
        return "Please enter a valid email address.";
      }
      return "";
    }

    case "message": {
      if (!value) return "Please enter a message so we know how to help.";
      if (value.length < VALIDATION_RULES.message.min) {
        return `Message must be at least ${VALIDATION_RULES.message.min} characters.`;
      }
      if (value.length > VALIDATION_RULES.message.max) {
        return `Message cannot exceed ${VALIDATION_RULES.message.max} characters.`;
      }
      return "";
    }

    default:
      return "";
  }
};

const ContactForm = ({ onSubmitInquiry }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // "idle" | "submitting" | "success" | "error"
  const [submitError, setSubmitError] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyTimerRef = useRef(null);
  const activeToastIdRef = useRef(null);
  const dismissTimersRef = useRef([]);
  const submitControllerRef = useRef(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      submitControllerRef.current?.abort();
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      dismissTimersRef.current.forEach((timer) => clearTimeout(timer));
      dismissTimersRef.current = [];
    };
  }, []);

  const showLatestToast = (fn, message, options = {}) => {
    const prevId = activeToastIdRef.current;
    const newId = fn(message, options);
    activeToastIdRef.current = newId;

    if (prevId !== null && prevId !== newId) {
      const timer = setTimeout(() => {
        toast.dismiss(prevId);
        dismissTimersRef.current = dismissTimersRef.current.filter(
          (id) => id !== timer,
        );
      }, 300);
      dismissTimersRef.current.push(timer);
    }

    return newId;
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = CONTACT_EMAIL;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(tempInput);
        if (!copied) throw new Error("Copy command failed");
      }

      setCopiedEmail(true);
      showLatestToast(toast.success, "Email copied to clipboard", {
        description: CONTACT_EMAIL,
      });

      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      showLatestToast(toast.error, "Couldn't copy email", {
        description: `You can email us directly at ${CONTACT_EMAIL}.`,
      });
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (touched[field] || errors[field]) {
      const errorMessage = validateField(field, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (errorMessage) {
          next[field] = errorMessage;
        } else {
          delete next[field];
        }
        return next;
      });
    }

    if (status === "error") {
      setStatus("idle");
      setSubmitError("");
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errorMessage = validateField(field, formData[field]);
    setErrors((prev) => {
      const next = { ...prev };
      if (errorMessage) {
        next[field] = errorMessage;
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const validateForm = () => {
    const nextErrors = {};
    const fieldsToValidate = ["firstName", "lastName", "email", "message"];

    for (const field of fieldsToValidate) {
      const errorMessage = validateField(field, formData[field]);
      if (errorMessage) {
        nextErrors[field] = errorMessage;
      }
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "submitting") return;

    // Silently ignore spam bot submissions that fill the hidden honeypot
    if (formData.companyWebsite.trim()) {
      setStatus("success");
      return;
    }

    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      message: true,
    });

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      document.getElementById(FIELD_IDS[firstErrorKey])?.focus();

      const { title, description } = getValidationToast(
        validationErrors,
        formData,
      );
      showLatestToast(toast.error, title, { description });
      return;
    }

    setStatus("submitting");
    setSubmitError("");

    const toastId = showLatestToast(toast.loading, "Sending your message...");

    const payload = {
      firstName: normalizeText(formData.firstName),
      lastName: normalizeText(formData.lastName),
      email: formData.email.trim().toLowerCase(),
      message: formData.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    submitControllerRef.current?.abort();
    const controller = new AbortController();
    submitControllerRef.current = controller;

    try {
      const submitFn =
        typeof onSubmitInquiry === "function"
          ? onSubmitInquiry
          : submitContactInquiry;

      await submitFn(payload, { signal: controller.signal });

      if (!isMountedRef.current) return;

      setStatus("success");
      toast.success("Message sent successfully!", {
        id: toastId,
        description: `We'll reply to ${payload.email} shortly.`,
      });
    } catch (err) {
      if (err?.name === "AbortError" && !isMountedRef.current) {
        toast.dismiss(toastId);
        return;
      }
      if (!isMountedRef.current) return;

      const message =
        err?.message ||
        `We couldn't send your message right now. Please email us directly at ${CONTACT_EMAIL}.`;
      setStatus("error");
      setSubmitError(message);
      toast.error("Failed to send message", {
        id: toastId,
        description: message,
      });
    } finally {
      if (submitControllerRef.current === controller) {
        submitControllerRef.current = null;
      }
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setTouched({});
    setErrors({});
    setStatus("idle");
    setSubmitError("");
  };

  const isSubmitting = status === "submitting";
  const messageLength = formData.message.length;

  const getInputClassName = (hasError) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#0B2239] shadow-xs placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-70 ${
      hasError
        ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/15"
        : "border-[#CBD5E1] focus:border-[#1883D8] focus:ring-[#1883D8]/15"
    }`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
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

        {/* Subtitle */}
        <p className="mt-3.5 text-sm leading-relaxed text-[#475569] sm:text-base">
          Your reliable Paper Bag Manufacturer for Eco-friendly, Custom, and
          Wholesale paper bags with Sustainable packaging solutions.
        </p>

        {/* Quick Contact Action Links */}
        <div className="mt-6 space-y-2.5 border-b border-[#DCEBFA] pb-6">
          {/* Email Action */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#1883D8] transition-colors hover:text-[#0A2540]"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Shoot us an email — {CONTACT_EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copiedEmail ? "Email copied" : "Copy email address"}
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
                href={CONTACT_PHONES[0].href}
                className="transition-colors hover:text-[#0A2540] hover:underline"
              >
                {CONTACT_PHONES[0].display}
              </a>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                /
              </span>
              <a
                href={CONTACT_PHONES[1].href}
                className="transition-colors hover:text-[#0A2540] hover:underline"
              >
                {CONTACT_PHONES[1].display}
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

        {/* 4-Field Contact Form */}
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
                  {formData.firstName.trim()
                    ? `, ${normalizeText(formData.firstName)}`
                    : ""}
                  !
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Thank you for reaching out to CarryB. Our team will get back
                  to{" "}
                  <span className="font-semibold text-[#0A2540]">
                    {formData.email.trim()}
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
                {/* Hidden Honeypot Input for Bot Prevention */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-company-website">
                    Company website
                  </label>
                  <input
                    id="contact-company-website"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.companyWebsite}
                    onChange={(e) =>
                      handleChange("companyWebsite", e.target.value)
                    }
                  />
                </div>

                {/* Row 1: First Name * & Last Name */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={FIELD_IDS.firstName}
                      className="mb-1.5 block text-sm font-semibold text-[#0B2239]"
                    >
                      First name <span className="text-[#1883D8]">*</span>
                    </label>
                    <input
                      id={FIELD_IDS.firstName}
                      name="firstName"
                      type="text"
                      required
                      disabled={isSubmitting}
                      maxLength={VALIDATION_RULES.firstName.max}
                      autoComplete="given-name"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleChange("firstName", e.target.value)
                      }
                      onBlur={() => handleBlur("firstName")}
                      aria-invalid={Boolean(errors.firstName)}
                      aria-describedby={
                        errors.firstName
                          ? "contact-first-name-error"
                          : undefined
                      }
                      placeholder="First name"
                      className={getInputClassName(Boolean(errors.firstName))}
                    />
                    {errors.firstName && (
                      <p
                        id="contact-first-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600"
                      >
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={FIELD_IDS.lastName}
                      className="mb-1.5 block text-sm font-semibold text-[#0B2239]"
                    >
                      Last name
                    </label>
                    <input
                      id={FIELD_IDS.lastName}
                      name="lastName"
                      type="text"
                      disabled={isSubmitting}
                      maxLength={VALIDATION_RULES.lastName.max}
                      autoComplete="family-name"
                      value={formData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      onBlur={() => handleBlur("lastName")}
                      aria-invalid={Boolean(errors.lastName)}
                      aria-describedby={
                        errors.lastName ? "contact-last-name-error" : undefined
                      }
                      placeholder="Last name"
                      className={getInputClassName(Boolean(errors.lastName))}
                    />
                    {errors.lastName && (
                      <p
                        id="contact-last-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600"
                      >
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email * */}
                <div>
                  <label
                    htmlFor={FIELD_IDS.email}
                    className="mb-1.5 block text-sm font-semibold text-[#0B2239]"
                  >
                    Email <span className="text-[#1883D8]">*</span>
                  </label>
                  <input
                    id={FIELD_IDS.email}
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    maxLength={VALIDATION_RULES.email.max}
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    placeholder="you@company.com"
                    className={getInputClassName(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-600"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Row 3: Message * */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor={FIELD_IDS.message}
                      className="block text-sm font-semibold text-[#0B2239]"
                    >
                      Message <span className="text-[#1883D8]">*</span>
                    </label>
                    <span
                      className={`text-xs font-medium ${
                        messageLength >= VALIDATION_RULES.message.max
                          ? "text-rose-600"
                          : "text-slate-400"
                      }`}
                    >
                      {messageLength}/{VALIDATION_RULES.message.max}
                    </span>
                  </div>
                  <textarea
                    id={FIELD_IDS.message}
                    name="message"
                    rows={5}
                    required
                    disabled={isSubmitting}
                    maxLength={VALIDATION_RULES.message.max}
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    onBlur={() => handleBlur("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    placeholder="Tell us about your paper bag requirements, quantities, or custom sizing..."
                    className={`${getInputClassName(
                      Boolean(errors.message),
                    )} resize-y leading-relaxed`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-600"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Error Banner */}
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
                  disabled={isSubmitting}
                  whileHover={isSubmitting ? undefined : { scale: 1.01 }}
                  whileTap={isSubmitting ? undefined : { scale: 0.99 }}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#0A2540] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0A2540]/15 transition-colors duration-300 hover:bg-[#1883D8] hover:shadow-[#1883D8]/25 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/35 disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                >
                  <span>{isSubmitting ? "Sending..." : "Send"}</span>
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
  );
};

export default ContactForm;
