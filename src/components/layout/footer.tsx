import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { categories } from "../../data/categories";
import { business } from "../../data/business";

export default function Footer() {
  return (
    <footer className="bg-[#262521] text-white">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Information */}
          <div>
            <Link
              href="/"
              className="font-serif text-4xl font-bold"
            >
              FurniSpace.
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-white/65">
              Thoughtfully designed furniture for beautiful
              homes. Discover timeless collections that
              bring comfort and elegance to every space.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 font-sans text-sm font-semibold uppercase tracking-wider">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-sm text-white/65">
              <Link href="/" className="hover:text-white">
                Home
              </Link>

              <Link
                href="/products"
                className="hover:text-white"
              >
                All Furniture
              </Link>

              <Link
                href="/about"
                className="hover:text-white"
              >
                About Us
              </Link>

              <Link
                href="/contact"
                className="hover:text-white"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Furniture Categories */}
          <div>
            <h3 className="mb-6 font-sans text-sm font-semibold uppercase tracking-wider">
              Collections
            </h3>

            <div className="flex flex-col gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="text-sm text-white/65 hover:text-white"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 font-sans text-sm font-semibold uppercase tracking-wider">
              Get in Touch
            </h3>

            <div className="space-y-5 text-sm text-white/65">
              {business.phone && (
                <a
                  href={`tel:${business.phone}`}
                  className="flex items-center gap-3 hover:text-white"
                >
                  <Phone size={18} />
                  {business.phone}
                </a>
              )}

              {business.email && (
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center gap-3 hover:text-white"
                >
                  <Mail size={18} />
                  {business.email}
                </a>
              )}

              {business.address && (
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="shrink-0" />
                  <p>{business.address}</p>
                </div>
              )}

              <p className="leading-relaxed">
                Have questions about our furniture?
                Get in touch with our team.
              </p>

              <Link
                href="/contact"
                className="inline-block border-b border-white/50 pb-1 text-white"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 py-6 text-xs text-white/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} FurniSpace.
            All rights reserved.
          </p>

          <p>Designed for beautiful living.</p>
        </div>
      </div>
    </footer>
  );
}