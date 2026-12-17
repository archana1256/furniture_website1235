"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const searchQuery = query.trim();

    if (!searchQuery) return;

    router.push(
      `/search?q=${encodeURIComponent(searchQuery)}`
    );
  }

  return (
    <form
      onSubmit={handleSearch}
      role="search"
      className="relative flex w-full items-center overflow-hidden rounded-sm border border-[#ddd6cd] bg-[#f8f6f2] focus-within:border-[#79583e]"
    >
     <input
  type="search"
  name="q"
  autoComplete="off"
  value={query}
  onChange={(event) => setQuery(event.target.value)}
  placeholder="Search for sofas, beds, chairs and more..."
  aria-label="Search furniture"
  className="w-full bg-transparent py-3 pl-4 pr-10 text-sm text-[#262521] outline-none placeholder:text-[#99918a]"
/>

      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Clear search"
          className="absolute right-14 text-[#77716a] hover:text-[#79583e]"
        >
          <X size={17} />
        </button>
      )}

      <button
        type="submit"
        aria-label="Search"
        className="flex shrink-0 cursor-pointer items-center justify-center bg-[#79583e] px-4 py-3 text-white transition-colors hover:bg-[#5e412c]"
      >
        <Search size={21} />
      </button>
    </form>
  );
}