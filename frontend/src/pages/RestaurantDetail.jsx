import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { MapPin, X, ChevronLeft, ChevronRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import {
  RESTAURANTS,
  FOOD_CATEGORIES,
  MENU_IMAGES,
} from "@/data/restaurants";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function RestaurantDetail() {
  const { slug } = useParams();
  const restaurant = RESTAURANTS.find((r) => r.slug === slug);
  const [lightbox, setLightbox] = useState({ open: false, images: [], index: 0 });

  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0A0A0A] text-[#F5F1E8] px-6 text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">404</p>
        <h1 className="mt-6 font-ethereal text-3xl md:text-5xl uppercase">Restaurant not found</h1>
        <Link
          to="/our-restaurants"
          className="mt-10 border border-[#D4AF37] text-[#D4AF37] px-8 py-3 uppercase tracking-[0.3em] text-[11px] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-700"
        >
          Back to all restaurants
        </Link>
      </div>
    );
  }

  const openLightbox = (images, index = 0) =>
    setLightbox({ open: true, images, index });
  const closeLightbox = () => setLightbox({ open: false, images: [], index: 0 });
  const lbNext = () =>
    setLightbox((s) => ({ ...s, index: (s.index + 1) % s.images.length }));
  const lbPrev = () =>
    setLightbox((s) => ({
      ...s,
      index: (s.index - 1 + s.images.length) % s.images.length,
    }));

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    restaurant.address
  )}&output=embed`;

  return (
    <div data-testid="restaurant-detail-page" className="bg-[#0A0A0A] text-[#F5F1E8]">
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[560px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center hero-zoom"
          style={{ backgroundImage: `url(${restaurant.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/45 to-[#0A0A0A]/60" />

        <div className="relative h-full flex flex-col items-center justify-end pb-20 md:pb-28 text-center px-6">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">{restaurant.city}</p>
          </FadeIn>
          <FadeIn delay={150}>
            <h1 className="mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.08em] text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="text-[#D4AF37]">{restaurant.name}</span>
            </h1>
          </FadeIn>
          <FadeIn delay={300}>
            <p className="mt-6 text-sm md:text-base font-light tracking-[0.2em] uppercase text-[#F5F1E8]/75 max-w-2xl">
              {restaurant.tagline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Info */}
      <section className="py-28 md:py-36 px-6 md:px-12 lg:px-16 border-t border-[#D4AF37]/15">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <FadeIn className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Address —</p>
            <div className="mt-6 flex items-start gap-3 text-[#F5F1E8]">
              <MapPin size={18} strokeWidth={1.2} className="text-[#D4AF37] mt-1 flex-shrink-0" />
              <p
                data-testid="restaurant-address"
                className="font-light leading-relaxed text-base md:text-lg max-w-md"
              >
                {restaurant.address}
              </p>
            </div>
            <button
              onClick={() => openLightbox(MENU_IMAGES, 0)}
              data-testid="open-menu-lightbox"
              className="mt-10 border border-[#D4AF37] text-[#D4AF37] px-8 py-3 uppercase tracking-[0.3em] text-[11px] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-700"
            >
              View Menu
            </button>
          </FadeIn>

          <FadeIn delay={200} className="md:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— About the house —</p>
            <p className="mt-6 font-serif-display text-2xl md:text-3xl lg:text-4xl leading-[1.3] text-[#F5F1E8]">
              {restaurant.description}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Ambience gallery */}
      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-16 border-t border-[#D4AF37]/15 bg-[#000000]">
        <div className="max-w-[1500px] mx-auto">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Ambience —</p>
            <h2 className="mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-3xl md:text-5xl">
              Inside the house
            </h2>
          </FadeIn>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {restaurant.ambience.map((src, i) => (
              <FadeIn key={src} delay={i * 80}>
                <button
                  onClick={() => openLightbox(restaurant.ambience, i)}
                  data-testid={`ambience-img-${i}`}
                  className="block w-full aspect-[3/4] overflow-hidden group"
                >
                  <img
                    src={src}
                    alt={`${restaurant.name} ambience ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Food categories */}
      {Object.entries(FOOD_CATEGORIES).map(([label, images], ci) => (
        <section
          key={label}
          className="py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-10 lg:px-16 border-t border-[#D4AF37]/15"
          data-testid={`food-section-${label.toLowerCase()}`}
        >
          <div className="max-w-[1500px] mx-auto">
            <FadeIn>
              <div className="flex items-end justify-between flex-wrap gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">
                    — Chapter 0{ci + 1} —
                  </p>
                  <h3 className="mt-5 sm:mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl sm:text-3xl md:text-5xl">
                    {label}
                  </h3>
                </div>
              </div>
            </FadeIn>
            <div className="mt-10 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
              {images.map((src, i) => (
                <FadeIn key={src} delay={i * 70}>
                  <button
                    onClick={() => openLightbox(images, i)}
                    data-testid={`food-img-${label.toLowerCase()}-${i}`}
                    className="block w-full aspect-square overflow-hidden group"
                  >
                    <img
                      src={src}
                      alt={`${label} ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                    />
                  </button>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Map */}
      <section className="py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-10 lg:px-16 border-t border-[#D4AF37]/15 bg-[#000000]">
        <div className="max-w-[1500px] mx-auto">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Find us —</p>
            <h2 className="mt-5 sm:mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl sm:text-3xl md:text-5xl">
              Location
            </h2>
          </FadeIn>
          <FadeIn delay={150}>
            <div
              className="mt-10 sm:mt-12 w-full h-[320px] sm:h-[420px] md:h-[520px] border border-[#D4AF37]/20 overflow-hidden"
              data-testid="restaurant-map"
            >
              <iframe
                title={`${restaurant.name} location`}
                src={mapSrc}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg) saturate(0.3) brightness(0.95) contrast(0.95)" }}
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Back link */}
      <section className="py-20 md:py-28 px-6 text-center border-t border-[#D4AF37]/15">
        <Link
          to="/our-restaurants"
          data-testid="back-to-restaurants"
          className="gold-link uppercase tracking-[0.3em] text-[11px] text-[#D4AF37]"
        >
          ← Back to all houses
        </Link>
      </section>

      {/* Lightbox */}
      <Dialog open={lightbox.open} onOpenChange={(o) => !o && closeLightbox()}>
        <DialogContent
          data-testid="lightbox-dialog"
          className="max-w-[1200px] w-[95vw] p-0 bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-none [&>button]:hidden"
        >
          {lightbox.open && lightbox.images.length > 0 && (
            <div className="relative">
              <img
                src={lightbox.images[lightbox.index]}
                alt={`gallery ${lightbox.index + 1}`}
                className="w-full max-h-[85vh] object-contain bg-black"
              />
              <button
                onClick={closeLightbox}
                aria-label="Close"
                data-testid="lightbox-close"
                className="absolute top-3 right-3 text-[#D4AF37] hover:text-[#F5F1E8] p-2 transition-colors duration-500"
              >
                <X size={22} strokeWidth={1.2} />
              </button>
              {lightbox.images.length > 1 && (
                <>
                  <button
                    onClick={lbPrev}
                    aria-label="Previous"
                    data-testid="lightbox-prev"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#D4AF37] hover:text-[#F5F1E8] p-2 transition-colors duration-500"
                  >
                    <ChevronLeft size={28} strokeWidth={1} />
                  </button>
                  <button
                    onClick={lbNext}
                    aria-label="Next"
                    data-testid="lightbox-next"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D4AF37] hover:text-[#F5F1E8] p-2 transition-colors duration-500"
                  >
                    <ChevronRight size={28} strokeWidth={1} />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]">
                    {String(lightbox.index + 1).padStart(2, "0")} /{" "}
                    {String(lightbox.images.length).padStart(2, "0")}
                  </div>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
