export interface StudyOfficeCategory {
    id: number;
    name: string;
    slug: string;
    image: string;
  }
  
  export interface StudyOfficeProduct {
    id: number;
    name: string;
    slug: string;
    category: string;
    material: string;
    description: string;
    image: string;
    featured: boolean;
  }
  
  export const studyOfficeCategories: StudyOfficeCategory[] = [
    {
      id: 1,
      name: "Study Tables",
      slug: "study-tables",
      image:
        "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=85",
    },
    {
      id: 2,
      name: "Office Desks",
      slug: "office-desks",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=85",
    },
    {
      id: 3,
      name: "Office Chairs",
      slug: "office-chairs",
      image:
        "https://images.unsplash.com/photo-1505843490701-5be5d0b1b4f2?w=800&q=85",
    },
    {
      id: 4,
      name: "Bookshelves",
      slug: "bookshelves",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=85",
    },
    {
      id: 5,
      name: "Office Storage",
      slug: "office-storage",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=85",
    },
    {
      id: 6,
      name: "Conference Tables",
      slug: "conference-tables",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=85",
    },
  ];
  
  export const studyOfficeProducts: StudyOfficeProduct[] = [
    {
      id: 501,
      name: "Nordic Study Table",
      slug: "nordic-study-table",
      category: "study-tables",
      material: "Natural Wood Finish",
      description:
        "A minimalist study table designed to create a comfortable and organised environment for learning and everyday work.",
      image:
        "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=900&q=85",
      featured: true,
    },
    {
      id: 502,
      name: "Haven Executive Desk",
      slug: "haven-executive-desk",
      category: "office-desks",
      material: "Walnut Finish",
      description:
        "A sophisticated executive desk offering a spacious work surface and a refined appearance for professional workspaces.",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=85",
      featured: true,
    },
    {
      id: 503,
      name: "ErgoFlex Office Chair",
      slug: "ergoflex-office-chair",
      category: "office-chairs",
      material: "Breathable Mesh",
      description:
        "A contemporary office chair designed with everyday comfort and practical functionality in mind.",
      image:
        "https://images.unsplash.com/photo-1505843490701-5be5d0b1b4f2?w=900&q=85",
      featured: true,
    },
    {
      id: 504,
      name: "Oxford Office Bookshelf",
      slug: "oxford-office-bookshelf",
      category: "bookshelves",
      material: "Engineered Wood",
      description:
        "An elegant bookshelf offering generous storage for books, documents, decorative objects and office essentials.",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900&q=85",
      featured: true,
    },
    {
      id: 505,
      name: "Aurora Office Cabinet",
      slug: "aurora-office-cabinet",
      category: "office-storage",
      material: "Wooden Finish",
      description:
        "A practical storage cabinet designed to keep documents, stationery and everyday office accessories organised.",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85",
      featured: false,
    },
    {
      id: 506,
      name: "Summit Conference Table",
      slug: "summit-conference-table",
      category: "conference-tables",
      material: "Premium Wood Finish",
      description:
        "A spacious conference table designed for collaborative discussions, team meetings and professional environments.",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&q=85",
      featured: false,
    },
    {
      id: 507,
      name: "Willow Compact Study Desk",
      slug: "willow-compact-study-desk",
      category: "study-tables",
      material: "Engineered Wood",
      description:
        "A compact and versatile study desk ideal for students, small bedrooms and modern apartments.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=85",
      featured: false,
    },
    {
      id: 508,
      name: "Luna Home Office Desk",
      slug: "luna-home-office-desk",
      category: "office-desks",
      material: "Wood & Metal",
      description:
        "A contemporary home office desk combining clean lines, practical workspace and modern styling.",
      image:
        "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=900&q=85",
      featured: false,
    },
    {
      id: 509,
      name: "Oliver Professional Office Chair",
      slug: "oliver-professional-office-chair",
      category: "office-chairs",
      material: "Fabric Upholstery",
      description:
        "A comfortable professional office chair suitable for home offices, meeting rooms and everyday workspaces.",
      image:
        "https://images.unsplash.com/photo-1505843490701-5be5d0b1b4f2?w=900&q=85",
      featured: false,
    },
    {
      id: 510,
      name: "Atlas Document Storage Unit",
      slug: "atlas-document-storage-unit",
      category: "office-storage",
      material: "Engineered Wood",
      description:
        "A versatile office storage unit designed to organise files, folders and important workplace essentials.",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=900&q=85",
      featured: false,
    },
  ];