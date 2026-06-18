import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#000000] border-t border-[#D4AF37]/15 text-[#F5F1E8] mt-32"
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <Link
            to="/"
            data-testid="footer-logo"
            className="font-ethereal text-2xl md:text-3xl tracking-[0.15em] text-[#D4AF37]"
          >
            HOUZ <span className="text-[#F5F1E8]">&amp;</span> AFFAIRS
          </Link>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#F5F1E8]/60 font-light">
            Six addresses across Maharashtra. One quiet obsession with hospitality.
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-4">Contact</p>
          <ul className="space-y-3 text-sm font-light text-[#F5F1E8]/80">
            <li>
              <a
                href="mailto:ashkhabia@gmail.com"
                data-testid="footer-email-1"
                className="gold-link"
              >
                ashkhabia@gmail.com
              </a>
            </li>
            <li>
              <a
                href="mailto:prakher.agarwal@gmail.com"
                data-testid="footer-email-2"
                className="gold-link"
              >
                prakher.agarwal@gmail.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-4">Follow</p>
          <div className="flex items-center gap-5">
            <a
              href="#"
              aria-label="Instagram"
              data-testid="footer-social-instagram"
              className="text-[#F5F1E8] hover:text-[#D4AF37] transition-colors duration-500"
            >
              <Instagram size={18} strokeWidth={1.2} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              data-testid="footer-social-facebook"
              className="text-[#F5F1E8] hover:text-[#D4AF37] transition-colors duration-500"
            >
              <Facebook size={18} strokeWidth={1.2} />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              data-testid="footer-social-twitter"
              className="text-[#F5F1E8] hover:text-[#D4AF37] transition-colors duration-500"
            >
              <Twitter size={18} strokeWidth={1.2} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#D4AF37]/15">
        <div className="max-w-[1500px] mx-auto px-6 md:px-12 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#F5F1E8]/40">
            © {new Date().getFullYear()} Houz &amp; Affairs Hospitality
          </p>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#F5F1E8]/40">
            Maharashtra · India
          </p>
        </div>
      </div>
    </footer>
  );
}
