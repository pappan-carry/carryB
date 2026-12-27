import React from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

const LAST_UPDATED = "December 27, 2026";

const SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    body: [
      "By accessing or using the CarryB website (operated by Adhav Packs Pvt. Ltd.), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please discontinue using the website.",
    ],
  },
  {
    id: "purpose",
    title: "2. Purpose of This Website",
    body: [
      "This website showcases CarryB's eco-friendly kraft paper carry bags, manufacturing capabilities, and custom packaging solutions, and provides a way to request quotes or get in touch with our team.",
      "Displaying products on this website does not constitute a binding offer to sell. All custom manufacturing orders, pricing, minimum order quantities, print specifications, and delivery timelines are confirmed separately through direct written agreement or formal quotation.",
    ],
  },
  {
    id: "custom-orders",
    title: "3. Product Information & Custom Orders",
    body: [
      "Product images and showcase previews are provided for illustrative purposes. Because paper shades, lighting, screen calibration, and custom printing can vary, actual finished bags may differ slightly from digital images.",
    ],
    bullets: [
      "Custom sizes, GSM weights, handles, and branding are manufactured to order based on approved specifications.",
      "Customers submitting artwork or logos for printing confirm they own or have permission to use those assets.",
      "Lead times and bulk supply schedules depend on order volume, material availability, and production confirmation.",
    ],
  },
  {
    id: "intellectual-property",
    title: "4. Intellectual Property",
    body: [
      "All CarryB branding, logos, product photography, manufacturing facility images, graphics, text, and website design elements are the property of CarryB / Adhav Packs Pvt. Ltd. or used with permission. You may not copy, download, redistribute, modify, or use these materials for commercial purposes without prior written consent.",
    ],
  },
  {
    id: "acceptable-use",
    title: "5. Acceptable Use",
    body: ["When using this website, you agree not to:"],
    bullets: [
      "Submit false, misleading, spam, or unlawful inquiries through our contact form",
      "Attempt to disrupt, scrape, reverse-engineer, or gain unauthorized access to the website or its connected services",
      "Use any content from this website in a way that infringes CarryB's or any third party's rights",
    ],
  },
  {
    id: "third-party-links",
    title: "6. Third-Party Links & Embeds",
    body: [
      "This website may contain links to third-party platforms (such as Instagram, Facebook, and LinkedIn) or embedded map services. We are not responsible for the content, availability, or policies of external websites.",
    ],
  },
  {
    id: "liability",
    title: "7. Disclaimer & Limitation of Liability",
    body: [
      'This website and its content are provided on an "as is" and "as available" basis without warranties of any kind. To the fullest extent permitted by applicable law, CarryB and Adhav Packs Pvt. Ltd. shall not be liable for any indirect, incidental, or consequential damages arising from your use of, or inability to use, this website.',
    ],
  },
  {
    id: "governing-law",
    title: "8. Governing Law",
    body: [
      "These Terms of Service are governed by the laws of India. Any disputes arising in connection with the use of the website shall be subject to the jurisdiction of the appropriate courts in India.",
    ],
  },
  {
    id: "changes",
    title: "9. Changes to These Terms",
    body: [
      'We may revise these Terms of Service from time to time. Updated terms take effect immediately when posted on this page with an updated "Last updated" date. Continued use of the website constitutes acceptance of the revised terms.',
    ],
  },
];

const TermsOfService = () => {
  return (
    <main className="min-h-screen bg-white text-[#111827]">
      {/* Page Header */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1100px] px-5 py-9 sm:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
            Terms of Service
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Terms governing your use of the CarryB website and services.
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
            Please read these Terms of Service carefully before using the CarryB
            website, operated by Adhav Packs Pvt. Ltd. These terms apply to all
            visitors and users accessing our website.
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
              10. Contact Us
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-700">
              For questions regarding these Terms of Service or custom
              manufacturing inquiries, please contact CarryB:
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
                to="/privacy-policy"
                className="font-medium text-[#1677B8] hover:underline"
              >
                Privacy Policy
              </Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
};

export default TermsOfService;
