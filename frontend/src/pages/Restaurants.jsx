import { Link } from "react-router-dom";
import FadeIn from "@/components/FadeIn";
import { RESTAURANTS } from "@/data/restaurants";

export default function Restaurants() {
  return (
    <div data-testid="restaurants-page" className="bg-[#0A0A0A] text-[#F5F1E8]">
      {/* Header */}
      <section className="pt-32 sm:pt-40 md:pt-48 pb-16 sm:pb-20 md:pb-28 px-5 sm:px-6 md:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Our Restaurants —</p>
          </FadeIn>
          <FadeIn delay={150}>
            <h1 className="mt-6 sm:mt-8 font-ethereal text-[#F5F1E8] uppercase tracking-[0.08em] text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
              Six <span className="text-[#D4AF37]">Houzes</span>
            </h1>
          </FadeIn>
          <FadeIn delay={300}>
            <p className="mt-8 sm:mt-10 max-w-2xl text-[#F5F1E8]/70 font-light text-sm sm:text-base md:text-lg leading-relaxed">
              Each restaurant has its own voice. Together, they form a portfolio quietly devoted to the
              long evening, the unhurried bar, and the kind of dinner you remember years later.
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="border-t border-[#D4AF37]/15" />

      {/* Grid */}
      <section className="py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-10 lg:px-16">
        <div className="max-w-[1500px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 md:gap-10">
          {RESTAURANTS.map((r, i) => (
            <FadeIn key={r.slug} delay={i * 100}>
              <Link
                to={`/our-restaurants/${r.slug}`}
                data-testid={`restaurant-card-${r.slug}`}
                className="group block relative overflow-hidden aspect-[4/5]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${r.hero})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/30 to-transparent" />

                <div className="absolute top-7 left-7 right-7 flex justify-between items-start">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.4em] text-[#F5F1E8]/60">
                    {r.city}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 md:p-12">
                  <h2 className="font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-xl sm:text-3xl md:text-5xl group-hover:text-[#D4AF37] transition-colors duration-700 break-words">
                    {r.name}
                  </h2>
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-[#F5F1E8]/70 font-light max-w-md">
                    {r.tagline}
                  </p>
                  <div className="mt-4 sm:mt-6 flex items-center gap-3 sm:gap-4">
                    <span className="h-[1px] bg-[#D4AF37] w-8 sm:w-10 transition-all duration-700 group-hover:w-20" />
                    <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]">
                      Explore →
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
