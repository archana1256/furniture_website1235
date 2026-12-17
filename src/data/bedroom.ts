export interface BedroomCategory {
    id: number;
    name: string;
    slug: string;
    image: string;
  }
  
  export interface BedroomProduct {
    id: number;
    name: string;
    slug: string;
    category: string;
    material: string;
    description: string;
    image: string;
    featured: boolean;
  }
  
  export const bedroomCategories: BedroomCategory[] = [
    {
      id: 1,
      name: "King Size Beds",
      slug: "king-size-beds",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=85",
    },
    {
      id: 2,
      name: "Queen Size Beds",
      slug: "queen-size-beds",
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=85",
    },
    {
      id: 3,
      name: "Wardrobes",
      slug: "wardrobes",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=85",
    },
    {
      id: 4,
      name: "Bedside Tables",
      slug: "bedside-tables",
      image:
        "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=800&q=85",
    },
    {
      id: 5,
      name: "Dressing Tables",
      slug: "dressing-tables",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=85",
    },
    {
      id: 6,
      name: "Chest of Drawers",
      slug: "chest-of-drawers",
      image:
        "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=85",
    },
  ];
  
  export const bedroomProducts: BedroomProduct[] = [
    {
      id: 101,
      name: "Serenity King Size Bed",
      slug: "serenity-king-size-bed",
      category: "king-size-beds",
      material: "Wood & Fabric Upholstery",
      description:
        "An elegant king size bed with a comfortable upholstered headboard and a timeless contemporary design.",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=85",
      featured: true,
    },
    {
      id: 102,
      name: "Nordic Queen Size Bed",
      slug: "nordic-queen-size-bed",
      category: "queen-size-beds",
      material: "Natural Wood Finish",
      description:
        "A beautifully proportioned queen size bed inspired by Scandinavian simplicity and everyday comfort.",
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900&q=85",
      featured: true,
    },
    {
      id: 103,
      name: "Haven Wardrobe",
      slug: "haven-wardrobe",
      category: "wardrobes",
      material: "Engineered Wood",
      description:
        "A spacious wardrobe designed to keep your clothing and everyday essentials neatly organised.",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85",
      featured: true,
    },
    {
      id: 104,
      name: "Arlo Bedside Table",
      slug: "arlo-bedside-table",
      category: "bedside-tables",
      material: "Natural Wood Finish",
      description:
        "A compact bedside companion with a clean design for your nighttime essentials.",
      image:
        "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=85",
      featured: false,
    },
    {
      id: 105,
      name: "Aurora Dressing Table",
      slug: "aurora-dressing-table",
      category: "dressing-tables",
      material: "Wood & Glass",
      description:
        "An elegant dressing table designed to bring functionality and sophistication to your daily routine.",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85",
      featured: false,
    },
    {
      id: 106,
      name: "Oxford Chest of Drawers",
      slug: "oxford-chest-of-drawers",
      category: "chest-of-drawers",
      material: "Wooden Finish",
      description:
        "A practical storage solution with a timeless design that complements contemporary bedrooms.",
      image:
        "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=900&q=85",
      featured: false,
    },
    {
      id: 107,
      name: "Luna Premium King Bed",
      slug: "luna-premium-king-bed",
      category: "king-size-beds",
      material: "Fabric Upholstery",
      description:
        "A sophisticated king size bed with soft textures and generous proportions for relaxed living.",
      image:
        "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900&q=85",
      featured: true,
    },
    {
      id: 108,
      name: "Willow Queen Bed",
      slug: "willow-queen-bed",
      category: "queen-size-beds",
      material: "Wooden Finish",
      description:
        "A warm and inviting queen size bed designed for modern homes and peaceful evenings.",
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=85",
      featured: false,
    },
  ];