import { ArrowRight } from "lucide-react";

import { products } from "../../data/products";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProductGrid from "../product/ProductGrid";
import Button from "../ui/Button";

export default function NewArrivals() {
  // Get actual new arrivals if available

  const newArrivals = products
    .filter((product) => product.isNewArrival)
    .slice(0, 4);

  // Select products from different collections

  const curatedProducts = [
    "beds",
    "dining",
    "study-office",
    "home-decor",
  ]
    .map((category) =>
      products.find(
        (product) =>
          product.category === category &&
          product.featured
      )
    )
    .filter(
      (product): product is NonNullable<typeof product> =>
        product !== undefined
    );

  // Use curated products if new arrivals are unavailable

  const hasNewArrivals = newArrivals.length > 0;

  const displayProducts = hasNewArrivals
    ? newArrivals
    : curatedProducts;

  if (displayProducts.length === 0) {
    return null;
  }

  return (
    <section className="section-padding">
      <Container>

        {/* Section Heading */}

        <SectionHeading
          eyebrow={
            hasNewArrivals
              ? "Something New"
              : "Inspired Living"
          }
          title={
            hasNewArrivals
              ? "Discover Our New Arrivals"
              : "Discover More Beautiful Designs"
          }
          description="Fresh perspectives, beautiful textures and contemporary designs for your everyday spaces."
        />

        {/* Product Grid */}

        <ProductGrid products={displayProducts} />

        {/* Explore Collection Button */}

        <div className="mt-10 text-center">
          <Button href="/products" variant="outline">
            View All Collections
            <ArrowRight size={17} />
          </Button>
        </div>

      </Container>
    </section>
  );
}