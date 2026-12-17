import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import SearchResults from "../../../components/product/SearchResults";
import ContactBanner from "../../../components/home/ContactBanner";

export const metadata: Metadata = {
  title: "Search Furniture | FurniSpace",
  description:
    "Search and discover furniture for your living room, bedroom, dining room, office and home.",
  robots: {
    index: false,
    follow: true,
  },
};

interface SearchPageProps {
  searchParams: Promise<{
    q?: string | string[];
  }>;
}

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const params = await searchParams;

  const query =
    typeof params.q === "string"
      ? params.q.trim()
      : "";

  return (
    <>
      {/* Breadcrumb */}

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
            Search
          </span>

        </div>
      </div>

      {/* Search Results */}

      <SearchResults query={query} />

      {/* Contact Banner */}

      <ContactBanner />
    </>
  );
}