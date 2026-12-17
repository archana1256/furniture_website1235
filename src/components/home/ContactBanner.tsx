import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { business } from "../../data/business";

export default function ContactBanner() {
  return (
    <section className="bg-[#eae1d5] px-5 py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">

        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
          We Are Here to Help
        </p>

        <h2 className="font-serif text-4xl leading-tight text-[#332820] md:text-5xl">
          Let&apos;s Create Your Perfect Space.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#74685d] md:text-base">
          Looking for the right furniture for your home
          or workspace? Connect with our team to discuss
          your requirements and explore our collections.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-4 bg-[#79583e] px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
          >
            Get in Touch
            <ArrowRight size={18} />
          </Link>

          {business.phone && (
            <a
              href={`tel:${business.phone}`}
              className="inline-flex items-center justify-center gap-3 border border-[#79583e] px-8 py-4 text-sm font-medium text-[#79583e] transition-colors hover:bg-white"
            >
              <Phone size={18} />
              Call Us
            </a>
          )}

        </div>
      </div>
    </section>
  );
}