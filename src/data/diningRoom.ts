export interface DiningRoomCategory {
    id: number;
    name: string;
    slug: string;
    image: string;
  }
  
  export interface DiningRoomProduct {
    id: number;
    name: string;
    slug: string;
    category: string;
    material: string;
    description: string;
    image: string;
    featured: boolean;
  }
  
  export const diningRoomCategories: DiningRoomCategory[] = [
    {
      id: 1,
      name: "4-Seater Sets",
      slug: "4-seater",
      image:
        "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=85",
    },
    {
      id: 2,
      name: "6-Seater Sets",
      slug: "6-seater",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=85",
    },
    {
      id: 3,
      name: "8-Seater Sets",
      slug: "8-seater",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85",
    },
    {
      id: 4,
      name: "Dining Tables",
      slug: "dining-tables",
      image:
        "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&q=85",
    },
    {
      id: 5,
      name: "Dining Chairs",
      slug: "dining-chairs",
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=85",
    },
    {
      id: 6,
      name: "Crockery Units",
      slug: "crockery-units",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=85",
    },
  ];
  
  export const diningRoomProducts: DiningRoomProduct[] = [
    {
      id: 201,
      name: "Nordic 4-Seater Dining Set",
      slug: "nordic-4-seater-dining-set",
      category: "4-seater",
      material: "Natural Wood Finish",
      description:
        "A compact and elegant dining set designed for everyday family meals and contemporary homes.",
      image:
        "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900&q=85",
      featured: true,
    },
    {
      id: 202,
      name: "Haven 6-Seater Dining Set",
      slug: "haven-6-seater-dining-set",
      category: "6-seater",
      material: "Wood & Fabric Upholstery",
      description:
        "A spacious dining set with comfortable seating and timeless proportions for memorable family gatherings.",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85",
      featured: true,
    },
    {
      id: 203,
      name: "Royal 8-Seater Dining Set",
      slug: "royal-8-seater-dining-set",
      category: "8-seater",
      material: "Solid Wood",
      description:
        "A generously sized dining set designed for celebrations, dinner parties and larger families.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85",
      featured: true,
    },
    {
      id: 204,
      name: "Aurora Marble Dining Table",
      slug: "aurora-marble-dining-table",
      category: "dining-tables",
      material: "Marble & Wood",
      description:
        "A sophisticated dining table combining elegant surfaces with a contemporary furniture design.",
      image:
        "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=900&q=85",
      featured: true,
    },
    {
      id: 205,
      name: "Oliver Dining Chair",
      slug: "oliver-dining-chair",
      category: "dining-chairs",
      material: "Wood & Fabric",
      description:
        "A beautifully designed dining chair with comfortable seating and a refined contemporary appearance.",
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=900&q=85",
      featured: false,
    },
    {
      id: 206,
      name: "Oxford Crockery Cabinet",
      slug: "oxford-crockery-cabinet",
      category: "crockery-units",
      material: "Wooden Finish",
      description:
        "A practical and elegant storage cabinet for organising dinnerware, glassware and dining essentials.",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85",
      featured: false,
    },
    {
      id: 207,
      name: "Willow Round Dining Table",
      slug: "willow-round-dining-table",
      category: "dining-tables",
      material: "Natural Wood",
      description:
        "A versatile dining table designed to create a welcoming and intimate dining experience.",
      image:
        "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=85",
      featured: false,
    },
    {
      id: 208,
      name: "Luna Contemporary Dining Chair",
      slug: "luna-contemporary-dining-chair",
      category: "dining-chairs",
      material: "Premium Fabric Upholstery",
      description:
        "An elegant dining chair combining soft textures, comfortable seating and modern styling.",
      image:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=85",
      featured: false,
    },
  ];