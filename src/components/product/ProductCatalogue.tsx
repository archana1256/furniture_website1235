"use client";

import {
  useState,
  useEffect,
  useRef,
  useMemo,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  X,
  LayoutGrid,
  Armchair,
  MessageCircle,
} from "lucide-react";

import { products } from "../../data/products";
import type { Product } from "../../types/product";

const collections = [
  { name: "All Furniture", slug: "all" },
  { name: "Living Room", slug: "sofas" },
  { name: "Bedroom", slug: "beds" },
  { name: "Dining Room", slug: "dining" },
  { name: "Chairs", slug: "chairs" },
  { name: "Storage", slug: "storage" },
  { name: "Study & Office", slug: "study-office" },
  { name: "Home Decor", slug: "home-decor" },
];

export default function ProductCatalogue() {
  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [sortBy, setSortBy] =
    useState("featured");

  const [featuredOnly, setFeaturedOnly] =
    useState(false);

  const [visibleCount, setVisibleCount] =
    useState(12);

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  // Filter and sort products

  const filteredProducts = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    let result = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      const matchesSearch = [
        product.name,
        product.collection,
        product.material,
        product.subcategory,
        product.description,
      ].some((value) =>
        value.toLowerCase().includes(query)
      );

      const matchesFeatured =
        !featuredOnly || product.featured;

      return (
        matchesCategory &&
        matchesSearch &&
        matchesFeatured
      );
    });

    if (sortBy === "name-asc") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sortBy === "name-desc") {
      result.sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    }

    if (sortBy === "featured") {
      result.sort(
        (a, b) =>
          Number(b.featured) -
          Number(a.featured)
      );
    }

    return result;
  }, [
    selectedCategory,
    searchQuery,
    sortBy,
    featuredOnly,
  ]);

  // Open product details dialog

  useEffect(() => {
    if (
      selectedProduct &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {
      dialogRef.current.showModal();
    }
  }, [selectedProduct]);

  function closeProduct() {
    dialogRef.current?.close();
    setSelectedProduct(null);
  }

  function clearFilters() {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("featured");
    setFeaturedOnly(false);
    setVisibleCount(12);
  }

  return (
    <section
      id="collection"
      className="scroll-mt-28 bg-white py-12 md:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-12">

        {/* Section Heading */}

        <div className="mb-10 text-center">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
            Discover Your Perfect Furniture
          </p>

          <h2 className="font-serif text-4xl text-[#262521] md:text-5xl">
            Explore Our Collection
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77716a] md:text-base">
            Discover thoughtfully designed furniture
            for every room, lifestyle and space.
          </p>

        </div>

        {/* Category Navigation */}

        <div className="mb-8 flex flex-wrap justify-center gap-3">

          {collections.map((collection) => (

            <button
              key={collection.slug}
              type="button"
              aria-pressed={
                selectedCategory === collection.slug
              }
              onClick={() => {
                setSelectedCategory(collection.slug);
                setVisibleCount(12);
              }}
              className={`cursor-pointer border px-5 py-3 text-sm font-medium transition-colors ${
                selectedCategory === collection.slug
                  ? "border-[#79583e] bg-[#79583e] text-white"
                  : "border-[#ddd6cd] bg-white text-[#74685d] hover:border-[#79583e] hover:text-[#79583e]"
              }`}
            >
              {collection.name}
            </button>

          ))}

        </div>

        {/* Search Bar */}

        <div className="relative mx-auto mb-10 max-w-2xl">

          <Search
            size={21}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#79583e]"
          />

          <input
            type="search"
            aria-label="Search furniture"
            placeholder="Search sofas, beds, chairs, tables..."
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setVisibleCount(12);
            }}
            className="w-full border border-[#ddd6cd] bg-[#f8f6f2] py-4 pl-12 pr-12 text-sm outline-none focus:border-[#79583e]"
          />

          {searchQuery && (

            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setSearchQuery("");
                setVisibleCount(12);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#79583e]"
            >
              <X size={19} />
            </button>

          )}

        </div>

        {/* Filter and Sorting Bar */}

        <div className="mb-8 flex flex-col justify-between gap-5 border-y border-[#e5dfd7] py-5 lg:flex-row lg:items-center">

          <div className="flex items-center gap-3">

            <LayoutGrid
              size={19}
              className="text-[#79583e]"
            />

            <p
              aria-live="polite"
              className="text-sm text-[#77716a]"
            >
              Showing{" "}
              <span className="font-semibold text-[#262521]">
                {Math.min(
                  visibleCount,
                  filteredProducts.length
                )}
              </span>
              {" "}of{" "}
              {filteredProducts.length} products
            </p>

          </div>

          <div className="flex flex-wrap items-center gap-5">

            {/* Featured Filter */}

            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#74685d]">

              <input
                type="checkbox"
                checked={featuredOnly}
                onChange={(event) => {
                  setFeaturedOnly(event.target.checked);
                  setVisibleCount(12);
                }}
                className="h-4 w-4 accent-[#79583e]"
              />

              Featured Only

            </label>

            {/* Sorting */}

            <div className="flex items-center gap-3">

              <SlidersHorizontal
                size={18}
                className="text-[#79583e]"
              />

              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value);
                  setVisibleCount(12);
                }}
                className="border border-[#ddd6cd] bg-white px-4 py-3 text-sm text-[#74685d] outline-none"
              >

                <option value="featured">
                  Featured
                </option>

                <option value="name-asc">
                  Name: A to Z
                </option>

                <option value="name-desc">
                  Name: Z to A
                </option>

              </select>

            </div>

            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-medium text-[#79583e] underline underline-offset-4"
            >
              Clear Filters
            </button>

          </div>

        </div>

        {/* Product Grid */}

        {filteredProducts.length > 0 ? (

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredProducts
              .slice(0, visibleCount)
              .map((product) => (

                <article
                  key={`${product.category}-${product.id}`}
                  className="group overflow-hidden border border-[#e5dfd7] bg-white transition-shadow hover:shadow-lg"
                >

                  {/* Product Image */}

                  <button
                    type="button"
                    aria-label={`View ${product.name}`}
                    onClick={() =>
                      setSelectedProduct(product)
                    }
                    className="relative block aspect-square w-full cursor-pointer overflow-hidden bg-[#f8f6f2]"
                  >

                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {product.featured && (

                      <span className="absolute left-4 top-4 bg-[#79583e] px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white">
                        Featured
                      </span>

                    )}

                  </button>

                  {/* Product Information */}

                  <div className="p-5">

                    <Link
                      href={`/category/${product.category}`}
                      className="text-xs font-medium uppercase tracking-wider text-[#79583e] hover:underline"
                    >
                      {product.collection}
                    </Link>

                    <h3 className="mt-3 font-serif text-xl text-[#262521]">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-xs text-[#8b8075]">
                      {product.material}
                    </p>

                    <p className="mt-4 line-clamp-2 min-h-[48px] text-sm leading-6 text-[#77716a]">
                      {product.description}
                    </p>

                    <div className="mt-5 border-t border-[#e5dfd7] pt-5">

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedProduct(product)
                        }
                        className="flex w-full cursor-pointer items-center justify-between border border-[#79583e] px-4 py-3 text-sm font-medium text-[#79583e] transition-colors hover:bg-[#79583e] hover:text-white"
                      >
                        View Details

                        <ArrowRight size={17} />

                      </button>

                      <Link
                        href={`/contact?product=${encodeURIComponent(product.slug)}&name=${encodeURIComponent(product.name)}`}
                        className="mt-3 flex w-full items-center justify-center gap-2 bg-[#79583e] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
                      >

                        <MessageCircle size={17} />

                        Enquire Now

                      </Link>

                    </div>

                  </div>

                </article>

              ))}

          </div>

        ) : (

          /* Empty State */

          <div className="bg-[#f8f6f2] px-6 py-20 text-center">

            <Armchair
              size={55}
              strokeWidth={1.2}
              className="mx-auto mb-5 text-[#79583e]"
            />

            <h3 className="font-serif text-3xl text-[#262521]">
              No Furniture Found
            </h3>

            <p className="mt-4 text-sm text-[#77716a]">
              Try a different search or change your
              selected filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-7 bg-[#79583e] px-7 py-4 text-sm font-medium text-white"
            >
              Explore All Furniture
            </button>

          </div>

        )}

        {/* Load More Button */}

        {visibleCount < filteredProducts.length && (

          <div className="mt-12 text-center">

            <button
              type="button"
              onClick={() =>
                setVisibleCount((count) => count + 12)
              }
              className="inline-flex cursor-pointer items-center gap-4 border border-[#79583e] px-9 py-4 text-sm font-semibold text-[#79583e] transition-colors hover:bg-[#79583e] hover:text-white"
            >
              Load More Products

              <ArrowRight size={18} />

            </button>

            <p className="mt-4 text-xs text-[#77716a]">
              {filteredProducts.length - visibleCount}
              {" "}more products to explore
            </p>

          </div>

        )}

      </div>

      {/* ================= PRODUCT DETAILS MODAL ================= */}

      <dialog
        ref={dialogRef}
        aria-labelledby="product-dialog-title"
        onClose={() => setSelectedProduct(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeProduct();
          }
        }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%_-_2rem)] max-w-5xl overflow-y-auto border-0 bg-white p-0 shadow-2xl backdrop:bg-black/65"
      >

        {selectedProduct && (

          <div className="relative grid md:grid-cols-2">

            {/* Close Button */}

            <button
              type="button"
              aria-label="Close product details"
              onClick={closeProduct}
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#262521] shadow-md"
            >
              <X size={23} />
            </button>

            {/* Product Image */}

            <div className="relative min-h-[300px] bg-[#f8f6f2] md:min-h-[500px]">

              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />

            </div>

            {/* Product Details */}

            <div className="flex flex-col justify-center p-7 md:p-12">

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#79583e]">
                {selectedProduct.collection}
              </p>

              <h2
                id="product-dialog-title"
                className="font-serif text-3xl leading-tight text-[#262521] md:text-4xl"
              >
                {selectedProduct.name}
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#77716a]">
                {selectedProduct.description}
              </p>

              <div className="mt-7 space-y-4 border-y border-[#e5dfd7] py-6">

                <div className="flex justify-between gap-4 text-sm">

                  <span className="text-[#77716a]">
                    Material
                  </span>

                  <span className="text-right font-medium text-[#262521]">
                    {selectedProduct.material}
                  </span>

                </div>

                <div className="flex justify-between gap-4 text-sm">

                  <span className="text-[#77716a]">
                    Collection
                  </span>

                  <span className="font-medium text-[#262521]">
                    {selectedProduct.collection}
                  </span>

                </div>

                <div className="flex justify-between gap-4 text-sm">

                  <span className="text-[#77716a]">
                    Product Type
                  </span>

                  <span className="text-right font-medium capitalize text-[#262521]">
                    {selectedProduct.subcategory.replace(
                      /-/g,
                      " "
                    )}
                  </span>

                </div>

                <div className="flex justify-between gap-4 text-sm">

                  <span className="text-[#77716a]">
                    Pricing
                  </span>

                  <span className="font-medium text-[#79583e]">
                    Available on Enquiry
                  </span>

                </div>

              </div>

              {/* Enquiry Button */}

              <Link
                href={`/contact?product=${encodeURIComponent(selectedProduct.slug)}&name=${encodeURIComponent(selectedProduct.name)}`}
                onClick={closeProduct}
                className="mt-8 flex items-center justify-center gap-3 bg-[#79583e] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#5e412c]"
              >

                <MessageCircle size={20} />

                Enquire About This Product

              </Link>

              <Link
                href={`/category/${selectedProduct.category}`}
                onClick={closeProduct}
                className="mt-4 flex items-center justify-center gap-3 border border-[#79583e] px-6 py-4 text-sm font-medium text-[#79583e]"
              >
                Explore Collection

                <ArrowRight size={17} />

              </Link>

            </div>

          </div>

        )}

      </dialog>

    </section>
  );
}