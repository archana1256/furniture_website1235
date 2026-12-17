"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navigation } from "../../data/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
}: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      <button
        aria-label="Close navigation"
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />

      <aside
        aria-label="Mobile navigation"
        className="relative h-full w-[85%] max-w-sm overflow-y-auto bg-background p-6"
      >
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            onClick={onClose}
            className="font-serif text-2xl font-bold text-primary"
          >
            FurniSpace.
          </Link>

          <button
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className="border-b border-border py-4 text-sm hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>
    </div>
  );
}