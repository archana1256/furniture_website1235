import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import type { Product } from "../../types/product";
import { categories } from "../../data/categories";

import {
  formatPrice,
  calculateDiscount,
} from "../../lib/utils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {

  // Safely calculate discount

  const discount =
    typeof product.price === "number" &&
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price &&
    product.originalPrice > 0
      ? calculateDiscount(
          product.price,
          product.originalPrice
        )
      : 0;

  // Get category name

  const categoryName =
    categories.find(
      (category) => category.slug === product.category
    )?.name ?? product.collection;

  // Product enquiry URL

  const enquiryUrl =
    `/contact?product=${encodeURIComponent(product.slug)}` +
    `&name=${encodeURIComponent(product.name)}`;

  return (
    <article className="group">

      {/* ================= PRODUCT IMAGE ================= */}

      <Link
        href={`/category/${product.category}`}
        className="relative block aspect-[4/3] overflow-hidden bg-secondary"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Product Labels */}

        {product.isNewArrival ? (
          <span className="absolute left-3 top-3 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider">
            New Arrival
          </span>
        ) : product.isBestSeller ? (
          <span className="absolute left-3 top-3 bg-[#79583e] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            Best Seller
          </span>
        ) : product.featured ? (
          <span className="absolute left-3 top-3 bg-[#79583e] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            Featured
          </span>
        ) : null}

      </Link>

      {/* ================= PRODUCT INFORMATION ================= */}

      <div className="pt-5">

        {/* Category */}

        <Link
          href={`/category/${product.category}`}
          className="text-[11px] font-medium uppercase tracking-widest text-muted hover:text-primary"
        >
          {categoryName}
        </Link>

        {/* Product Name */}

        <Link href={`/category/${product.category}`}>
          <h3 className="mt-2 font-sans text-sm font-medium hover:text-primary md:text-lg">
            {product.name}
          </h3>
        </Link>

        {/* Product Material */}

        <p className="mt-2 text-xs text-muted">
          {product.material}
        </p>

        {/* Product Description */}

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
          {product.description}
        </p>

        {/* ================= PRODUCT PRICE ================= */}

        <div className="mt-3 flex flex-wrap items-center gap-2">

          {typeof product.price === "number" ? (
            <>
              <span className="text-sm font-semibold md:text-base">
                {formatPrice(product.price)}
              </span>

              {discount > 0 &&
                typeof product.originalPrice === "number" && (
                  <span className="text-xs text-muted line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}

              {discount > 0 && (
                <span className="text-xs font-medium text-green-700">
                  {discount}% OFF
                </span>
              )}
            </>
          ) : (
            <span className="text-sm font-medium text-primary">
              Pricing Available on Enquiry
            </span>
          )}

        </div>

        {/* ================= VIEW COLLECTION ================= */}

        <Link
          href={`/category/${product.category}`}
          className="mt-5 flex items-center justify-between border-b border-border pb-3 text-xs font-medium transition-colors hover:border-primary hover:text-primary md:text-sm"
        >
          View Collection

          <ArrowUpRight size={16} />
        </Link>

        {/* ================= ENQUIRE NOW ================= */}

        <Link
          href={enquiryUrl}
          className="mt-4 flex w-full items-center justify-center gap-2 bg-[#79583e] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
        >
          <MessageCircle size={17} />

          Enquire Now
        </Link>

      </div>
    </article>
  );
}