"use client";
import SearchBar from "./SearchBar";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Search,
  Menu,
  Phone,
  ChevronDown,
} from "lucide-react";
import { navigation } from "../../data/navigation";
import MobileMenu from "./MobileMenu";
import MegaMenu from "./MegaMenu";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setMegaOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <div className="site-container flex items-center justify-between gap-5 py-5">
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
          className="lg:hidden"
        >
          <Menu size={25} />
        </button>

        <Link href="/" className="shrink-0">
          <span className="font-serif text-2xl font-bold tracking-tight text-primary md:text-4xl">
            FurniSpace.
          </span>
        </Link>

        <form
          action="/search"
          method="get"
          className="hidden w-full max-w-xl items-center border border-border bg-background md:flex"
        >
          <input
            type="search"
            name="q"
            aria-label="Search furniture"
            placeholder="Search for sofas, beds, chairs..."
            className="w-full bg-transparent px-5 py-3 text-sm outline-none"
          />

          <button
            type="submit"
            aria-label="Search"
            className="px-4 text-primary"
          >
            <Search size={20} />
          </button>
        </form>

        <div className="flex shrink-0 items-center gap-5">
          <Link
            href="/search"
            aria-label="Search furniture"
            className="md:hidden"
          >
            <Search size={23} />
          </Link>

          <Link
            href="/contact"
            className="flex items-center gap-2 text-sm font-medium hover:text-primary"
          >
            <Phone size={20} />
            <span className="hidden lg:block">Contact Us</span>
          </Link>
        </div>
      </div>

      <div className="relative hidden border-t border-border lg:block">
        <nav className="site-container flex items-center justify-between gap-4">
          <button
            onClick={() => setMegaOpen(!megaOpen)}
            aria-expanded={megaOpen}
            className="flex items-center gap-2 py-4 text-sm font-semibold text-primary"
          >
            All Categories
            <ChevronDown
              size={15}
              className={megaOpen ? "rotate-180" : ""}
            />
          </button>

          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMegaOpen(false)}
              className="whitespace-nowrap py-4 text-xs font-medium hover:text-primary xl:text-sm"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {megaOpen && (
          <div onClick={() => setMegaOpen(false)}>
            <MegaMenu />
          </div>
        )}
      </div>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}