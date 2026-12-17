import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import {
  ChevronRight,
  ArrowRight,
  Armchair,
  Layers,
  House,
  Headphones,
} from "lucide-react";

import ProductCatalogue from "../../../components/product/ProductCatalogue";

import ContactBanner from "../../../components/home/ContactBanner";

export const metadata: Metadata = {
  title: "Explore Our Collection | FurniSpace",

  description:
    "Explore FurniSpace furniture collections including sofas, beds, dining tables, chairs, storage furniture, office furniture and home decor.",
};

const features = [
  {
    icon: Armchair,
    title: "Thoughtful Designs",
    description:
      "Discover furniture designed around everyday living.",
  },
  {
    icon: Layers,
    title: "Beautiful Materials",
    description:
      "Explore a variety of textures, materials and finishes.",
  },
  {
    icon: House,
    title: "For Every Space",
    description:
      "Furniture for homes, offices and commercial spaces.",
  },
  {
    icon: Headphones,
    title: "Personal Assistance",
    description:
      "Get help choosing furniture for your requirements.",
  },
];

export default function ProductsPage() {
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
            Explore Collection
          </span>

        </div>

      </div>

      {/* ================= HERO BANNER ================= */}

      <section className="relative h-[400px] overflow-hidden bg-[#332820] md:h-[550px]">

        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=85"
          alt="Beautiful contemporary furniture collection"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center text-white">

          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-white/90">
            The FurniSpace Collection
          </p>

          <h1 className="font-serif text-4xl leading-tight md:text-6xl lg:text-7xl">
            Furniture for Every
            <br />
            Beautiful Space.
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/85 md:text-base">
            From everyday essentials to statement
            pieces, discover furniture that brings
            comfort, character and style to your space.
          </p>

          <a
            href="#collection"
            className="group mt-8 inline-flex items-center gap-4 bg-white px-8 py-4 text-sm font-semibold text-[#332820] transition-colors hover:bg-[#79583e] hover:text-white"
          >

            Explore All Furniture

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />

          </a>

        </div>

      </section>

      {/* ================= COMPLETE PRODUCT CATALOGUE ================= */}

      <ProductCatalogue />

      {/* ================= INSPIRATION SECTION ================= */}

      <section className="bg-[#f8f6f2] py-16 md:py-24">

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          <div className="grid overflow-hidden bg-[#eae1d5] lg:grid-cols-2">

            {/* Inspiration Image */}

            <div className="relative min-h-[350px] md:min-h-[500px]">

              <Image
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&q=85"
                alt="Thoughtfully furnished contemporary interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

            </div>

            {/* Content */}

            <div className="flex flex-col items-start justify-center px-8 py-12 md:px-16">

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
                Designed Around Your Lifestyle
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#332820] md:text-5xl">

                Every Space
                <br />
                Has a Story.

              </h2>

              <p className="mt-6 text-sm leading-8 text-[#74685d] md:text-base">
                Your furniture should reflect the way
                you live. Whether you are creating a
                welcoming living room, a peaceful
                bedroom or a productive workspace,
                discover pieces that complement your
                individual style.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-4 bg-[#79583e] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#5e412c]"
              >

                Discuss Your Requirements

                <ArrowRight size={18} />

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ================= WHY EXPLORE FURNISPACE ================= */}

      <section className="bg-white py-16 md:py-24">

        <div className="mx-auto max-w-[1400px] px-5 md:px-12">

          <div className="mb-12 text-center">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Furniture Made for Living
            </p>

            <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
              Discover the FurniSpace Difference
            </h2>

          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature) => {

              const Icon = feature.icon;

              return (

                <article
                  key={feature.title}
                  className="px-5 py-6 text-center"
                >

                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f3ede5] text-[#79583e]">

                    <Icon
                      size={28}
                      strokeWidth={1.5}
                    />

                  </div>

                  <h3 className="font-serif text-xl text-[#262521]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#77716a]">
                    {feature.description}
                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================= CONTACT BANNER ================= */}

      <ContactBanner />

    </>
  );
}