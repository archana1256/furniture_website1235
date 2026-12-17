import Image from "next/image";
import Link from "next/link";
import { categories } from "../../data/categories";

export default function MegaMenu() {
  return (
    <div className="absolute left-0 top-full z-50 w-full border-t border-border bg-white shadow-lg">
      <div className="site-container grid grid-cols-4 gap-6 py-8">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="group flex items-center gap-4"
          >
            <div className="relative h-20 w-24 shrink-0 overflow-hidden">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="96px"
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>

            <span className="text-sm font-medium group-hover:text-primary">
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}