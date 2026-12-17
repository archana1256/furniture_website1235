import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-primary px-4 py-2.5 text-white">
      <Link
        href="/products"
        className="flex items-center justify-center gap-2 text-center text-xs tracking-wide"
      >
        Discover timeless furniture for every space
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  );
}