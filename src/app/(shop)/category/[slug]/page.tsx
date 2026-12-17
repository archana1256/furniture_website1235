import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Furniture Collection Components
import LivingRoom from "../../../../components/rooms/LivingRoom";
import Bedroom from "../../../../components/rooms/Bedroom";
import DiningRoom from "../../../../components/rooms/DiningRoom";
import Chairs from "../../../../components/rooms/Chairs";
import Storage from "../../../../components/rooms/Storage";
import StudyOffice from "../../../../components/rooms/StudyOffice";
import HomeDecor from "../../../../components/rooms/HomeDecor";

// Category Data
import { categories } from "../../../../data/categories";

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Collection Configuration
const collections = {
  sofas: {
    component: LivingRoom,
    title: "Living Room Furniture",
    description:
      "Explore sofas, coffee tables, accent chairs, TV units and beautiful living room furniture.",
  },

  beds: {
    component: Bedroom,
    title: "Bedroom Furniture",
    description:
      "Discover king size beds, queen size beds, wardrobes and premium bedroom furniture.",
  },

  dining: {
    component: DiningRoom,
    title: "Dining Room Furniture",
    description:
      "Explore dining tables, dining chairs, dining sets and crockery cabinets.",
  },

  chairs: {
    component: Chairs,
    title: "Chairs & Seating",
    description:
      "Discover accent chairs, office chairs, lounge chairs, recliners and rocking chairs.",
  },

  storage: {
    component: Storage,
    title: "Storage Furniture",
    description:
      "Explore wardrobes, bookshelves, shoe racks, cabinets and storage furniture.",
  },

  "study-office": {
    component: StudyOffice,
    title: "Study & Office Furniture",
    description:
      "Discover study tables, office desks, office chairs and workspace furniture.",
  },

  "home-decor": {
    component: HomeDecor,
    title: "Home Decor & Accessories",
    description:
      "Explore decorative vases, mirrors, lighting, wall art, rugs and indoor planters.",
  },
};

type CollectionSlug = keyof typeof collections;

// Check Whether Collection Exists
function isCollectionSlug(
  slug: string
): slug is CollectionSlug {
  return Object.prototype.hasOwnProperty.call(
    collections,
    slug
  );
}

// Generate Static Routes
export function generateStaticParams() {
  const slugs = new Set([
    ...Object.keys(collections),
    ...categories.map((category) => category.slug),
  ]);

  return Array.from(slugs).map((slug) => ({
    slug,
  }));
}

// Generate SEO Metadata
export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (isCollectionSlug(slug)) {
    const collection = collections[slug];

    return {
      title: `${collection.title} | FurniSpace`,
      description: collection.description,
    };
  }

  const category = categories.find(
    (item) => item.slug === slug
  );

  return {
    title: category
      ? `${category.name} | FurniSpace`
      : "Category Not Found | FurniSpace",

    description: category?.description,
  };
}

// Main Category Page
export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;

  // Render the corresponding furniture collection
  if (isCollectionSlug(slug)) {
    const CollectionComponent =
      collections[slug].component;

    return <CollectionComponent />;
  }

  // Find other categories
  const category = categories.find(
    (item) => item.slug === slug
  );

  // Invalid Category
  if (!category) {
    notFound();
  }

  // Fallback for categories not yet developed
  return (
    <section className="min-h-[60vh] bg-[#f8f6f2] px-5 py-24 text-center">

      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
        FurniSpace Collections
      </p>

      <h1 className="font-serif text-4xl text-[#262521] md:text-6xl">
        {category.name}
      </h1>

      <p className="mx-auto mt-5 max-w-xl leading-7 text-[#77716a]">
        {category.description}
      </p>

      <p className="mt-6 text-sm font-medium text-[#79583e]">
        Collection Coming Soon
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">

        <Link
          href="/"
          className="border border-[#79583e] px-7 py-4 text-sm font-medium text-[#79583e] transition-colors hover:bg-[#eae1d5]"
        >
          Back to Home
        </Link>

        <Link
          href="/contact"
          className="bg-[#79583e] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#5e412c]"
        >
          Contact Us
        </Link>

      </div>

    </section>
  );
}