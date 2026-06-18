import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { MapPin, X, ChevronLeft, ChevronRight, Instagram, ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { RESTAURANTS, FOOD_CATEGORIES } from "@/data/restaurants";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function RestaurantDetail() {
  const { slug } = useParams();
  const restaurant = RESTAURANTS.find((r) => r.slug === slug);
  const [lightbox, setLightbox] = useState({ open: false, images: [], index: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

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

  const otherHouzes = RESTAURANTS.filter((r) => r.slug !== restaurant.slug).slice(0, 3);

  return (
    <div data-testid="restaurant-detail-page" className="bg-[#0A0A0A] text-[#F5F1E8]">
      {/* Hero */}
      <section className="relative h-[70vh] sm:h-[85vh] min-h-[440px] sm:min-h-[560px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center hero-zoom"
          style={{ backgroundImage: `url(${restaurant.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/45 to-[#0A0A0A]/60" />

        <div className="relative h-full flex flex-col items-center justify-end pb-12 sm:pb-20 md:pb-28 text-center px-5 sm:px-6">
          <FadeIn>
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">{restaurant.city}</p>
          </FadeIn>
          <FadeIn delay={150}>
            <h1 className="mt-4 sm:mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] sm:tracking-[0.08em] text-3xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1] break-words max-w-full">
              <span className="text-[#D4AF37]">{restaurant.name}</span>
            </h1>
          </FadeIn>
          <FadeIn delay={300}>
            <p className="mt-4 sm:mt-6 text-[11px] sm:text-sm md:text-base font-light tracking-[0.2em] uppercase text-[#F5F1E8]/75 max-w-2xl px-3">
              {restaurant.tagline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Info */}
      <section className="py-16 sm:py-28 md:py-36 px-5 sm:px-6 md:px-10 lg:px-16 border-t border-[#D4AF37]/15">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <FadeIn className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Address —</p>
            <div className="mt-5 sm:mt-6 flex items-start gap-3 text-[#F5F1E8]">
              <MapPin size={18} strokeWidth={1.2} className="text-[#D4AF37] mt-1 flex-shrink-0" />
              <p
                data-testid="restaurant-address"
                className="font-light leading-relaxed text-sm sm:text-base md:text-lg max-w-md"
              >
                {restaurant.address}
              </p>
            </div>

            {restaurant.instagram && (
              <a
                href={restaurant.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="restaurant-instagram"
                className="mt-8 sm:mt-10 inline-flex items-center gap-3 group"
              >
                <span className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 border border-[#D4AF37] text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#0A0A0A] transition-all duration-700">
                  <Instagram size={18} strokeWidth={1.2} />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-[#F5F1E8]/50">
                    Follow
                  </span>
                  <span className="font-serif-display text-[#D4AF37] text-base sm:text-lg group-hover:underline underline-offset-4">
                    {restaurant.instagramHandle}
                  </span>
                </span>
              </a>
            )}

            <div className="mt-8 sm:mt-10">
              <button
                onClick={() => setMenuOpen(true)}
                data-testid="open-menu"
                className="border border-[#D4AF37] text-[#D4AF37] px-8 py-3 uppercase tracking-[0.3em] text-[11px] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-700"
              >
                View Menu
              </button>
            </div>
          </FadeIn>

          <FadeIn delay={200} className="md:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— About the house —</p>
            <p className="mt-5 sm:mt-6 font-serif-display text-lg sm:text-2xl md:text-3xl lg:text-4xl leading-[1.4] sm:leading-[1.35] text-[#F5F1E8]">
              {restaurant.description}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Gallery (was Ambience > Inside the house) */}
      <section className="py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-10 lg:px-16 border-t border-[#D4AF37]/15 bg-[#000000]">
        <div className="max-w-[1500px] mx-auto">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Ambience —</p>
            <h2 className="mt-5 sm:mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl sm:text-3xl md:text-5xl">
              Gallery
            </h2>
          </FadeIn>
          <div className="mt-10 sm:mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {restaurant.ambience.map((src, i) => (
              <FadeIn key={src} delay={i * 80}>
                <button
                  onClick={() => openLightbox(restaurant.ambience, i)}
                  data-testid={`ambience-img-${i}`}
                  className="block w-full aspect-[3/4] overflow-hidden group"
                >
                  <img
                    src={src}
                    alt={`${restaurant.name} gallery ${i + 1}`}
                    loading="lazy"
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
              <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">
                — Chapter 0{ci + 1} —
              </p>
              <h3 className="mt-5 sm:mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl sm:text-3xl md:text-5xl">
                {label}
              </h3>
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
                      loading="lazy"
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
      <section className="py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-10 lg:px-16 border-t border-[#D4AF37]/15">
        <div className="max-w-[1500px] mx-auto">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Find us —</p>
            <h2 className="mt-5 sm:mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl sm:text-3xl md:text-5xl">
              Location
            </h2>
          </FadeIn>
          <FadeIn delay={150}>
            <div
              className="mt-10 sm:mt-12 w-full h-[300px] sm:h-[420px] md:h-[520px] border border-[#D4AF37]/20 overflow-hidden"
              data-testid="restaurant-map"
            >
              <iframe
                title={`${restaurant.name} location`}
                src={mapSrc}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                  border: 0,
                  filter:
                    "invert(0.92) hue-rotate(180deg) saturate(0.3) brightness(0.95) contrast(0.95)",
                }}
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Quick Links */}
      <section
        data-testid="quick-links"
        className="py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-10 lg:px-16 border-t border-[#D4AF37]/15 bg-[#000000]"
      >
        <div className="max-w-[1500px] mx-auto">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Quick Links —</p>
            <h2 className="mt-5 sm:mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl sm:text-3xl md:text-5xl">
              Keep exploring
            </h2>
          </FadeIn>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {/* Other restaurants */}
            <div className="md:col-span-8">
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#F5F1E8]/40 mb-6">
                Other houzes
              </p>
              <ul className="divide-y divide-[#D4AF37]/15 border-y border-[#D4AF37]/15">
                {otherHouzes.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to={`/our-restaurants/${r.slug}`}
                      data-testid={`quick-link-${r.slug}`}
                      className="group flex items-center justify-between gap-4 py-5 sm:py-6 transition-colors duration-500 hover:bg-[#0A0A0A]/40"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]">
                          {r.city}
                        </p>
                        <p className="mt-2 font-ethereal uppercase tracking-[0.06em] text-lg sm:text-2xl md:text-3xl text-[#F5F1E8] group-hover:text-[#D4AF37] transition-colors duration-700 truncate">
                          {r.name}
                        </p>
                      </div>
                      <ArrowRight
                        size={20}
                        strokeWidth={1.2}
                        className="text-[#D4AF37] flex-shrink-0 transition-transform duration-700 group-hover:translate-x-2"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation */}
            <div className="md:col-span-4">
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#F5F1E8]/40 mb-6">
                Navigate
              </p>
              <ul className="space-y-4 text-[#F5F1E8] font-light">
                <li>
                  <Link to="/our-restaurants" className="gold-link uppercase text-[11px] tracking-[0.3em]">
                    All Restaurants
                  </Link>
                </li>
                <li>
                  <Link to="/our-story" className="gold-link uppercase text-[11px] tracking-[0.3em]">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="gold-link uppercase text-[11px] tracking-[0.3em]">
                    Contact
                  </Link>
                </li>
                {restaurant.instagram && (
                  <li>
                    <a
                      href={restaurant.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gold-link uppercase text-[11px] tracking-[0.3em] text-[#D4AF37]"
                    >
                      Instagram ↗
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 text-center">
            <Link
              to="/our-restaurants"
              data-testid="back-to-restaurants"
              className="gold-link uppercase tracking-[0.3em] text-[11px] text-[#D4AF37]"
            >
              ← Back to all houzes
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox (used by Gallery + Food sections) */}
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

      {/* Menu modal — compact vertical scroll, opens on View Menu */}
      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent
          data-testid="menu-dialog"
          className="max-w-[560px] w-[92vw] sm:w-[88vw] h-[88vh] p-0 bg-[#0A0A0A] border border-[#D4AF37]/30 rounded-none flex flex-col [&>button]:hidden"
        >
          <div className="relative flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#D4AF37]/20 flex-shrink-0">
            <div>
              <p className="text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]">Menu</p>
              <p className="mt-1 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-base sm:text-lg leading-none">
                {restaurant.name}
              </p>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              data-testid="menu-close"
              className="text-[#D4AF37] hover:text-[#F5F1E8] p-2 transition-colors duration-500"
            >
              <X size={20} strokeWidth={1.2} />
            </button>
          </div>

          <div
            data-testid="menu-scroll-container"
            className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8"
          >
            {restaurant.menu.map((src, i) => (
              <div
                key={src + i}
                data-testid={`menu-image-${i}`}
                className="relative group"
                style={{ animation: `ethereal-fade-up 800ms cubic-bezier(0.25,1,0.5,1) ${i * 80}ms both` }}
              >
                <div className="absolute -inset-[3px] border border-[#D4AF37]/30 group-hover:border-[#D4AF37]/70 transition-colors duration-700" />
                <img
                  src={src}
                  alt={`${restaurant.name} menu page ${i + 1}`}
                  loading="lazy"
                  className="relative w-full h-auto object-contain bg-black"
                />
                <p className="mt-2 sm:mt-3 text-[9px] uppercase tracking-[0.4em] text-[#F5F1E8]/40 text-center">
                  Page {String(i + 1).padStart(2, "0")}
                </p>
              </div>
            ))}
            <div className="text-center pt-2 pb-2 text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]/60">
              — End of menu —
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
