export interface HomeDecorCategory {
    id: number;
    name: string;
    slug: string;
    image: string;
  }
  
  export interface HomeDecorProduct {
    id: number;
    name: string;
    slug: string;
    category: string;
    material: string;
    description: string;
    image: string;
    featured: boolean;
  }
  
  export const homeDecorCategories: HomeDecorCategory[] = [
    {
      id: 1,
      name: "Vases & Accents",
      slug: "vases-accents",
      image:
        "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=85",
    },
    {
      id: 2,
      name: "Mirrors",
      slug: "mirrors",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=85",
    },
    {
      id: 3,
      name: "Lighting",
      slug: "lighting",
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=85",
    },
    {
      id: 4,
      name: "Wall Art",
      slug: "wall-art",
      image:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=85",
    },
    {
      id: 5,
      name: "Rugs & Textiles",
      slug: "rugs-textiles",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85",
    },
    {
      id: 6,
      name: "Planters",
      slug: "planters",
      image:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=85",
    },
  ];
  
  export const homeDecorProducts: HomeDecorProduct[] = [
    {
      id: 601,
      name: "Aurora Ceramic Vase",
      slug: "aurora-ceramic-vase",
      category: "vases-accents",
      material: "Textured Ceramic",
      description:
        "An elegant ceramic vase featuring a timeless silhouette and a beautiful textured finish, perfect for console tables and shelves.",
      image:
        "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900&q=85",
      featured: true,
    },
    {
      id: 602,
      name: "Nordic Round Mirror",
      slug: "nordic-round-mirror",
      category: "mirrors",
      material: "Wooden Frame & Glass",
      description:
        "A beautifully framed decorative mirror designed to bring light, depth and contemporary elegance into your interiors.",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85",
      featured: true,
    },
    {
      id: 603,
      name: "Luna Table Lamp",
      slug: "luna-table-lamp",
      category: "lighting",
      material: "Ceramic & Fabric",
      description:
        "A sophisticated table lamp that creates a warm and welcoming atmosphere in bedrooms, living rooms and reading corners.",
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85",
      featured: true,
    },
    {
      id: 604,
      name: "Willow Woven Rug",
      slug: "willow-woven-rug",
      category: "rugs-textiles",
      material: "Natural Jute",
      description:
        "A beautifully woven rug that introduces natural texture, warmth and understated character into contemporary living spaces.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85",
      featured: true,
    },
    {
      id: 605,
      name: "Serenity Abstract Wall Art",
      slug: "serenity-abstract-wall-art",
      category: "wall-art",
      material: "Canvas & Wooden Frame",
      description:
        "A contemporary abstract artwork featuring soft neutral tones that complement modern and minimalist interiors.",
      image:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900&q=85",
      featured: false,
    },
    {
      id: 606,
      name: "Olive Ceramic Planter",
      slug: "olive-ceramic-planter",
      category: "planters",
      material: "Ceramic",
      description:
        "A minimalist ceramic planter designed to bring natural greenery and a refreshing touch to indoor spaces.",
      image:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900&q=85",
      featured: false,
    },
    {
      id: 607,
      name: "Haven Decorative Vase",
      slug: "haven-decorative-vase",
      category: "vases-accents",
      material: "Ceramic",
      description:
        "A sculptural decorative vase that makes a beautiful statement on dining tables, sideboards and open shelves.",
      image:
        "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900&q=85",
      featured: false,
    },
    {
      id: 608,
      name: "Arlo Contemporary Floor Lamp",
      slug: "arlo-contemporary-floor-lamp",
      category: "lighting",
      material: "Metal & Fabric",
      description:
        "A contemporary lighting accent designed to complement lounge chairs, sofas and cosy reading spaces.",
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85",
      featured: false,
    },
    {
      id: 609,
      name: "Meadow Cushion Collection",
      slug: "meadow-cushion-collection",
      category: "rugs-textiles",
      material: "Cotton Fabric",
      description:
        "A collection of soft decorative cushions designed to add texture, comfort and personality to sofas and beds.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85",
      featured: false,
    },
    {
      id: 610,
      name: "Terra Indoor Planter",
      slug: "terra-indoor-planter",
      category: "planters",
      material: "Terracotta",
      description:
        "An earthy decorative planter that introduces natural colours and organic textures into your home.",
      image:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900&q=85",
      featured: false,
    },
    {
      id: 611,
      name: "Eden Framed Wall Art",
      slug: "eden-framed-wall-art",
      category: "wall-art",
      material: "Canvas & Wood",
      description:
        "A refined framed artwork designed to create visual interest and character on otherwise simple walls.",
      image:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900&q=85",
      featured: false,
    },
    {
      id: 612,
      name: "Opal Decorative Wall Mirror",
      slug: "opal-decorative-wall-mirror",
      category: "mirrors",
      material: "Metal Frame & Glass",
      description:
        "An elegant decorative mirror that complements entryways, bedrooms and sophisticated living spaces.",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85",
      featured: false,
    },
  ];