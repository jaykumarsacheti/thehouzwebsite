import FadeIn from "@/components/FadeIn";
import { OWNERS, MILESTONES } from "@/data/story";

const FOUNDER_EMAILS = [
  { label: "Ashish Khabia", email: "ashkhabia@gmail.com" },
  { label: "Prakher Agarwal", email: "prakher.agarwal@gmail.com" },
];

export default function Story() {
  return (
    <div data-testid="story-page" className="bg-[#0A0A0A] text-[#F5F1E8]">
      {/* Hero */}
      <section className="relative h-[65vh] sm:h-[70vh] min-h-[420px] sm:min-h-[480px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center hero-zoom"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1592861956120-e524fc739696?w=2000&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/40 to-[#0A0A0A]/80" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Our Story —</p>
          </FadeIn>
          <FadeIn delay={200}>
            <h1 className="mt-6 sm:mt-8 font-ethereal text-[#F5F1E8] uppercase tracking-[0.08em] text-4xl sm:text-5xl md:text-7xl">
              The <span className="text-[#D4AF37]">Visionaries</span>
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Founders */}
      <section className="py-24 sm:py-32 md:py-40 px-5 sm:px-6 md:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <FadeIn className="max-w-3xl mb-16 sm:mb-20 md:mb-28">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Founders —</p>
            <h2 className="mt-6 sm:mt-8 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl sm:text-3xl md:text-5xl leading-[1.1]">
              Two founders
              <br /> One disciplined idea of hospitality
            </h2>
            <p className="mt-8 sm:mt-10 text-[#F5F1E8]/70 font-light text-sm sm:text-base md:text-lg leading-relaxed">
              The Houz Hospitality Group began with a long conversation between friends — about
              restaurants that felt too loud, evenings that felt too short, and a city that was ready
              for something quieter, warmer, more considered.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-20">
            {OWNERS.map((o, i) => (
              <FadeIn key={o.name} delay={i * 150}>
                <div className="space-y-6 sm:space-y-8">
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img
                      src={o.photo}
                      alt={o.name}
                      data-testid={`owner-photo-${i}`}
                      className="w-full h-full object-cover transition-transform duration-[1400ms] hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 via-transparent to-transparent" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]">{o.title}</p>
                    <h3 className="mt-2 sm:mt-3 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-xl sm:text-2xl md:text-3xl">
                      {o.name}
                    </h3>
                    <p className="mt-4 sm:mt-5 text-[#F5F1E8]/65 font-light leading-relaxed text-sm sm:text-base">
                      {o.bio}
                    </p>
                    <a
                      href={`mailto:${FOUNDER_EMAILS[i].email}`}
                      data-testid={`founder-email-${i}`}
                      className="mt-5 sm:mt-6 inline-block gold-link text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#D4AF37] break-all"
                    >
                      {FOUNDER_EMAILS[i].email}
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 sm:py-32 md:py-40 px-5 sm:px-6 md:px-10 lg:px-16 border-t border-[#D4AF37]/15 bg-[#000000]">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="text-center mb-16 sm:mb-20 md:mb-24">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Journey —</p>
            <h2 className="mt-6 sm:mt-8 font-ethereal text-[#F5F1E8] uppercase tracking-[0.06em] text-2xl sm:text-3xl md:text-5xl">
              A decade in six chapters
            </h2>
          </FadeIn>

          <div className="relative" data-testid="timeline">
            {/* vertical gold line */}
            <div className="absolute left-3 sm:left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#D4AF37]/30 md:-translate-x-1/2" />

            {MILESTONES.map((m, i) => (
              <FadeIn key={m.year} delay={i * 100}>
                <div
                  className={`relative grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-14 mb-12 sm:mb-14 md:mb-20`}
                  data-testid={`milestone-${m.year}`}
                >
                  {/* node */}
                  <div className="absolute left-3 sm:left-4 md:left-1/2 top-2 w-3 h-3 bg-[#D4AF37] rounded-full md:-translate-x-1/2 ring-4 ring-[#0A0A0A]" />

                  {/* Left side content (year on desktop) */}
                  <div
                    className={`pl-10 sm:pl-12 md:pl-0 md:pr-12 lg:pr-20 ${
                      i % 2 === 0 ? "md:text-right" : "md:order-2 md:text-left md:pl-12 lg:pl-20 md:pr-0"
                    }`}
                  >
                    <p className="font-ethereal text-[#D4AF37] text-2xl sm:text-3xl md:text-5xl tracking-[0.08em] leading-none">
                      {m.year}
                    </p>
                  </div>

                  {/* Right side content (text) */}
                  <div
                    className={`pl-10 sm:pl-12 md:pl-12 lg:pl-20 mt-2 md:mt-0 ${
                      i % 2 === 0 ? "" : "md:order-1 md:text-right md:pl-0 md:pr-12 lg:pr-20"
                    }`}
                  >
                    <h3 className="font-serif-display text-[#F5F1E8] text-lg sm:text-xl md:text-2xl tracking-wide">
                      {m.title}
                    </h3>
                    <p className="mt-2 sm:mt-3 text-[#F5F1E8]/65 font-light leading-relaxed text-sm md:text-base max-w-md md:max-w-none md:inline-block">
                      {m.body}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Founders direct contact */}
      <section className="py-24 sm:py-28 md:py-32 px-5 sm:px-6 md:px-10 lg:px-16 border-t border-[#D4AF37]/15">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <FadeIn className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Reach the founders —</p>
            <h3 className="mt-5 sm:mt-6 font-serif-display text-2xl sm:text-3xl md:text-4xl leading-[1.25] text-[#F5F1E8]">
              For anything personal — write to us directly.
            </h3>
          </FadeIn>
          <FadeIn delay={150} className="md:col-span-8 space-y-5 sm:space-y-6">
            {FOUNDER_EMAILS.map((f) => (
              <div key={f.email} className="border-b border-[#D4AF37]/15 pb-5 sm:pb-6">
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#F5F1E8]/40">
                  {f.label} · Co-Founder
                </p>
                <a
                  href={`mailto:${f.email}`}
                  data-testid={`story-email-${f.email}`}
                  className="mt-3 inline-block gold-link font-serif-display text-xl sm:text-2xl md:text-3xl text-[#D4AF37] break-all"
                >
                  {f.email}
                </a>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
