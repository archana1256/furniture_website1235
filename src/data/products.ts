import type { Product } from "../types/product";

import { livingRoomProducts } from "./livingRoom";
import { bedroomProducts } from "./bedroom";
import { diningRoomProducts } from "./diningRoom";
import { chairProducts } from "./chairs";
import { storageProducts } from "./storage";
import { studyOfficeProducts } from "./studyOffice";
import { homeDecorProducts } from "./homeDecor";

// ==========================================
// CENTRAL PRODUCT COLLECTION
// ==========================================

export const products: Product[] = [
  ...livingRoomProducts.map((product) => ({
    ...product,
    subcategory: product.category,
    category: "sofas",
    collection: "Living Room",
  })),

  ...bedroomProducts.map((product) => ({
    ...product,
    subcategory: product.category,
    category: "beds",
    collection: "Bedroom",
  })),

  ...diningRoomProducts.map((product) => ({
    ...product,
    subcategory: product.category,
    category: "dining",
    collection: "Dining Room",
  })),

  ...chairProducts.map((product) => ({
    ...product,
    subcategory: product.category,
    category: "chairs",
    collection: "Chairs",
  })),

  ...storageProducts.map((product) => ({
    ...product,
    subcategory: product.category,
    category: "storage",
    collection: "Storage",
  })),

  ...studyOfficeProducts.map((product) => ({
    ...product,
    subcategory: product.category,
    category: "study-office",
    collection: "Study & Office",
  })),

  ...homeDecorProducts.map((product) => ({
    ...product,
    subcategory: product.category,
    category: "home-decor",
    collection: "Home Decor",
  })),
];

// ==========================================
// GET PRODUCT BY SLUG
// ==========================================

export function getProductBySlug(slug: string) {
  return products.find(
    (product) => product.slug === slug
  );
}

// ==========================================
// GET PRODUCTS BY CATEGORY
// ==========================================

export function getProductsByCategory(
  category: string
) {
  return products.filter(
    (product) => product.category === category
  );
}

// ==========================================
// GET FEATURED PRODUCTS
// ==========================================

export function getFeaturedProducts() {
  return products.filter(
    (product) => product.featured
  );
}

// ==========================================
// NORMALIZE SEARCH TEXT
// ==========================================

function normalizeText(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ==========================================
// SEARCH KEYWORD ALIASES
// ==========================================

const searchAliases: Record<string, string> = {
  sofas: "sofa",
  couches: "sofa",
  couch: "sofa",
  beds: "bed",
  chairs: "chair",
  tables: "table",
  wardrobes: "wardrobe",
  cabinets: "cabinet",
  shelves: "shelf",
  bookshelves: "bookshelf",
  desks: "desk",
  lamps: "lamp",
  mirrors: "mirror",
  rugs: "rug",
  vases: "vase",
  planters: "planter",
  wooden: "wood",
  cupboards: "wardrobe",
  cupboard: "wardrobe",
  recliners: "recliner",
  cushions: "cushion",
  drawers: "drawer",
};

function normalizeKeyword(keyword: string) {
  return searchAliases[keyword] || keyword;
}

// ==========================================
// SEARCH PRODUCTS
// ==========================================

export function searchProducts(query: string) {
  const search = normalizeText(query);

  // Prevent empty searches

  if (!search) {
    return [];
  }

  // Split search query into individual keywords

  const keywords = search
    .split(" ")
    .filter(Boolean)
    .map(normalizeKeyword);

  return products.filter((product) => {
    // Combine all searchable product information

    const searchableText = normalizeText(
      [
        product.name,
        product.slug,
        product.collection,
        product.category,
        product.subcategory,
        product.material,
        product.description,
        "furniture",
      ].join(" ")
    );

    const productKeywords = searchableText
      .split(" ")
      .map(normalizeKeyword)
      .join(" ");

    // Every search keyword must match

    return keywords.every((keyword) =>
      productKeywords.includes(keyword)
    );
  });
}