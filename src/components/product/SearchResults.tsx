"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Search,
  ArrowRight,
  MessageCircle,
  SlidersHorizontal,
} from "lucide-react";

import { searchProducts } from "../../data/products";
import SearchBar from "../layout/SearchBar";

interface SearchResultsProps {
  query: string;
}

export default function SearchResults({
  query,
}: SearchResultsProps) {
  const [sortBy, setSortBy] = useState("relevance");

  const results = useMemo(() => {
    const matchedProducts = [...searchProducts(query)];

    if (sortBy === "name-asc") {
      matchedProducts.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sortBy === "name-desc") {
      matchedProducts.sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    }

    if (sortBy === "featured") {
      matchedProducts.sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      );
    }

    return matchedProducts;
  }, [query, sortBy]);

  const popularSearches = [
    "Sofa",
    "Bed",
    "Dining Table",
    "Chair",
    "Wardrobe",
    "Office",
    "Home Decor",
  ];

  return (
    <section className="min-h-[65vh] bg-[#f8f6f2] py-12 md:py-20">
      <div className="mx-auto max-w-[1600px] px-5 md:px-12">

        {/* ================= SEARCH HEADING ================= */}

        <div className="mb-12 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
            Find Your Perfect Furniture
          </p>

          <h1 className="font-serif text-4xl text-[#262521] md:text-5xl">
            Search Our Collection
          </h1>

          <p className="mt-4 text-sm text-[#77716a]">
            Discover furniture for every room and lifestyle.
          </p>

          {/* Search Input */}

          <div className="mx-auto mt-8 max-w-2xl">
            <SearchBar />
          </div>

          {/* Popular Searches */}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-2 text-xs text-[#77716a]">
              Popular Searches:
            </span>

            {popularSearches.map((item) => (
              <Link
                key={item}
                href={`/search?q=${encodeURIComponent(item)}`}
                className="border border-[#ddd6cd] bg-white px-3 py-2 text-xs text-[#79583e] transition-colors hover:border-[#79583e] hover:bg-[#79583e] hover:text-white"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* ================= SEARCH RESULTS HEADER ================= */}

        {query.trim() && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-5 border-y border-[#ddd6cd] py-5">

            <div>
              <h2 className="font-serif text-2xl text-[#262521]">
                Results for &quot;{query}&quot;
              </h2>

              <p
                aria-live="polite"
                className="mt-2 text-sm text-[#77716a]"
              >
                {results.length} products found
              </p>
            </div>

            {/* Sorting Options */}

            <div className="flex items-center gap-3">
              <SlidersHorizontal
                size={18}
                className="text-[#79583e]"
              />

              <select
                aria-label="Sort search results"
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value)
                }
                className="border border-[#ddd6cd] bg-white px-4 py-3 text-sm text-[#74685d] outline-none"
              >
                <option value="relevance">
                  Default Order
                </option>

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
          </div>
        )}

        {/* ================= PRODUCT GRID ================= */}

        {query.trim() && results.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {results.map((product) => (
              <article
                key={`${product.category}-${product.id}`}
                className="group overflow-hidden border border-[#e5dfd7] bg-white transition-shadow hover:shadow-lg"
              >

                {/* Product Image */}

                <Link
                  href={`/category/${product.category}`}
                  className="relative block aspect-square overflow-hidden bg-[#eae1d5]"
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
                </Link>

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

                  <p className="mt-2 text-xs text-[#77716a]">
                    {product.material}
                  </p>

                  <p className="mt-4 line-clamp-2 min-h-[48px] text-sm leading-6 text-[#77716a]">
                    {product.description}
                  </p>

                  {/* Product Pricing */}

                  <p className="mt-4 text-sm font-medium text-[#79583e]">
                    Pricing Available on Enquiry
                  </p>

                  {/* Product Action Buttons */}

                  <div className="mt-5 border-t border-[#e5dfd7] pt-5">

                    <Link
                      href={`/category/${product.category}`}
                      className="flex w-full items-center justify-between border border-[#79583e] px-4 py-3 text-sm font-medium text-[#79583e] transition-colors hover:bg-[#79583e] hover:text-white"
                    >
                      View Collection

                      <ArrowRight size={17} />
                    </Link>

                    <Link
                      href={`/contact?product=${encodeURIComponent(product.slug)}&name=${encodeURIComponent(product.name)}`}
                      className="mt-3 flex w-full items-center justify-center gap-3 bg-[#79583e] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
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

          /* ================= EMPTY SEARCH STATE ================= */

          <div className="border border-[#e5dfd7] bg-white px-6 py-20 text-center">

            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#f3ede5] text-[#79583e]">
              <Search size={42} strokeWidth={1.3} />
            </div>

            <h2 className="font-serif text-3xl text-[#262521]">
              {query.trim()
                ? "No Products Found"
                : "What Are You Looking For?"}
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#77716a]">
              {query.trim()
                ? `We couldn't find furniture matching "${query}". Try searching with a different product name or category.`
                : "Search for your favourite furniture using the search bar above."}
            </p>

            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-3 bg-[#79583e] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#5e412c]"
            >
              Explore All Furniture

              <ArrowRight size={18} />
            </Link>

          </div>
        )}

      </div>
    </section>
  );
}