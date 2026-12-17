"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ChevronRight,
  SlidersHorizontal,
  X,
  Moon,
  Armchair,
  Layers,
  Ruler,
} from "lucide-react";

import {
  bedroomCategories,
  bedroomProducts,
  type BedroomProduct,
} from "../../data/bedroom";

import ContactBanner from "../../components/home/ContactBanner";

const bedroomFeatures = [
  {
    icon: Moon,
    title: "Designed for Comfort",
    description:
      "Thoughtfully designed furniture for peaceful and relaxing spaces.",
  },
  {
    icon: Layers,
    title: "Smart Storage",
    description:
      "Practical furniture that helps keep your bedroom organised.",
  },
  {
    icon: Armchair,
    title: "Timeless Aesthetics",
    description:
      "Elegant designs that complement your personal style.",
  },
  {
    icon: Ruler,
    title: "Furniture for Every Space",
    description:
      "Explore furniture suited to different room sizes and layouts.",
  },
];

export default function Bedroom() {
  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const [sortBy, setSortBy] = useState("featured");

  const [selectedProduct, setSelectedProduct] =
    useState<BedroomProduct | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  // Filter products by furniture type
  const filteredProducts = bedroomProducts.filter(
    (product) =>
      selectedCategory === "all" ||
      product.category === selectedCategory
  );

  // Sort filtered products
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

  // Select a category and scroll to products
  function selectCategory(category: string) {
    setSelectedCategory(category);

    document
      .getElementById("bedroom-products")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  // Open product details
  function openProduct(product: BedroomProduct) {
    setSelectedProduct(product);
    dialogRef.current?.showModal();
  }

  // Close product details
  function closeProduct() {
    dialogRef.current?.close();
    setSelectedProduct(null);
  }

  return (
    <>
      {/* ================= BREADCRUMB ================= */}

      <div className="border-b border-[#e5dfd7] bg-white">
        <div className="mx-auto flex max-w-[1600px] items-center gap-2 px-5 py-4 text-sm text-[#77716a] md:px-12">

          <Link
            href="/"
            className="transition-colors hover:text-[#79583e]"
          >
            Home
          </Link>

          <ChevronRight size={14} />

          <span className="text-[#262521]">
            Bedroom
          </span>

        </div>
      </div>

      {/* ================= HERO SECTION ================= */}

      <section className="relative h-[450px] overflow-hidden bg-[#eae1d5] md:h-[580px]">

        <Image
          src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1920&q=90"
          alt="Elegant contemporary bedroom interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Gradient Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] items-center px-6 md:px-20">

          <div className="max-w-[700px] text-white">

            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em]">
              Your Personal Sanctuary
            </p>

            <h1 className="font-serif text-4xl leading-[1.15] md:text-6xl lg:text-7xl">
              Rest Beautifully.
              <br />
              Live Comfortably.
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/85 md:text-base">
              Create a peaceful retreat with thoughtfully
              designed bedroom furniture that brings
              comfort, warmth and elegance into your
              everyday life.
            </p>

            <button
              type="button"
              onClick={() => selectCategory("all")}
              className="group mt-8 inline-flex items-center gap-4 bg-white px-7 py-4 text-sm font-semibold text-[#332820] transition-colors hover:bg-[#79583e] hover:text-white"
            >
              Explore Bedroom

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

          </div>

        </div>

      </section>

      {/* ================= SHOP BY CATEGORY ================= */}

      <section className="bg-[#f8f6f2] py-14 md:py-20">

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          {/* Section Heading */}

          <div className="mb-12 text-center">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Create Your Personal Retreat
            </p>

            <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
              Explore Bedroom Furniture
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77716a] md:text-base">
              Discover beautiful furniture designed to
              make your bedroom comfortable, organised
              and uniquely yours.
            </p>

          </div>

          {/* Category Grid */}

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">

            {bedroomCategories.map((category) => (

              <button
                key={category.id}
                type="button"
                onClick={() =>
                  selectCategory(category.slug)
                }
                className="group cursor-pointer text-center"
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

                <h3 className="mt-4 font-sans text-sm font-medium text-[#262521] transition-colors group-hover:text-[#79583e] md:text-base">
                  {category.name}
                </h3>

              </button>

            ))}

          </div>

        </div>

      </section>

      {/* ================= PRODUCT COLLECTION ================= */}

      <section
        id="bedroom-products"
        className="scroll-mt-32 bg-white py-14 md:py-20"
      >

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          {/* Collection Heading */}

          <div className="mb-10">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Thoughtfully Curated
            </p>

            <h2 className="font-serif text-4xl text-[#262521] md:text-5xl">
              Bedroom Collection
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#77716a] md:text-base">
              Discover furniture that makes every morning
              brighter and every evening more relaxing.
            </p>

          </div>

          {/* Filter and Sort */}

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#e5dfd7] py-5">

            <div className="flex flex-wrap items-center gap-3">

              <SlidersHorizontal
                size={19}
                className="text-[#79583e]"
              />

              <select
                aria-label="Filter bedroom furniture"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(event.target.value)
                }
                className="cursor-pointer border border-[#e5dfd7] bg-white px-4 py-3 text-sm outline-none focus:border-[#79583e]"
              >

                <option value="all">
                  All Furniture
                </option>

                {bedroomCategories.map((category) => (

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

            {/* Sorting */}

            <select
              aria-label="Sort bedroom furniture"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
              className="cursor-pointer border border-[#e5dfd7] bg-white px-4 py-3 text-sm outline-none focus:border-[#79583e]"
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

                {/* Product Image */}

                <button
                  type="button"
                  onClick={() => openProduct(product)}
                  className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#f0ece6]"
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

                {/* Product Information */}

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
                    onClick={() => openProduct(product)}
                    className="group/button mt-5 inline-flex cursor-pointer items-center gap-3 border-b border-[#79583e] pb-1 text-sm font-medium text-[#79583e]"
                  >

                    View Details

                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover/button:translate-x-1"
                    />

                  </button>

                </div>

              </article>

            ))}

          </div>

          {/* Empty Product State */}

          {sortedProducts.length === 0 && (

            <div className="py-20 text-center">

              <h3 className="font-serif text-2xl">
                No products found
              </h3>

              <p className="mt-3 text-sm text-[#77716a]">
                Try exploring another furniture category.
              </p>

              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="mt-5 cursor-pointer text-sm text-[#79583e] underline"
              >
                View All Furniture
              </button>

            </div>

          )}

        </div>

      </section>

      {/* ================= BEDROOM INSPIRATION ================= */}

      <section className="bg-[#f8f6f2] py-14 md:py-20">

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          <div className="grid overflow-hidden bg-[#eae1d5] lg:grid-cols-2">

            {/* Interior Image */}

            <div className="relative min-h-[320px] md:min-h-[500px]">

              <Image
                src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&q=85"
                alt="Peaceful and beautifully furnished bedroom"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

            </div>

            {/* Inspiration Content */}

            <div className="flex flex-col items-start justify-center px-8 py-12 md:px-16 lg:px-20">

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
                Designed for Better Living
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#332820] md:text-5xl">
                A Beautiful End to Every Day.
              </h2>

              <p className="mt-6 text-sm leading-7 text-[#74685d] md:text-base">
                Your bedroom should be more than a place
                to sleep. It should be a personal retreat
                where you can unwind, recharge and feel
                completely at home.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#74685d] md:text-base">
                From elegant beds and functional wardrobes
                to beautifully crafted bedside furniture,
                discover pieces that complement your
                lifestyle and personal taste.
              </p>

              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-4 bg-[#79583e] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
              >

                Discuss Your Requirements

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ================= BEDROOM FEATURES ================= */}

      <section className="bg-white py-16 md:py-20">

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          <div className="mb-12 text-center">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Comfort Meets Functionality
            </p>

            <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
              Designed Around Your Lifestyle
            </h2>

          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

            {bedroomFeatures.map((feature) => {

              const Icon = feature.icon;

              return (

                <div
                  key={feature.title}
                  className="flex flex-col items-center px-4 text-center"
                >

                  <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f1ebe3] text-[#79583e]">

                    <Icon
                      size={34}
                      strokeWidth={1.4}
                    />

                  </div>

                  <h3 className="font-serif text-xl text-[#262521]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-[#77716a]">
                    {feature.description}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      {/* ================= EXISTING CONTACT BANNER ================= */}

      <ContactBanner />

      {/* ================= PRODUCT DETAILS MODAL ================= */}

      <dialog
        ref={dialogRef}
        aria-label={
          selectedProduct?.name || "Product details"
        }
        onClose={() => setSelectedProduct(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeProduct();
          }
        }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto border-0 bg-white p-0 text-[#262521] shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >

        {selectedProduct && (

          <div className="relative">

            {/* Close Button */}

            <button
              type="button"
              autoFocus
              aria-label="Close product details"
              onClick={closeProduct}
              className="absolute top-4 right-4 z-20 cursor-pointer rounded-full bg-white p-2 shadow-md transition-colors hover:bg-[#eae1d5]"
            >
              <X size={22} />
            </button>

            <div className="grid md:grid-cols-2">

              {/* Product Image */}

              <div className="relative min-h-[280px] bg-[#f0ece6] md:min-h-[450px]">

                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />

              </div>

              {/* Product Details */}

              <div className="flex flex-col justify-center p-8 md:p-12">

                <p className="text-xs uppercase tracking-[0.2em] text-[#79583e]">
                  FurniSpace Bedroom Collection
                </p>

                <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
                  {selectedProduct.name}
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#77716a]">
                  {selectedProduct.description}
                </p>

                <div className="mt-6 space-y-4 border-y border-[#e5dfd7] py-5">

                  <p className="text-sm">

                    <strong>Material: </strong>

                    {selectedProduct.material}

                  </p>

                  <p className="text-sm">

                    <strong>Collection: </strong>

                    Bedroom Furniture

                  </p>

                  <p className="text-sm">

                    <strong>Pricing: </strong>

                    Available on enquiry

                  </p>

                </div>

                <Link
                  href={`/contact?product=${encodeURIComponent(
                    selectedProduct.slug
                  )}&name=${encodeURIComponent(
                    selectedProduct.name
                  )}`}
                  onClick={closeProduct}
                  className="mt-8 inline-flex items-center justify-center gap-3 bg-[#79583e] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
                >

                  Enquire About This Product

                  <ArrowRight size={18} />

                </Link>

              </div>

            </div>

          </div>

        )}

      </dialog>

    </>
  );
}