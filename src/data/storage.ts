export interface StorageCategory {
    id: number;
    name: string;
    slug: string;
    image: string;
  }
  
  export interface StorageProduct {
    id: number;
    name: string;
    slug: string;
    category: string;
    material: string;
    description: string;
    image: string;
    featured: boolean;
  }
  
  export const storageCategories: StorageCategory[] = [
    {
      id: 1,
      name: "Wardrobes",
      slug: "wardrobes",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=85",
    },
    {
      id: 2,
      name: "Bookshelves",
      slug: "bookshelves",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=85",
    },
    {
      id: 3,
      name: "Shoe Racks",
      slug: "shoe-racks",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=85",
    },
    {
      id: 4,
      name: "Storage Cabinets",
      slug: "storage-cabinets",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=85",
    },
    {
      id: 5,
      name: "Chest of Drawers",
      slug: "chest-of-drawers",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=85",
    },
    {
      id: 6,
      name: "TV Units",
      slug: "tv-units",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85",
    },
  ];
  
  export const storageProducts: StorageProduct[] = [
    {
      id: 401,
      name: "Haven 3-Door Wardrobe",
      slug: "haven-3-door-wardrobe",
      category: "wardrobes",
      material: "Engineered Wood",
      description:
        "A spacious and elegant wardrobe with thoughtfully designed compartments for clothing, accessories and everyday essentials.",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85",
      featured: true,
    },
    {
      id: 402,
      name: "Oxford Bookshelf",
      slug: "oxford-storage-bookshelf",
      category: "bookshelves",
      material: "Natural Wood Finish",
      description:
        "A beautifully designed bookshelf offering generous space for your favourite books, decorative pieces and personal collections.",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=85",
      featured: true,
    },
    {
      id: 403,
      name: "Nordic Shoe Cabinet",
      slug: "nordic-shoe-cabinet",
      category: "shoe-racks",
      material: "Wooden Finish",
      description:
        "A compact and practical shoe storage solution designed to keep your entrance neat, welcoming and organised.",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85",
      featured: true,
    },
    {
      id: 404,
      name: "Aurora Storage Cabinet",
      slug: "aurora-storage-cabinet",
      category: "storage-cabinets",
      material: "Walnut Finish",
      description:
        "An elegant multipurpose storage cabinet combining contemporary aesthetics with practical everyday functionality.",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85",
      featured: true,
    },
    {
      id: 405,
      name: "Willow Chest of Drawers",
      slug: "willow-chest-of-drawers",
      category: "chest-of-drawers",
      material: "Natural Wood Finish",
      description:
        "A timeless chest of drawers designed to organise clothing, accessories and household essentials.",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85",
      featured: false,
    },
    {
      id: 406,
      name: "Luna Contemporary TV Unit",
      slug: "luna-contemporary-tv-unit",
      category: "tv-units",
      material: "Engineered Wood",
      description:
        "A contemporary entertainment unit offering dedicated storage for media devices, accessories and decorative objects.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85",
      featured: false,
    },
    {
      id: 407,
      name: "Oliver Compact Bookshelf",
      slug: "oliver-compact-bookshelf",
      category: "bookshelves",
      material: "Wooden Finish",
      description:
        "A versatile bookshelf with a compact footprint, ideal for bedrooms, living rooms and home offices.",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=85",
      featured: false,
    },
    {
      id: 408,
      name: "Serenity Sliding Door Wardrobe",
      slug: "serenity-sliding-door-wardrobe",
      category: "wardrobes",
      material: "Engineered Wood",
      description:
        "A modern sliding door wardrobe designed to maximise storage while making efficient use of bedroom space.",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85",
      featured: false,
    },
  ];