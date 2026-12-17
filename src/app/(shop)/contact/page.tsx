import type { Metadata } from "next";
import { Suspense } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ChevronRight,
  ArrowRight,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Armchair,
  Ruler,
  Building2,
} from "lucide-react";

// Contact Components
import ContactInfo from "../../../components/contact/ContactInfo";
import ContactForm from "../../../components/contact/ContactForm";
import ContactFAQ from "../../../components/contact/ContactFAQ";
import Showroom from "../../../components/contact/Showroom";

// Business Information
import { business } from "../../../data/business";

export const metadata: Metadata = {
  title: "Contact Us | FurniSpace",

  description:
    "Contact FurniSpace for furniture enquiries, quotations, custom furniture and commercial furniture requirements.",
};

const services = [
  {
    icon: Armchair,
    title: "Product Enquiries",
    description:
      "Get information about furniture pricing, dimensions, materials and availability.",
  },
  {
    icon: Ruler,
    title: "Custom Furniture",
    description:
      "Discuss your preferred furniture dimensions, materials, finishes and design requirements.",
  },
  {
    icon: Building2,
    title: "Bulk & Commercial Orders",
    description:
      "Share your furniture requirements for offices, hotels, restaurants and commercial spaces.",
  },
];

export default function ContactPage() {
  const whatsappNumber = (
    business.whatsapp || ""
  ).replace(/\D/g, "");

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      description: business.phone || "Contact our team",
      href: business.phone
        ? `tel:${business.phone.replace(/\s/g, "")}`
        : "#contact-form",
      external: false,
    },
    {
      icon: Mail,
      title: "Email Us",
      description: business.email || "Send an enquiry",
      href: business.email
        ? `mailto:${business.email}`
        : "#contact-form",
      external: false,
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Chat directly with our team",
      href: whatsappNumber
        ? `https://wa.me/${whatsappNumber}`
        : "#contact-form",
      external: Boolean(whatsappNumber),
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description: "Explore our showroom",
      href: "#showroom",
      external: false,
    },
  ];

  return (
    <>

      {/* ================= BREADCRUMB ================= */}

      <div className="border-b border-[#e5dfd7] bg-white">

        <div className="mx-auto flex max-w-[1600px] items-center gap-2 px-5 py-4 text-sm text-[#77716a] md:px-12">

          <Link
            href="/"
            className="hover:text-[#79583e]"
          >
            Home
          </Link>

          <ChevronRight size={14} />

          <span className="text-[#262521]">
            Contact Us
          </span>

        </div>

      </div>

      {/* ================= HERO SECTION ================= */}

      <section className="relative h-[380px] overflow-hidden bg-[#332820] md:h-[470px]">

        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=85"
          alt="Elegant furniture interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">

          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em]">
            We Would Love to Hear From You
          </p>

          <h1 className="font-serif text-4xl leading-tight md:text-6xl lg:text-7xl">
            Let&apos;s Create
            <br />
            Something Beautiful.
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/85 md:text-base">
            Have a question, looking for the perfect
            furniture or planning a new space?
            Our team is here to help.
          </p>

          <a
            href="#contact-form"
            className="mt-8 inline-flex items-center gap-4 bg-white px-7 py-4 text-sm font-semibold text-[#332820] transition-colors hover:bg-[#79583e] hover:text-white"
          >
            Get in Touch
            <ArrowRight size={18} />
          </a>

        </div>

      </section>

      {/* ================= QUICK CONTACT METHODS ================= */}

      <section className="bg-[#f8f6f2] py-12 md:py-16">

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {contactMethods.map((method) => {
              const Icon = method.icon;

              return (
                <a
                  key={method.title}
                  href={method.href}
                  target={
                    method.external
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    method.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex flex-col items-center border border-[#e5dfd7] bg-white px-5 py-9 text-center transition-all hover:-translate-y-1 hover:border-[#79583e] hover:shadow-md"
                >

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f3ede5] text-[#79583e] transition-colors group-hover:bg-[#79583e] group-hover:text-white">

                    <Icon size={27} strokeWidth={1.5} />

                  </div>

                  <h2 className="font-serif text-2xl text-[#262521]">
                    {method.title}
                  </h2>

                  <p className="mt-3 break-all text-sm leading-6 text-[#77716a]">
                    {method.description}
                  </p>

                </a>
              );
            })}

          </div>

        </div>

      </section>

      {/* ================= CONTACT INFORMATION & FORM ================= */}

      <section
        id="contact-form"
        className="scroll-mt-32 bg-[#f8f6f2] pb-16 md:pb-24"
      >

        <div className="mx-auto max-w-[1400px] px-5 md:px-12">

          <div className="grid overflow-hidden border border-[#e5dfd7] shadow-sm lg:grid-cols-[0.85fr_1.5fr]">

            {/* Contact Information */}
            <ContactInfo />

            {/* Enquiry Form */}
            <Suspense
              fallback={
                <div className="flex min-h-[500px] items-center justify-center bg-white p-10">
                  <p className="animate-pulse text-[#79583e]">
                    Loading enquiry form...
                  </p>
                </div>
              }
            >
              <ContactForm />
            </Suspense>

          </div>

        </div>

      </section>

      {/* ================= ENQUIRY SERVICES ================= */}

      <section className="bg-white py-16 md:py-24">

        <div className="mx-auto max-w-[1400px] px-5 md:px-12">

          <div className="mb-12 text-center">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Furniture Solutions for Every Need
            </p>

            <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
              How Can We Help You?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77716a] md:text-base">
              From individual furniture enquiries to
              complete residential and commercial
              projects, share your requirements with us.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="border border-[#e5dfd7] px-7 py-10 text-center transition-colors hover:border-[#79583e]"
                >

                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#f3ede5] text-[#79583e]">
                    <Icon size={34} strokeWidth={1.4} />
                  </div>

                  <h3 className="font-serif text-2xl text-[#262521]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#77716a]">
                    {service.description}
                  </p>

                  <a
                    href="#contact-form"
                    className="mt-6 inline-flex items-center gap-3 border-b border-[#79583e] pb-1 text-sm font-medium text-[#79583e]"
                  >
                    Get in Touch
                    <ArrowRight size={16} />
                  </a>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ================= SHOWROOM ================= */}

      <Showroom />

      {/* ================= FAQ ================= */}

      <ContactFAQ />

      {/* ================= FINAL CTA ================= */}

      <section className="bg-[#332820] py-14 text-white md:py-20">

        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 px-6 md:px-12 lg:flex-row lg:items-center">

          <div>

            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#d6bda5]">
              Your Space. Your Story.
            </p>

            <h2 className="font-serif text-3xl md:text-5xl">
              Still Have a Question?
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/75 md:text-base">
              We would love to hear from you.
              Contact our team for your furniture requirements.
            </p>

          </div>

          <a
            href="#contact-form"
            className="inline-flex shrink-0 items-center gap-4 bg-white px-8 py-4 text-sm font-semibold text-[#332820] transition-colors hover:bg-[#eae1d5]"
          >
            Contact Our Team
            <ArrowRight size={18} />
          </a>

        </div>

      </section>

    </>
  );
}