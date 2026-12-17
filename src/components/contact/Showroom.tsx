import Image from "next/image";

import {
  MapPin,
  Clock,
  ArrowUpRight,
  Phone,
} from "lucide-react";

import { business } from "../../data/business";

export default function Showroom() {
  const fullAddress = [
    business.address,
    business.city,
    business.state,
    business.pincode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <section
      id="showroom"
      className="scroll-mt-32 bg-white py-16 md:py-24"
    >

      <div className="mx-auto max-w-[1600px] px-5 md:px-12">

        {/* Section Heading */}

        <div className="mb-12 text-center">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
            Experience FurniSpace
          </p>

          <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
            Visit Our Showroom
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77716a] md:text-base">
            Experience the textures, craftsmanship
            and comfort of furniture in person.
            Discover pieces that feel right for your home.
          </p>

        </div>

        {/* Showroom Image & Information */}

        <div className="grid overflow-hidden bg-[#eae1d5] lg:grid-cols-2">

          {/* Showroom Image */}

          <div className="relative min-h-[320px] md:min-h-[500px]">

            <Image
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=85"
              alt="Furniture showroom interior inspiration"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />

          </div>

          {/* Showroom Details */}

          <div className="flex flex-col justify-center px-8 py-12 md:px-14 lg:px-16">

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Discover Furniture in Person
            </p>

            <h3 className="font-serif text-4xl leading-tight text-[#332820] md:text-5xl">
              A Space to
              <br />
              Explore & Imagine.
            </h3>

            <p className="mt-6 text-sm leading-7 text-[#74685d] md:text-base">
              Explore furniture styles, compare
              materials and discover inspiration
              for your living spaces.
            </p>

            {/* Address */}

            <div className="mt-8 flex items-start gap-4">

              <MapPin
                size={23}
                className="mt-1 shrink-0 text-[#79583e]"
              />

              <div>

                <h4 className="font-medium text-[#332820]">
                  Our Location
                </h4>

                <p className="mt-2 text-sm leading-6 text-[#74685d]">
                  {fullAddress ||
                    "Showroom location will be updated soon."}
                </p>

              </div>

            </div>

            {/* Opening Hours */}

            <div className="mt-6 flex items-start gap-4">

              <Clock
                size={23}
                className="mt-1 shrink-0 text-[#79583e]"
              />

              <div>

                <h4 className="font-medium text-[#332820]">
                  Opening Hours
                </h4>

                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-[#74685d]">
                  {business.openingHours ||
                    "Showroom timings will be updated soon."}
                </p>

              </div>

            </div>

            {/* Action Buttons */}

            <div className="mt-8 flex flex-wrap gap-3">

              {business.googleMapsUrl && (

                <a
                  href={business.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#79583e] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
                >

                  Get Directions

                  <ArrowUpRight size={18} />

                </a>

              )}

              {business.phone && (

                <a
                  href={`tel:${business.phone}`}
                  className="inline-flex items-center justify-center gap-3 border border-[#79583e] px-6 py-4 text-sm font-medium text-[#79583e] transition-colors hover:bg-white"
                >

                  <Phone size={17} />

                  Call Showroom

                </a>

              )}

            </div>

          </div>

        </div>

        {/* Google Maps Embed */}

        {business.googleMapsEmbedUrl && (

          <div className="mt-8 overflow-hidden border border-[#e5dfd7]">

            <iframe
              src={business.googleMapsEmbedUrl}
              title={`${business.name} showroom location`}
              width="100%"
              height="420"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block border-0"
            />

          </div>

        )}

      </div>

    </section>
  );
}