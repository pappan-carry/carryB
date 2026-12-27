import React from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

const LAST_UPDATED = "December 27, 2026";

const SECTIONS = [
  {
    id: "overview",
    title: "1. Who We Are",
    body: [
      "CarryB (a brand of Adhav Packs Pvt. Ltd.) manufactures eco-friendly kraft paper carry bags and custom packaging solutions for retail and business clients. This Privacy Policy explains how we collect, use, and protect information when you visit our website or contact us for inquiries.",
    ],
  },
  {
    id: "information-collected",
    title: "2. Information We Collect",
    body: [
      "We do not require user accounts, logins, or online payment details to browse this website. The only personal information we directly collect is what you choose to share through our contact inquiry form or email:",
    ],
    bullets: [
      "First name and optional last name",
      "Email address",
      "Message details (such as order inquiries, custom bag requirements, or business questions)",
      "Basic technical data automatically processed by web hosting providers (such as browser type, device type, and general server logs) to keep the site reliable and secure",
    ],
  },
  {
    id: "how-we-use",
    title: "3. How We Use Your Information",
    body: ["We use the information you submit solely to:"],
    bullets: [
      "Respond to your inquiries, custom packaging requests, and bulk quotes",
      "Communicate with you regarding CarryB products, samples, or specifications",
      "Maintain, protect, and improve the reliability of our website",
      "Comply with applicable legal or regulatory obligations",
    ],
  },
  {
    id: "sharing",
    title: "4. Information Sharing & Third-Party Services",
    body: [
      "We do not sell, rent, or trade your personal information to third parties. Information submitted through our contact form is processed using our inquiry delivery service so our team can receive and reply to your message.",
      "Our website may also include embedded third-party content (such as an interactive location map on the Contact page) or links to external social media platforms including Instagram, Facebook, and LinkedIn. Those third-party services operate under their own privacy policies, and we encourage you to review them when visiting external links.",
    ],
  },
  {
    id: "cookies",
    title: "5. Cookies & Local Storage",
    body: [
      "This website does not use advertising trackers or cross-site marketing cookies. Essential browser storage or temporary session data may be used solely to support smooth interface performance and navigation.",
    ],
  },
  {
    id: "retention",
    title: "6. Data Retention & Security",
    body: [
      "We retain inquiry messages only for as long as reasonably necessary to respond to your request, maintain business correspondence, or fulfill legal requirements. While we take reasonable steps to protect your information, no method of internet transmission is 100% secure.",
    ],
  },
  {
    id: "your-rights",
    title: "7. Your Rights & Choices",
    body: [
      "You may contact us at any time to request access to, correction of, or deletion of the personal details you have shared with us via our website. We will make reasonable efforts to respond promptly.",
    ],
  },
  {
    id: "changes",
    title: "8. Updates to This Policy",
    body: [
      'We may update this Privacy Policy periodically to reflect changes in our website, services, or applicable laws. Any updates will be posted on this page with a revised "Last updated" date.',
    ],
  },
];

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-white text-[#111827]">
      {/* Page Header */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1100px] px-5 py-9 sm:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
            Privacy Policy
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            How CarryB handles your personal information.
          </p>

          <p className="mt-3 text-xs text-gray-500">
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1100px] px-5 py-8 sm:px-8 sm:py-12">
        <div className="max-w-[850px]">
          <p className="mb-8 text-sm leading-7 text-gray-700">
            This Privacy Policy applies to CarryB (a brand of Adhav Packs Pvt.
            Ltd.) and explains how information is collected, used, and protected
            when you access our website or communicate with us.
          </p>

          <div className="space-y-8">
            {SECTIONS.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24"
              >
                <h2 className="mb-3 text-base font-bold text-[#0A2540] sm:text-lg">
                  {section.title}
                </h2>

                <div className="space-y-3 text-sm leading-7 text-gray-700">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets && (
                  <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-gray-700 marker:text-gray-500">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          {/* Contact */}
          <section className="mt-10 border-t border-gray-200 pt-7">
            <h2 className="text-base font-bold text-[#0A2540] sm:text-lg">
              9. Contact Us
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-700">
              If you have questions about this Privacy Policy or want to update
              or delete your inquiry details, please contact us:
            </p>

            <div className="mt-4 space-y-3 text-sm text-gray-700">
              <a
                href="mailto:info@carryb.in"
                className="flex w-fit items-center gap-2 text-[#1677B8] hover:underline"
              >
                <Mail size={15} />
                info@carryb.in
              </a>

              <p>+91 73566 02952 / +91 73566 02954</p>
              <p>Kerala, India</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <Link
                to="/contact"
                className="font-medium text-[#1677B8] hover:underline"
              >
                Contact CarryB
              </Link>

              <Link
                to="/terms-of-service"
                className="font-medium text-[#1677B8] hover:underline"
              >
                Terms of Service
              </Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
