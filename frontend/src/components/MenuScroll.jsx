import { useEffect, useRef, useState } from "react";

/**
 * Vertical scrolling menu reader.
 * - Each menu image enters with a smooth fade + slide-up + slight scale
 * - Active image gets a gold hairline frame; inactive images dim
 * - On mobile/tablet: snap-y for tactile flicking
 */
export default function MenuScroll({ images = [] }) {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!images.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.55) {
            const idx = Number(entry.target.dataset.idx);
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { threshold: [0.55, 0.7, 0.9] }
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [images]);

  if (!images.length) {
    return (
      <p className="text-[#F5F1E8]/50 text-sm uppercase tracking-[0.3em]">
        Menu coming soon
      </p>
    );
  }

  return (
    <div className="relative" data-testid="menu-scroll">
      {/* Progress dots — desktop only */}
      <div className="hidden lg:flex flex-col items-center gap-3 absolute -left-12 top-1/2 -translate-y-1/2 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              itemRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
            aria-label={`Jump to menu page ${i + 1}`}
            data-testid={`menu-dot-${i}`}
            className={`block transition-all duration-700 ${
              i === activeIndex
                ? "w-[2px] h-10 bg-[#D4AF37]"
                : "w-[2px] h-5 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/60"
            }`}
          />
        ))}
      </div>

      {/* Page counter — top right */}
      <div className="hidden md:block absolute -top-12 right-0 text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]">
        <span data-testid="menu-page-current">{String(activeIndex + 1).padStart(2, "0")}</span>
        <span className="text-[#F5F1E8]/30 mx-2">/</span>
        <span>{String(images.length).padStart(2, "0")}</span>
      </div>

      {/* Mobile counter */}
      <div className="md:hidden text-center text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-6">
        {String(activeIndex + 1).padStart(2, "0")}
        <span className="text-[#F5F1E8]/30 mx-2">/</span>
        {String(images.length).padStart(2, "0")}
      </div>

      <div
        ref={containerRef}
        className="space-y-12 sm:space-y-16 md:space-y-20"
      >
        {images.map((src, i) => {
          const isActive = i === activeIndex;
          return (
            <div
              key={src + i}
              ref={(el) => (itemRefs.current[i] = el)}
              data-idx={i}
              data-testid={`menu-image-${i}`}
              className={`relative mx-auto max-w-[820px] transition-all duration-[1100ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
                isActive ? "opacity-100 scale-100" : "opacity-50 sm:opacity-40 scale-[0.97]"
              }`}
            >
              <div
                className={`absolute -inset-[6px] border transition-all duration-[1100ms] ${
                  isActive ? "border-[#D4AF37]/60" : "border-[#D4AF37]/0"
                }`}
              />
              <img
                src={src}
                alt={`Menu page ${i + 1}`}
                loading="lazy"
                className="relative w-full h-auto object-contain bg-[#000000]"
              />
              <p className="mt-4 sm:mt-5 text-[10px] uppercase tracking-[0.4em] text-[#F5F1E8]/40 text-center">
                Page {String(i + 1).padStart(2, "0")}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
