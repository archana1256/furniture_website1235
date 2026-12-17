"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ChevronRight,
  SlidersHorizontal,
  X,
  Armchair,
  Ruler,
  Layers,
  BriefcaseBusiness,
} from "lucide-react";

import {
  studyOfficeCategories,
  studyOfficeProducts,
  type StudyOfficeProduct,
} from "../../data/studyOffice";

import ContactBanner from "../../components/home/ContactBanner";

const officeFeatures = [
  {
    icon: Armchair,
    title: "Everyday Comfort",
    description:
      "Thoughtfully designed furniture that supports comfortable study sessions and productive working days.",
  },
  {
    icon: Ruler,
    title: "Functional Designs",
    description:
      "Practical furniture designed to make efficient use of your available workspace.",
  },
  {
    icon: Layers,
    title: "Quality Materials",
    description:
      "Explore beautiful wooden finishes, contemporary textures and versatile furniture designs.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Furniture for Every Workspace",
    description:
      "Discover furniture for student rooms, home offices, corporate offices and collaborative workspaces.",
  },
];

export default function StudyOffice() {
  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const [sortBy, setSortBy] = useState("featured");

  const [selectedProduct, setSelectedProduct] =
    useState<StudyOfficeProduct | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  // Filter products according to selected category

  const filteredProducts = studyOfficeProducts.filter(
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

  // Select category and scroll to product section

  function selectCategory(category: string) {
    setSelectedCategory(category);

    document
      .getElementById("study-office-products")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  // Select product

  function openProduct(product: StudyOfficeProduct) {
    setSelectedProduct(product);
  }

  // Open modal after product details are rendered

  useEffect(() => {
    if (
      selectedProduct &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {
      dialogRef.current.showModal();
    }
  }, [selectedProduct]);

  // Close product modal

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
            Study & Office
          </span>

        </div>

      </div>

      {/* ================= HERO SECTION ================= */}

      <section className="relative h-[450px] overflow-hidden bg-[#eae1d5] md:h-[580px]">

        <Image
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&q=90"
          alt="Modern and beautifully designed office workspace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Gradient Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] items-center px-6 md:px-20">

          <div className="max-w-[750px] text-white">

            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em]">
              Designed for Productive Living
            </p>

            <h1 className="font-serif text-4xl leading-[1.15] md:text-6xl lg:text-7xl">
              Work Better.
              <br />
              Think Bigger.
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/85 md:text-base">
              Create an inspiring workspace with
              thoughtfully designed furniture that
              combines comfort, functionality and
              timeless elegance.
            </p>

            <button
              type="button"
              onClick={() => selectCategory("all")}
              className="group mt-8 inline-flex cursor-pointer items-center gap-4 bg-white px-7 py-4 text-sm font-semibold text-[#332820] transition-colors hover:bg-[#79583e] hover:text-white"
            >

              Explore Study & Office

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
              Create Your Ideal Workspace
            </p>

            <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
              Explore Workspace Furniture
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77716a] md:text-base">
              From compact study tables to spacious
              executive desks, discover furniture
              designed for every working environment.
            </p>

          </div>

          {/* Category Grid */}

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">

            {studyOfficeCategories.map((category) => (

              <button
                key={category.id}
                type="button"
                aria-pressed={
                  selectedCategory === category.slug
                }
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

                  <div className="absolute inset-0 transition-colors group-hover:bg-black/10" />

                </div>

                <h3
                  className={`mt-4 font-sans text-sm font-medium transition-colors md:text-base ${
                    selectedCategory === category.slug
                      ? "text-[#79583e] underline"
                      : "text-[#262521] group-hover:text-[#79583e]"
                  }`}
                >
                  {category.name}
                </h3>

              </button>

            ))}

          </div>

        </div>

      </section>

      {/* ================= PRODUCT COLLECTION ================= */}

      <section
        id="study-office-products"
        className="scroll-mt-32 bg-white py-14 md:py-20"
      >

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          {/* Collection Heading */}

          <div className="mb-10">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Thoughtfully Curated
            </p>

            <h2 className="font-serif text-4xl text-[#262521] md:text-5xl">
              Study & Office Collection
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#77716a] md:text-base">
              Discover furniture that brings together
              modern design, practical functionality
              and everyday working comfort.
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
                aria-label="Filter study and office furniture"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(event.target.value)
                }
                className="cursor-pointer border border-[#e5dfd7] bg-white px-4 py-3 text-sm outline-none focus:border-[#79583e]"
              >

                <option value="all">
                  All Furniture
                </option>

                {studyOfficeCategories.map((category) => (

                  <option
                    key={category.id}
                    value={category.slug}
                  >
                    {category.name}
                  </option>

                ))}

              </select>

              <span
                aria-live="polite"
                className="text-sm text-[#77716a]"
              >
                {sortedProducts.length} Products
              </span>

              {selectedCategory !== "all" && (

                <button
                  type="button"
                  onClick={() =>
                    setSelectedCategory("all")
                  }
                  className="cursor-pointer text-sm text-[#79583e] underline"
                >
                  Clear Filter
                </button>

              )}

            </div>

            {/* Sorting Dropdown */}

            <select
              aria-label="Sort study and office furniture"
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
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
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

      {/* ================= WORKSPACE INSPIRATION ================= */}

      <section className="bg-[#f8f6f2] py-14 md:py-20">

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          <div className="grid overflow-hidden bg-[#eae1d5] lg:grid-cols-2">

            {/* Interior Image */}

            <div className="relative min-h-[320px] md:min-h-[500px]">

              <Image
                src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=1200&q=85"
                alt="An inspiring and comfortable home office workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

            </div>

            {/* Inspiration Content */}

            <div className="flex flex-col items-start justify-center px-8 py-12 md:px-16 lg:px-20">

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
                Your Space. Your Potential.
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#332820] md:text-5xl">
                A Workspace That
                <br />
                Inspires You.
              </h2>

              <p className="mt-6 text-sm leading-7 text-[#74685d] md:text-base">
                Your workspace plays an important
                role in how you study, work and
                create. A thoughtfully furnished
                environment can make everyday
                tasks more comfortable and enjoyable.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#74685d] md:text-base">
                Whether you are setting up a dedicated
                study corner, designing a home office
                or furnishing a professional workplace,
                discover furniture that complements
                your needs and personal style.
              </p>

              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-4 bg-[#79583e] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
              >

                Create Your Workspace

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ================= WORKSPACE TYPES ================= */}

      <section className="bg-white py-14 md:py-20">

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          <div className="mb-12 text-center">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              A Space for Every Ambition
            </p>

            <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
              Find Your Ideal Workspace
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77716a] md:text-base">
              Explore furniture suited to different
              lifestyles, professions and working environments.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {/* Student Workspace */}

            <article className="group relative h-[380px] overflow-hidden bg-[#eae1d5]">

              <Image
                src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=900&q=85"
                alt="Student study workspace"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7 text-white">

                <p className="text-xs uppercase tracking-[0.2em]">
                  Learn & Grow
                </p>

                <h3 className="mt-3 font-serif text-3xl">
                  Student Spaces
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/80">
                  Comfortable study tables and practical
                  storage for focused learning.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    selectCategory("study-tables")
                  }
                  className="mt-5 inline-flex cursor-pointer items-center gap-3 border-b border-white pb-1 text-sm"
                >
                  Explore Study Tables
                  <ArrowRight size={16} />
                </button>

              </div>

            </article>

            {/* Home Office */}

            <article className="group relative h-[380px] overflow-hidden bg-[#eae1d5]">

              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=85"
                alt="Contemporary home office workspace"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7 text-white">

                <p className="text-xs uppercase tracking-[0.2em]">
                  Work from Home
                </p>

                <h3 className="mt-3 font-serif text-3xl">
                  Home Offices
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/80">
                  Create a functional and stylish workspace
                  within the comfort of your home.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    selectCategory("office-desks")
                  }
                  className="mt-5 inline-flex cursor-pointer items-center gap-3 border-b border-white pb-1 text-sm"
                >
                  Explore Office Desks
                  <ArrowRight size={16} />
                </button>

              </div>

            </article>

            {/* Corporate Office */}

            <article className="group relative h-[380px] overflow-hidden bg-[#eae1d5]">

              <Image
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&q=85"
                alt="Modern corporate office"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7 text-white">

                <p className="text-xs uppercase tracking-[0.2em]">
                  Collaborate & Create
                </p>

                <h3 className="mt-3 font-serif text-3xl">
                  Corporate Offices
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/80">
                  Professional furniture for teams,
                  meetings and collaborative environments.
                </p>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-3 border-b border-white pb-1 text-sm"
                >
                  Discuss Requirements
                  <ArrowRight size={16} />
                </Link>

              </div>

            </article>

          </div>

        </div>

      </section>

      {/* ================= OFFICE FEATURES ================= */}

      <section className="bg-[#f8f6f2] py-16 md:py-20">

        <div className="mx-auto max-w-[1600px] px-5 md:px-12">

          {/* Section Heading */}

          <div className="mb-12 text-center">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              Comfort Meets Productivity
            </p>

            <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
              Designed for Better Workdays
            </h2>

          </div>

          {/* Features Grid */}

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

            {officeFeatures.map((feature) => {

              const Icon = feature.icon;

              return (

                <div
                  key={feature.title}
                  className="flex flex-col items-center px-4 text-center"
                >

                  <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#eae1d5] text-[#79583e]">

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

      {/* ================= BULK OFFICE ENQUIRY ================= */}

      <section className="bg-[#332820] py-14 text-white md:py-20">

        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 px-6 md:px-12 lg:flex-row lg:items-center">

          <div className="max-w-3xl">

            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#d6bda5]">
              FurniSpace for Businesses
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-5xl">
              Furnishing an Entire Office?
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 md:text-base">
              Planning a new office, coworking space,
              educational institution or commercial
              workspace? Get in touch with us to
              discuss your furniture requirements.
            </p>

          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-4 bg-white px-8 py-4 text-sm font-semibold text-[#332820] transition-colors hover:bg-[#eae1d5]"
          >

            Request a Consultation

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />

          </Link>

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
                  FurniSpace Study & Office Collection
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

                    Study & Office Furniture

                  </p>

                  <p className="text-sm">

                    <strong>Furniture Type: </strong>

                    {
                      studyOfficeCategories.find(
                        (category) =>
                          category.slug ===
                          selectedProduct.category
                      )?.name || "Office Furniture"
                    }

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