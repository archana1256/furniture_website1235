import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-[#f8f6f2] py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 md:px-12">

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">

          {/* About Content */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              The FurniSpace Story
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#262521] md:text-5xl">
              Furniture That Makes a House Feel Like Home.
            </h2>

            <p className="mt-6 text-sm leading-7 text-[#746e67] md:text-base">
              At FurniSpace, we believe furniture is more
              than just an object. It is a part of your
              everyday life, your memories and the spaces
              you share with the people you love.
            </p>

            <p className="mt-4 text-sm leading-7 text-[#746e67] md:text-base">
              Our collection brings together contemporary
              aesthetics, practical designs and timeless
              styles to help you create spaces that reflect
              your personality.
            </p>

            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-4 border border-[#79583e] px-7 py-4 text-sm font-semibold text-[#79583e] transition-colors hover:bg-[#79583e] hover:text-white"
            >
              Learn More About Us

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* About Image */}
          <div className="relative aspect-[5/4] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85"
              alt="Beautifully designed home interior"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}