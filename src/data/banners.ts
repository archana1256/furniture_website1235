export interface Banner {
  id: number;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  buttonText: string;
  buttonLink: string;
}

export const banners: Banner[] = [
  {
    id: 1,
    eyebrow: "THE ART OF BEAUTIFUL LIVING",
    title: "Beautiful Furniture. Timeless Living.",
    description:
      "Discover thoughtfully designed furniture that brings comfort, warmth and character to your home.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=90",
    buttonText: "Explore Collection",
    buttonLink: "/products",
  },
  {
    id: 2,
    eyebrow: "DESIGNED FOR COMFORT",
    title: "Your Home. Your Comfort.",
    description:
      "Transform your bedroom into a peaceful retreat with our beautifully crafted furniture.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1920&q=90",
    buttonText: "Explore Bedroom",
    buttonLink: "/category/beds",
  },
  {
    id: 3,
    eyebrow: "MADE FOR EVERY MOMENT",
    title: "Gather Around Something Beautiful.",
    description:
      "Create unforgettable moments with elegant dining furniture designed for everyday living.",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1920&q=90",
    buttonText: "Explore Dining",
    buttonLink: "/category/dining",
  },
];