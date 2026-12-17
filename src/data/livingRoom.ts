export interface LivingRoomCategory {
    id: number;
    name: string;
    slug: string;
    image: string;
  }
  
  export interface LivingRoomProduct {
    id: number;
    name: string;
    slug: string;
    category: string;
    material: string;
    description: string;
    image: string;
    featured: boolean;
  }
  
  export const livingRoomCategories: LivingRoomCategory[] = [
    {
      id: 1,
      name: "Sofas",
      slug: "sofas",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=85",
    },
    {
      id: 2,
      name: "Coffee Tables",
      slug: "coffee-tables",
      image:
        "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=85",
    },
    {
      id: 3,
      name: "Accent Chairs",
      slug: "accent-chairs",
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=85",
    },
    {
      id: 4,
      name: "TV Units",
      slug: "tv-units",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=85",
    },
    {
      id: 5,
      name: "Side Tables",
      slug: "side-tables",
      image:
        "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=800&q=85",
    },
    {
      id: 6,
      name: "Bookshelves",
      slug: "bookshelves",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=85",
    },
  ];
  
  export const livingRoomProducts: LivingRoomProduct[] = [
    {
      id: 1,
      name: "Oslo 3-Seater Sofa",
      slug: "oslo-3-seater-sofa",
      category: "sofas",
      material: "Premium Fabric",
      description:
        "A contemporary sofa designed for relaxed everyday living.",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85",
      featured: true,
    },
    {
      id: 2,
      name: "Luna Contemporary Sofa",
      slug: "luna-contemporary-sofa",
      category: "sofas",
      material: "Fabric Upholstery",
      description:
        "Soft textures and elegant proportions for modern interiors.",
      image:
        "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=900&q=85",
      featured: true,
    },
    {
      id: 3,
      name: "Nordic Coffee Table",
      slug: "nordic-coffee-table",
      category: "coffee-tables",
      material: "Wooden Finish",
      description:
        "A timeless centerpiece for your living room.",
      image:
        "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=900&q=85",
      featured: true,
    },
    {
      id: 4,
      name: "Oliver Accent Chair",
      slug: "oliver-accent-chair",
      category: "accent-chairs",
      material: "Wood & Fabric",
      description:
        "An elegant accent chair for comfortable seating.",
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=900&q=85",
      featured: false,
    },
    {
      id: 5,
      name: "Haven Media Console",
      slug: "haven-media-console",
      category: "tv-units",
      material: "Wooden Finish",
      description:
        "A functional media unit with a minimalist appearance.",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85",
      featured: false,
    },
    {
      id: 6,
      name: "Arlo Side Table",
      slug: "arlo-side-table",
      category: "side-tables",
      material: "Wood",
      description:
        "A compact companion for your favourite seating space.",
      image:
        "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=85",
      featured: false,
    },
    {
      id: 7,
      name: "Oxford Bookshelf",
      slug: "oxford-bookshelf",
      category: "bookshelves",
      material: "Wooden Finish",
      description:
        "Beautiful storage for books and decorative accessories.",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=85",
      featured: false,
    },
  ];