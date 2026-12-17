import {
    ShieldCheck,
    Armchair,
    Ruler,
    Headphones,
  } from "lucide-react";
  
  const features = [
    {
      icon: ShieldCheck,
      title: "Quality Materials",
      description:
        "Discover furniture with carefully selected materials and thoughtful finishes.",
    },
    {
      icon: Armchair,
      title: "Timeless Designs",
      description:
        "Beautiful furniture that complements both modern and traditional interiors.",
    },
    {
      icon: Ruler,
      title: "Functional Furniture",
      description:
        "Practical designs that make the most of your everyday living spaces.",
    },
    {
      icon: Headphones,
      title: "Personal Assistance",
      description:
        "Connect with our team for help choosing the right furniture for your home.",
    },
  ];
  
  export default function WhyChooseUs() {
    return (
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-12">
  
          {/* Section Heading */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#79583e]">
              The FurniSpace Difference
            </p>
  
            <h2 className="font-serif text-3xl text-[#262521] md:text-5xl">
              Why Choose Us?
            </h2>
          </div>
  
          {/* Features */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
  
            {features.map((feature) => {
              const Icon = feature.icon;
  
              return (
                <div
                  key={feature.title}
                  className="flex flex-col items-center px-5 text-center"
                >
                  <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f1ebe3] text-[#79583e]">
                    <Icon size={34} strokeWidth={1.3} />
                  </div>
  
                  <h3 className="font-serif text-xl text-[#262521]">
                    {feature.title}
                  </h3>
  
                  <p className="mt-3 max-w-xs text-sm leading-6 text-[#77716a]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
  
          </div>
        </div>
      </section>
    );
  }