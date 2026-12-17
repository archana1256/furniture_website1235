"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ChevronRight,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  livingRoomCategories,
  livingRoomProducts,
  type LivingRoomProduct,
} from "../../data/livingRoom";

import ContactBanner from "../../components/home/ContactBanner";

export default function LivingRoom() {
  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const [sortBy, setSortBy] = useState("featured");

  const [selectedProduct, setSelectedProduct] =
    useState<LivingRoomProduct | null>(null);

  // Filter products
  const filteredProducts = livingRoomProducts.filter(
    (product) =>
      selectedCategory === "all" ||
      product.category === selectedCategory
  );

  // Sort products
  const sortedProducts = [...filteredProducts].sort(
    (a, b) => {
      if (sortBy === "name-asc") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "name-desc") {
        return b.name.localeCompare(a.name);
      }

      return Number(b.featured) - Number(a.featured);
    }
  );

  function selectCategory(category: string) {
    setSelectedCategory(category);

    document
      .getElementById("living-room-products")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-[#e5dfd7] bg-white">
        <div className="mx-auto flex max-w-[1600px] items-center gap-2 px-5 py-4 text-sm text-[#77716a] md:px-12">
          <Link href="/" className="hover:text-[#79583e]">
            Home
          </Link>

          <ChevronRight size={14} />

          <span className="text-[#262521]">
            Living Room
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[420px] overflow-hidden md:h-[540px]">
        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=90"
          alt="Contemporary living room interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] items-center px-6 md:px-20">
          <div className="max-w-2xl text-white">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em]">
              Spaces Made for Living
            </p>

            <h1 className="font-serif text-5xl leading-tight md:text-7xl">
              The Heart of Your Home.
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/85 md:text-base">
              Discover living room furniture that brings
              comfort, character and timeless elegance
              into your everyday life.
            </p>

            <button
              type="button"
              onClick={() => selectCategory("all")}
              className="mt-8 inline-flex items-center gap-4 bg-white px-7 py-4 text-sm font-medium text-[#332820] transition-colors hover:bg-[#79583e] hover:text-white"
            >
              Explore Living Room
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Shop by Furniture Type */}
      <section className="bg-[#f8f6f2] py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-12">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Find Your Perfect Piece
            </p>

            <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
              Explore Living Room Furniture
            </h2>

            <p className="mt-4 text-sm text-[#77716a] md:text-base">
              Everything you need to create a welcoming
              and comfortable living space.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {livingRoomCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  selectCategory(category.slug)
                }
                className="group text-center"
              >
                <div className="relative aspect-square overflow-hidden bg-[#eae5de]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <h3 className="mt-4 font-sans text-sm font-medium text-[#262521] group-hover:text-[#79583e] md:text-base">
                  {category.name}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Collection */}
      <section
        id="living-room-products"
        className="scroll-mt-32 bg-white py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1600px] px-5 md:px-12">
          {/* Heading */}
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Thoughtfully Curated
            </p>

            <h2 className="font-serif text-4xl text-[#262521] md:text-5xl">
              Living Room Collection
            </h2>

            <p className="mt-4 text-sm text-[#77716a]">
              Discover furniture designed to complement
              your home and lifestyle.
            </p>
          </div>

          {/* Filter and Sorting */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#e5dfd7] py-5">
            <div className="flex flex-wrap items-center gap-3">
              <SlidersHorizontal
                size={19}
                className="text-[#79583e]"
              />

              <select
                aria-label="Filter by furniture type"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(event.target.value)
                }
                className="border border-[#e5dfd7] bg-white px-4 py-3 text-sm outline-none focus:border-[#79583e]"
              >
                <option value="all">
                  All Furniture
                </option>

                {livingRoomCategories.map((category) => (
                  <option
                    key={category.id}
                    value={category.slug}
                  >
                    {category.name}
                  </option>
                ))}
              </select>

              <span className="text-sm text-[#77716a]">
                {sortedProducts.length} Products
              </span>
            </div>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
              className="border border-[#e5dfd7] bg-white px-4 py-3 text-sm outline-none focus:border-[#79583e]"
            >
              <option value="featured">
                Sort: Featured
              </option>

              <option value="name-asc">
                Name: A to Z
              </option>

              <option value="name-desc">
                Name: Z to A
              </option>
            </select>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedProducts.map((product) => (
              <article
                key={product.id}
                className="group"
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedProduct(product)
                  }
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#f0ece6]"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {product.featured && (
                    <span className="absolute top-4 left-4 bg-[#79583e] px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white">
                      Featured
                    </span>
                  )}
                </button>

                <div className="pt-5">
                  <p className="text-xs uppercase tracking-wider text-[#8b8075]">
                    {product.material}
                  </p>

                  <h3 className="mt-2 font-serif text-xl text-[#262521]">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#77716a]">
                    {product.description}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedProduct(product)
                    }
                    className="mt-5 inline-flex items-center gap-3 border-b border-[#79583e] pb-1 text-sm font-medium text-[#79583e]"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {sortedProducts.length === 0 && (
            <div className="py-20 text-center">
              <h3 className="text-xl">
                No products found
              </h3>

              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="mt-5 text-sm text-[#79583e] underline"
              >
                View all furniture
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interior Inspiration Banner */}
      <section className="bg-[#f8f6f2] py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-12">
          <div className="grid items-stretch overflow-hidden bg-[#eae1d5] lg:grid-cols-2">
            <div className="relative min-h-[320px] md:min-h-[480px]">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85"
                alt="Elegant living room inspiration"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start justify-center px-8 py-12 md:px-16">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
                Designed Around You
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#332820] md:text-5xl">
                A Living Room That Feels Like Home.
              </h2>

              <p className="mt-6 text-sm leading-7 text-[#74685d] md:text-base">
                From relaxed evenings to memorable
                gatherings, discover furniture that makes
                every moment feel special. Create a space
                that reflects your personality and
                complements your everyday life.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-4 bg-[#79583e] px-7 py-4 text-sm text-white transition-colors hover:bg-[#5e412c]"
              >
                Discuss Your Requirements
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Existing Contact Banner */}
      <ContactBanner />

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setSelectedProduct(null);
              }
            }}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-white"
          >
            <button
              type="button"
              autoFocus
              aria-label="Close product details"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 rounded-full bg-white p-2 text-[#262521] shadow-md"
            >
              <X size={22} />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative min-h-[280px] md:min-h-[450px]">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-xs uppercase tracking-widest text-[#79583e]">
                  FurniSpace Collection
                </p>

                <h2 className="mt-4 font-serif text-4xl">
                  {selectedProduct.name}
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#77716a]">
                  {selectedProduct.description}
                </p>

                <div className="mt-6 border-y border-[#e5dfd7] py-5">
                  <p className="text-sm">
                    <strong>Material: </strong>
                    {selectedProduct.material}
                  </p>
                </div>

                <Link
                  href={`/contact?product=${encodeURIComponent(selectedProduct.slug)}&name=${encodeURIComponent(selectedProduct.name)}`}
                  className="mt-8 inline-flex items-center justify-center gap-3 bg-[#79583e] px-6 py-4 text-sm font-medium text-white hover:bg-[#5e412c]"
                >
                  Enquire About This Product
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}