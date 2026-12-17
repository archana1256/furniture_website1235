import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { categories } from "../../data/categories";

export default function ShopByCategory() {
  return (
    <section className="bg-[#f8f6f2] py-14 md:py-20">
      <div className="mx-auto max-w-[1600px] px-5 md:px-12">

        {/* Section Heading */}
        <div className="mb-10 text-center md:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
            Find Your Perfect Furniture
          </p>

          <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
            Shop by Category
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#77716a] md:text-base">
            Discover thoughtfully curated furniture
            collections for every room and every lifestyle.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-4 xl:grid-cols-8">

          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className="group block text-center"
            >
              {/* Category Image */}
              <div className="relative aspect-square overflow-hidden rounded-full bg-[#eae5de]">

                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 12vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />

              </div>

              {/* Category Name */}
              <h3 className="mt-5 font-sans text-sm font-medium text-[#262521] transition-colors group-hover:text-[#79583e] md:text-base">
                {category.name}
              </h3>
            </Link>
          ))}

        </div>

        {/* View All Button */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/products"
            className="group inline-flex items-center gap-3 border-b border-[#79583e] pb-2 text-sm font-semibold text-[#79583e]"
          >
            Explore All Furniture

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}