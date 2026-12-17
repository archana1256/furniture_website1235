import { ArrowRight } from "lucide-react";

import { getFeaturedProducts } from "../../data/products";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProductGrid from "../product/ProductGrid";
import Button from "../ui/Button";

export default function BestSellers() {
  const featuredProducts = getFeaturedProducts().slice(0, 4);

  if (featuredProducts.length === 0) {
    return null;
  }

  return (
    <section className="section-padding border-t border-border">
      <Container>

        {/* Section Heading */}

        <SectionHeading
          eyebrow="The Featured Collection"
          title="Explore Our Featured Furniture"
          description="Discover timeless designs that bring together comfort, functionality and beautiful craftsmanship."
        />

        {/* Featured Products */}

        <ProductGrid products={featuredProducts} />

        {/* Explore All Furniture Button */}

        <div className="mt-10 text-center">
          <Button href="/products" variant="outline">
            Explore All Furniture
            <ArrowRight size={17} />
          </Button>
        </div>

      </Container>
    </section>
  );
}