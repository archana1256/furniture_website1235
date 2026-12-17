export interface ChairCategory {
    id: number;
    name: string;
    slug: string;
    image: string;
  }
  
  export interface ChairProduct {
    id: number;
    name: string;
    slug: string;
    category: string;
    material: string;
    description: string;
    image: string;
    featured: boolean;
  }
  
  export const chairCategories: ChairCategory[] = [
    {
      id: 1,
      name: "Accent Chairs",
      slug: "accent-chairs",
      image:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=85",
    },
    {
      id: 2,
      name: "Dining Chairs",
      slug: "dining-chairs",
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=85",
    },
    {
      id: 3,
      name: "Lounge Chairs",
      slug: "lounge-chairs",
      image:
        "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=800&q=85",
    },
    {
      id: 4,
      name: "Office Chairs",
      slug: "office-chairs",
      image:
        "https://images.unsplash.com/photo-1505843490701-5be5d0b1b4f2?w=800&q=85",
    },
    {
      id: 5,
      name: "Recliners",
      slug: "recliners",
      image:
        "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=800&q=85",
    },
    {
      id: 6,
      name: "Rocking Chairs",
      slug: "rocking-chairs",
      image:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=85",
    },
  ];
  
  export const chairProducts: ChairProduct[] = [
    {
      id: 301,
      name: "Aurora Accent Chair",
      slug: "aurora-accent-chair",
      category: "accent-chairs",
      material: "Premium Fabric Upholstery",
      description:
        "An elegant accent chair featuring soft upholstery and a contemporary silhouette, perfect for adding character to your living space.",
      image:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=85",
      featured: true,
    },
    {
      id: 302,
      name: "Nordic Dining Chair",
      slug: "nordic-dining-chair",
      category: "dining-chairs",
      material: "Natural Wood Finish",
      description:
        "A Scandinavian-inspired dining chair combining minimalist design with everyday functionality.",
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=900&q=85",
      featured: true,
    },
    {
      id: 303,
      name: "Haven Lounge Chair",
      slug: "haven-lounge-chair",
      category: "lounge-chairs",
      material: "Wood & Leather",
      description:
        "A beautifully designed lounge chair with generous seating and a refined appearance for relaxing moments.",
      image:
        "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=900&q=85",
      featured: true,
    },
    {
      id: 304,
      name: "Executive Office Chair",
      slug: "executive-office-chair",
      category: "office-chairs",
      material: "Breathable Mesh",
      description:
        "A contemporary office chair designed to provide comfortable seating throughout your working day.",
      image:
        "https://images.unsplash.com/photo-1505843490701-5be5d0b1b4f2?w=900&q=85",
      featured: true,
    },
    {
      id: 305,
      name: "Serenity Comfort Recliner",
      slug: "serenity-comfort-recliner",
      category: "recliners",
      material: "Soft Fabric Upholstery",
      description:
        "A generously cushioned recliner designed for unwinding after a long day.",
      image:
        "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=900&q=85",
      featured: false,
    },
    {
      id: 306,
      name: "Willow Rocking Chair",
      slug: "willow-rocking-chair",
      category: "rocking-chairs",
      material: "Wood & Fabric",
      description:
        "A timeless rocking chair that brings a sense of warmth and relaxation to your favourite corner.",
      image:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=85",
      featured: false,
    },
    {
      id: 307,
      name: "Oliver Wooden Chair",
      slug: "oliver-wooden-chair",
      category: "dining-chairs",
      material: "Wooden Finish",
      description:
        "A versatile wooden chair with clean lines and a timeless appearance suitable for modern dining spaces.",
      image:
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=900&q=85",
      featured: false,
    },
    {
      id: 308,
      name: "Luna Contemporary Armchair",
      slug: "luna-contemporary-armchair",
      category: "accent-chairs",
      material: "Fabric Upholstery",
      description:
        "A sophisticated armchair combining soft textures and elegant proportions for contemporary interiors.",
      image:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=85",
      featured: false,
    },
  ];