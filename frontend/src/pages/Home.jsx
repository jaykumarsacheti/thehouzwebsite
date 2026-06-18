import { Link } from "react-router-dom";
import HeroSlider from "@/components/HeroSlider";
import FadeIn from "@/components/FadeIn";
import { RESTAURANTS } from "@/data/restaurants";

export default function Home() {
  return (
    <div data-testid="home-page">
      <HeroSlider />

      {/* Tagline + intro */}
      <section className="bg-[#0A0A0A] py-24 sm:py-32 md:py-44 px-5 sm:px-6 md:px-10 lg:px-16">
        <div className="max-w-5xl mx-auto text-center">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— A Hospitality Group —</p>
          </FadeIn>
          <FadeIn delay={200}>
            <h2 className="mt-8 sm:mt-10 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] leading-[0.95] text-3xl sm:text-4xl md:text-6xl lg:text-7xl">
              Six addresses
              <br />
              <span className="text-[#D4AF37]">one quiet obsession</span>
            </h2>
          </FadeIn>
          <FadeIn delay={400}>
            <p className="mt-8 sm:mt-10 max-w-2xl mx-auto text-sm sm:text-base md:text-lg font-light leading-relaxed text-[#F5F1E8]/70">
              From an intimate flagship in Kalyani Nagar to a rooftop above JM Road and a kitchen across the
              Ghats — The Houz Hospitality Group is a collection of restaurants built around a single
              belief: that hospitality is best when it is quiet, considered, and unmistakably yours.
            </p>
          </FadeIn>
          <FadeIn delay={600}>
            <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row gap-5 items-center justify-center">
              <Link
                to="/our-restaurants"
                data-testid="home-cta-restaurants"
                className="border border-[#D4AF37] text-[#D4AF37] px-8 py-3 uppercase tracking-[0.3em] text-[11px] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-700"
              >
                Our Restaurants
              </Link>
              <Link
                to="/our-story"
                data-testid="home-cta-story"
                className="gold-link uppercase tracking-[0.3em] text-[11px] text-[#F5F1E8]"
              >
                Read our story →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Restaurants strip */}
      <section className="bg-[#000000] py-20 sm:py-24 md:py-32 border-t border-[#D4AF37]/10">
        <div className="max-w-[1500px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-16 md:mb-20">
            <div>
              <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Our Restaurants —</p>
              <h3 className="mt-5 sm:mt-6 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl sm:text-3xl md:text-5xl">
                The Houses
              </h3>
            </div>
            <Link
              to="/our-restaurants"
              data-testid="home-restaurants-explore"
              className="gold-link uppercase tracking-[0.3em] text-[11px] text-[#D4AF37]"
            >
              Explore all six →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {RESTAURANTS.map((r, i) => (
              <FadeIn key={r.slug} delay={i * 90}>
                <Link
                  to={`/our-restaurants/${r.slug}`}
                  data-testid={`home-restaurant-card-${r.slug}`}
                  className="group block relative overflow-hidden aspect-[3/4]"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url(${r.hero})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 md:p-8">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]">{r.city}</p>
                    <h4 className="mt-3 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl md:text-3xl group-hover:text-[#D4AF37] transition-colors duration-700">
                      {r.name}
                    </h4>
                    <div className="mt-5 h-[1px] w-10 bg-[#D4AF37] transition-all duration-700 group-hover:w-24" />
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Quote / closing */}
      <section className="bg-[#0A0A0A] py-24 sm:py-32 md:py-44 px-5 sm:px-6">
        <FadeIn className="max-w-4xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— The Philosophy —</p>
          <p className="mt-8 sm:mt-10 font-serif-display italic text-xl sm:text-2xl md:text-4xl lg:text-5xl leading-[1.3] text-[#F5F1E8]">
            “A great restaurant is never loud. It is patient, generous, and quietly unforgettable.”
          </p>
          <p className="mt-8 sm:mt-10 text-[11px] uppercase tracking-[0.3em] text-[#F5F1E8]/50">
            — The Founders
          </p>
        </FadeIn>
      </section>
    </div>
  );
}
