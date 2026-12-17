import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "../../components/ui/Container";
import SectionHeading from "../../components/ui/SectionHeading";

const rooms = [
  {
    name: "Living Room",
    href: "/category/sofas",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85",
  },
  {
    name: "Bedroom",
    href: "/category/beds",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=85",
  },
  {
    name: "Dining Room",
    href: "/category/dining",
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&q=85",
  },
  {
    name: "Home Office",
    href: "/category/study-office",
    image:
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=1200&q=85",
  },
];

export default function ShopByRoom() {
  return (
    <section className="section-padding bg-secondary/50">
      <Container>
        <SectionHeading
          eyebrow="Spaces to Inspire"
          title="Shop by Room"
          description="Create a space that feels uniquely yours."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {rooms.map((room) => (
            <Link
              key={room.name}
              href={room.href}
              className="group relative aspect-[16/10] overflow-hidden"
            >
              <Image
                src={room.image}
                alt={room.name}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />

              <div className="absolute bottom-0 flex w-full items-end justify-between p-6 text-white md:p-8">
                <div>
                  <p className="mb-2 text-xs uppercase tracking-widest">
                    Explore Collection
                  </p>

                  <h3 className="text-2xl md:text-3xl">
                    {room.name}
                  </h3>
                </div>

                <ArrowUpRight size={26} />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}