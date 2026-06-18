import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import FadeIn from "@/components/FadeIn";
import { RESTAURANTS } from "@/data/restaurants";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const INITIAL = {
  full_name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name || !form.email || !form.phone || !form.message) {
      toast.error("Please complete the required fields.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = { ...form, subject: form.subject || "General Inquiry" };
      await axios.post(`${API}/contact`, payload);
      setSubmitted(true);
      setForm(INITIAL);
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        "We could not send your message right now. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="contact-page" className="bg-[#0A0A0A] text-[#F5F1E8] min-h-screen">
      <section className="pt-40 md:pt-48 pb-12 md:pb-20 px-6 md:px-12 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <FadeIn>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Contact —</p>
          </FadeIn>
          <FadeIn delay={150}>
            <h1 className="mt-8 font-ethereal text-[#F5F1E8] uppercase tracking-[0.08em] text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
              Reach <span className="text-[#D4AF37]">Out</span>
            </h1>
          </FadeIn>
        </div>
      </section>

      <div className="border-t border-[#D4AF37]/15" />

      <section className="py-20 md:py-28 px-6 md:px-12 lg:px-16">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
          <FadeIn className="md:col-span-5">
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Send us a note —</p>
            <h2 className="mt-6 font-serif-display text-3xl md:text-4xl leading-[1.3] text-[#F5F1E8]">
              For private dining, group visits, press, or anything in between — we read every note
              ourselves.
            </h2>
            <div className="mt-12 space-y-6 text-sm text-[#F5F1E8]/70 font-light">
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-2">Inquiries</p>
                <a href="mailto:ashkhabia@gmail.com" className="gold-link text-[#F5F1E8]">
                  ashkhabia@gmail.com
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-2">Founders</p>
                <a href="mailto:prakher.agarwal@gmail.com" className="gold-link text-[#F5F1E8]">
                  prakher.agarwal@gmail.com
                </a>
              </div>
            </div>
          </FadeIn>

          <div className="md:col-span-7">
            {submitted ? (
              <FadeIn>
                <div
                  data-testid="contact-success"
                  className="border border-[#D4AF37]/40 px-8 md:px-14 py-16 md:py-24 text-center"
                >
                  <p className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37]">— Received —</p>
                  <h3 className="mt-8 font-ethereal text-[#D4AF37] uppercase tracking-[0.08em] text-3xl md:text-5xl">
                    Thank you
                  </h3>
                  <p className="mt-6 text-[#F5F1E8]/75 font-light text-base md:text-lg leading-relaxed max-w-md mx-auto">
                    We&apos;ll be in touch shortly. In the meantime, you can explore our houses or read the
                    story of how we began.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    data-testid="contact-send-another"
                    className="mt-12 border border-[#D4AF37] text-[#D4AF37] px-8 py-3 uppercase tracking-[0.3em] text-[11px] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-700"
                  >
                    Send another note
                  </button>
                </div>
              </FadeIn>
            ) : (
              <form
                onSubmit={onSubmit}
                data-testid="contact-form"
                className="space-y-10"
                noValidate
              >
                <Field label="Full Name" required>
                  <input
                    type="text"
                    value={form.full_name}
                    onChange={update("full_name")}
                    data-testid="contact-input-name"
                    autoComplete="name"
                    required
                    className="bg-transparent border-0 border-b border-[#D4AF37]/30 text-[#F5F1E8] placeholder-[#F5F1E8]/30 px-0 py-3 w-full focus:outline-none focus:border-[#D4AF37] transition-colors font-light"
                  />
                </Field>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <Field label="Email" required>
                    <input
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      data-testid="contact-input-email"
                      autoComplete="email"
                      required
                      className="bg-transparent border-0 border-b border-[#D4AF37]/30 text-[#F5F1E8] placeholder-[#F5F1E8]/30 px-0 py-3 w-full focus:outline-none focus:border-[#D4AF37] transition-colors font-light"
                    />
                  </Field>
                  <Field label="Phone Number" required>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      data-testid="contact-input-phone"
                      autoComplete="tel"
                      required
                      className="bg-transparent border-0 border-b border-[#D4AF37]/30 text-[#F5F1E8] placeholder-[#F5F1E8]/30 px-0 py-3 w-full focus:outline-none focus:border-[#D4AF37] transition-colors font-light"
                    />
                  </Field>
                </div>
                <Field label="Subject / Restaurant of Interest">
                  <select
                    value={form.subject}
                    onChange={update("subject")}
                    data-testid="contact-input-subject"
                    className="bg-transparent border-0 border-b border-[#D4AF37]/30 text-[#F5F1E8] px-0 py-3 w-full focus:outline-none focus:border-[#D4AF37] transition-colors font-light appearance-none cursor-pointer"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23D4AF37' stroke-width='1'/%3E%3C/svg%3E\")",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 4px center",
                      paddingRight: "1.5rem",
                    }}
                  >
                    <option value="" className="bg-[#0A0A0A] text-[#F5F1E8]">
                      Select a restaurant (optional)
                    </option>
                    <option value="General Inquiry" className="bg-[#0A0A0A] text-[#F5F1E8]">
                      General Inquiry
                    </option>
                    {RESTAURANTS.map((r) => (
                      <option key={r.slug} value={r.name} className="bg-[#0A0A0A] text-[#F5F1E8]">
                        {r.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Message" required>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={update("message")}
                    data-testid="contact-input-message"
                    required
                    className="bg-transparent border-0 border-b border-[#D4AF37]/30 text-[#F5F1E8] placeholder-[#F5F1E8]/30 px-0 py-3 w-full focus:outline-none focus:border-[#D4AF37] transition-colors font-light resize-none"
                  />
                </Field>

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={submitting}
                    data-testid="contact-submit"
                    className="border border-[#D4AF37] text-[#D4AF37] px-10 py-4 uppercase tracking-[0.3em] text-[11px] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? "Sending…" : "Send Message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-2">
        {label} {required && <span className="text-[#D4AF37]/60">*</span>}
      </span>
      {children}
    </label>
  );
}
