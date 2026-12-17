"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { banners } from "../../data/banners";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = banners.length;

  const nextSlide = () => {
    setCurrentSlide(
      (previous) => (previous + 1) % totalSlides
    );
  };

  const previousSlide = () => {
    setCurrentSlide(
      (previous) =>
        (previous - 1 + totalSlides) % totalSlides
    );
  };

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide(
        (previous) => (previous + 1) % totalSlides
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [totalSlides, isPaused]);

  return (
    <section
      className="relative h-[520px] w-full overflow-hidden bg-[#e8dfd4] md:h-[600px] lg:h-[650px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured furniture collections"
    >
      {/* Banner Images */}
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          aria-hidden={index !== currentSlide}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide
              ? "z-10 opacity-100"
              : "pointer-events-none z-0 opacity-0"
          }`}
        >
          <Image
            src={banner.image}
            alt={banner.title}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

          {/* Banner Content */}
          <div className="relative z-20 flex h-full items-center">
            <div className="mx-auto w-full max-w-[1600px] px-12 md:px-20 lg:px-28">
              <div className="max-w-[650px] text-white">

                <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-white/90 md:text-xs">
                  {banner.eyebrow}
                </p>

                <h1 className="font-serif text-4xl leading-[1.15] font-medium md:text-6xl lg:text-7xl">
                  {banner.title}
                </h1>

                <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/85 md:text-base">
                  {banner.description}
                </p>

                <Link
                  href={banner.buttonLink}
                  tabIndex={
                    index === currentSlide ? 0 : -1
                  }
                  className="group mt-8 inline-flex items-center gap-5 bg-white px-7 py-4 text-sm font-semibold text-[#332820] transition-colors hover:bg-[#79583e] hover:text-white"
                >
                  {banner.buttonText}

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Previous Button */}
      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous banner"
        className="absolute top-1/2 left-2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/10 text-white backdrop-blur-sm transition hover:bg-white hover:text-black md:left-6 md:h-12 md:w-12"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next banner"
        className="absolute top-1/2 right-2 z-30 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/10 text-white backdrop-blur-sm transition hover:bg-white hover:text-black md:right-6 md:h-12 md:w-12"
      >
        <ChevronRight size={24} />
      </button>

      {/* Pagination Indicators */}
      <div className="absolute bottom-7 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3">
        {banners.map((banner, index) => (
          <button
            key={banner.id}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-pressed={index === currentSlide}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? "w-9 bg-white"
                : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}

        <button
          type="button"
          onClick={() => setIsPaused((value) => !value)}
          className="ml-2 text-xs text-white"
          aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
        >
          {isPaused ? "Play" : "Pause"}
        </button>
      </div>
    </section>
  );
}