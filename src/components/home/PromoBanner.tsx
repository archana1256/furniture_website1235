import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1600px] px-5 md:px-12">

        <div className="grid overflow-hidden bg-[#ede5d9] lg:grid-cols-2">

          {/* Left Side - Image */}
          <div className="relative min-h-[300px] md:min-h-[460px]">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85"
              alt="Contemporary furniture collection"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Right Side - Content */}
          <div className="flex flex-col items-start justify-center px-8 py-12 md:px-16 lg:px-20">

            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Inspired by Everyday Living
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#332820] md:text-5xl">
              Make Room for Better Living.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#74685d] md:text-base">
              A beautiful home begins with furniture that
              feels right. Explore timeless designs, warm
              textures and carefully selected pieces that
              complement your everyday life.
            </p>

            <Link
              href="/products"
              className="group mt-8 inline-flex items-center gap-4 bg-[#79583e] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
            >
              Discover Collection

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}