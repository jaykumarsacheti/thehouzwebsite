import FadeIn from "@/components/FadeIn";

export default function About() {
  return (
    <div data-testid="about-page" className="bg-[#0A0A0A] text-[#F5F1E8] min-h-screen">
      <section className="pt-40 md:pt-48 pb-20 md:pb-28 px-6 md:px-12 lg:px-16">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— About Us —</p>
          </FadeIn>
          <FadeIn delay={150}>
            <h1 className="mt-8 font-ethereal text-[#F5F1E8] uppercase tracking-[0.08em] text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
              The <span className="text-[#D4AF37]">House</span>
            </h1>
          </FadeIn>
        </div>
      </section>

      <div className="border-t border-[#D4AF37]/15" />

      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <FadeIn className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Who we are —</p>
          </FadeIn>
          <FadeIn delay={200} className="md:col-span-8 space-y-8 text-[#F5F1E8]/80 font-light leading-relaxed">
            <p className="font-serif-display italic text-2xl md:text-3xl leading-[1.4] text-[#F5F1E8]">
              Houz &amp; Affairs is a Maharashtra-based hospitality group with six restaurants and one quiet
              philosophy: that an evening is a craft, not a transaction.
            </p>
            <p className="text-base md:text-lg">
              We started with a single address in Kalyani Nagar, Pune — a small, candlelit room that
              insisted on slow service and louder conversation. A decade later, the group spans flagship
              dining rooms, rooftop bars, a revolving restaurant, a daylight café, and our first Mumbai
              chapter in Navi Mumbai.
            </p>
            <p className="text-base md:text-lg">
              Across every house, the brief is the same — to design rooms that feel inevitable, to compose
              menus that travel without losing their accent, and to take hospitality seriously enough that
              guests don&apos;t have to.
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="border-t border-[#D4AF37]/15" />

      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <FadeIn className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Reach the founders —</p>
          </FadeIn>
          <FadeIn delay={200} className="md:col-span-8 space-y-6">
            <div className="border-b border-[#D4AF37]/15 pb-6">
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#F5F1E8]/40">Founder · Direct</p>
              <a
                href="mailto:ashkhabia@gmail.com"
                data-testid="about-email-1"
                className="mt-3 inline-block gold-link font-serif-display text-2xl md:text-3xl text-[#D4AF37]"
              >
                ashkhabia@gmail.com
              </a>
            </div>
            <div className="pb-6">
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#F5F1E8]/40">Founder · Direct</p>
              <a
                href="mailto:prakher.agarwal@gmail.com"
                data-testid="about-email-2"
                className="mt-3 inline-block gold-link font-serif-display text-2xl md:text-3xl text-[#D4AF37]"
              >
                prakher.agarwal@gmail.com
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
