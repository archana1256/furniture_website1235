import type { Category } from "../types/category";

export const categories: Category[] = [
  {
    id: 1,
    name: "Sofas & Seating",
    slug: "sofas",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=85",
    description:
      "Discover comfortable and stylish sofas designed to transform your living space.",
  },
  {
    id: 2,
    name: "Beds",
    slug: "beds",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=85",
    description:
      "Explore beautifully designed beds that combine exceptional comfort with timeless elegance.",
  },
  {
    id: 3,
    name: "Dining",
    slug: "dining",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=85",
    description:
      "Create memorable moments with elegant dining tables, chairs and dining sets.",
  },
  {
    id: 4,
    name: "Chairs",
    slug: "chairs",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=85",
    description:
      "Discover accent chairs, lounge chairs and comfortable seating for every space.",
  },
  {
    id: 5,
    name: "Tables",
    slug: "tables",
    image:
      "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=85",
    description:
      "Explore beautifully crafted coffee tables, side tables and console tables.",
  },
  {
    id: 6,
    name: "Storage",
    slug: "storage",
    image:
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=85",
    description:
      "Organize your home with stylish wardrobes, cabinets, bookshelves and storage solutions.",
  },
  {
    id: 7,
    name: "Study & Office",
    slug: "study-office",
    image:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=85",
    description:
      "Create a productive workspace with functional study tables, desks and office furniture.",
  },
  {
    id: 8,
    name: "Home Decor",
    slug: "home-decor",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&q=85",
    description:
      "Add character to your home with thoughtfully selected decorative accessories.",
  },
];

export function getCategoryBySlug(
  slug: string
): Category | undefined {
  return categories.find(
    (category) => category.slug === slug
  );
}