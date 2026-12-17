export interface Product {
    id: number;
    name: string;
    slug: string;
    category: string;
    subcategory: string;
    collection: string;
    material: string;
    description: string;
    image: string;
    featured: boolean;
  
    // Optional pricing properties
    price?: number;
    originalPrice?: number;
  
    // Optional product labels
    isBestSeller?: boolean;
    isNewArrival?: boolean;
  }