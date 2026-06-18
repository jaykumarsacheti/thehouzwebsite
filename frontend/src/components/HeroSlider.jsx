import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { RESTAURANTS } from "@/data/restaurants";

const AUTO_MS = 5500;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = RESTAURANTS;

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, AUTO_MS);
    return () => clearTimeout(t);
  }, [index, paused, next]);

  return (
    <section
      data-testid="hero-slider"
      className="relative h-screen w-full overflow-hidden bg-[#0A0A0A]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.slug}
          aria-hidden={i !== index}
          data-testid={`hero-slide-${s.slug}`}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className={`absolute inset-0 bg-center bg-cover ${i === index ? "hero-zoom" : ""}`}
            style={{ backgroundImage: `url(${s.hero})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/45 to-[#0A0A0A]/70" />

          <div className="relative h-full w-full flex flex-col items-center justify-center text-center px-6">
            <p
              className={`text-[10px] md:text-xs uppercase tracking-[0.5em] text-[#D4AF37] mb-6 md:mb-8 transition-all duration-1000 ${
                i === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: i === index ? "300ms" : "0ms" }}
            >
              Houz Hospitality · Maharashtra
            </p>
            <h1
              className={`font-ethereal text-[#F5F1E8] tracking-[0.08em] uppercase leading-[0.95] text-4xl sm:text-6xl md:text-7xl lg:text-8xl transition-all duration-[1200ms] ${
                i === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: i === index ? "500ms" : "0ms" }}
            >
              <span className="text-[#D4AF37]">{s.name}</span>
            </h1>
            <p
              className={`mt-6 md:mt-8 text-sm md:text-base font-light tracking-[0.2em] uppercase text-[#F5F1E8]/75 transition-all duration-[1200ms] ${
                i === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: i === index ? "700ms" : "0ms" }}
            >
              {s.short}
            </p>

            <Link
              to={`/our-restaurants/${s.slug}`}
              data-testid={`hero-cta-${s.slug}`}
              className={`mt-10 md:mt-14 inline-block border border-[#D4AF37] text-[#D4AF37] px-8 py-3 uppercase tracking-[0.3em] text-[11px] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                i === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: i === index ? "900ms" : "0ms" }}
            >
              Discover
            </Link>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={prev}
        data-testid="hero-prev"
        aria-label="Previous slide"
        className="absolute left-1 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 text-[#D4AF37]/70 hover:text-[#D4AF37] transition-all duration-500 p-2 sm:p-3"
      >
        <ChevronLeft size={24} strokeWidth={1} className="sm:hidden" />
        <ChevronLeft size={28} strokeWidth={1} className="hidden sm:block" />
      </button>
      <button
        onClick={next}
        data-testid="hero-next"
        aria-label="Next slide"
        className="absolute right-1 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 text-[#D4AF37]/70 hover:text-[#D4AF37] transition-all duration-500 p-2 sm:p-3"
      >
        <ChevronRight size={24} strokeWidth={1} className="sm:hidden" />
        <ChevronRight size={28} strokeWidth={1} className="hidden sm:block" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 sm:bottom-10 md:bottom-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-3">
        {slides.map((s, i) => (
          <button
            key={s.slug}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            data-testid={`hero-dot-${i}`}
            className={`h-[1px] transition-all duration-700 ${
              i === index ? "w-10 bg-[#D4AF37]" : "w-5 bg-[#F5F1E8]/30 hover:bg-[#F5F1E8]/60"
            }`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-4 right-6 md:right-12 z-20 text-[10px] uppercase tracking-[0.4em] text-[#F5F1E8]/40 hidden md:block">
        {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
      </div>
    </section>
  );
}
