"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    id: 1,
    question:
      "How can I enquire about a furniture product?",
    answer:
      "Explore our furniture collections and click on the View Details button of any product. Select Enquire About This Product to open the contact form with the product information already filled in. You can also contact us directly through email or WhatsApp.",
  },
  {
    id: 2,
    question:
      "Can I request customised furniture?",
    answer:
      "You can submit a custom furniture enquiry with your preferred dimensions, materials, colours and design requirements. Our team can discuss the available customisation options and feasibility with you.",
  },
  {
    id: 3,
    question:
      "How can I get a quotation for furniture?",
    answer:
      "Select Request a Quotation in the enquiry form and provide the product names, quantities and any specific requirements. Pricing and availability can then be discussed directly with our team.",
  },
  {
    id: 4,
    question:
      "Can I enquire about bulk or commercial furniture?",
    answer:
      "You can submit enquiries for offices, hotels, restaurants, educational institutions and other commercial spaces. Please include your project requirements, approximate quantities and preferred timeline.",
  },
  {
    id: 5,
    question:
      "Can I visit your furniture showroom?",
    answer:
      "Please refer to the showroom address and opening hours listed on this page. We recommend contacting our team before visiting to confirm the availability of specific products.",
  },
  {
    id: 6,
    question:
      "How can I check product availability?",
    answer:
      "Contact our team with the product name or submit a product enquiry through the website. Product availability, finishes and specifications can be confirmed directly with the business.",
  },
  {
    id: 7,
    question:
      "Do you provide furniture delivery and installation?",
    answer:
      "Delivery and installation options may depend on the product and your location. Please share your city and furniture requirements with our team to discuss the available arrangements.",
  },
  {
    id: 8,
    question:
      "Can I purchase furniture directly from this website?",
    answer:
      "Our website is designed as a furniture catalogue. You can explore our collections and enquire about products directly. Pricing, payment and order arrangements are discussed with the business.",
  },
];

export default function ContactFAQ() {
  const [openFAQ, setOpenFAQ] =
    useState<number | null>(1);

  function toggleFAQ(id: number) {
    setOpenFAQ((previous) =>
      previous === id ? null : id
    );
  }

  return (
    <section className="bg-[#f8f6f2] py-16 md:py-24">

      <div className="mx-auto max-w-4xl px-5 md:px-8">

        {/* Section Heading */}

        <div className="mb-12 text-center">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
            Helpful Information
          </p>

          <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#77716a] md:text-base">
            Find answers to common questions about
            our furniture collections, product enquiries
            and showroom visits.
          </p>

        </div>

        {/* FAQ Accordion */}

        <div className="border-t border-[#ddd6cd]">

          {faqs.map((faq) => {

            const isOpen = openFAQ === faq.id;

            return (

              <div
                key={faq.id}
                className="border-b border-[#ddd6cd]"
              >

                <button
                  id={`faq-button-${faq.id}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  onClick={() => toggleFAQ(faq.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-left"
                >

                  <h3
                    className={`font-medium leading-6 md:text-lg ${
                      isOpen
                        ? "text-[#79583e]"
                        : "text-[#262521]"
                    }`}
                  >
                    {faq.question}
                  </h3>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#ddd6cd] text-[#79583e]">

                    {isOpen ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}

                  </span>

                </button>

                <div
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-button-${faq.id}`}
                  inert={!isOpen}
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >

                  <div className="overflow-hidden">

                    <p className="pb-6 pr-5 text-sm leading-7 text-[#77716a] md:pr-14 md:text-base">
                      {faq.answer}
                    </p>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}