import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#000000] border-t border-[#D4AF37]/15 text-[#F5F1E8] mt-24 md:mt-32"
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 py-16 md:py-20 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12">
        <div className="md:col-span-2">
          <Link to="/" data-testid="footer-logo" className="flex items-center gap-3">
            <img
              src="/houz-logo.png"
              alt="The Houz Hospitality Group"
              className="h-12 md:h-14 w-auto object-contain"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-ethereal text-[#D4AF37] text-base md:text-lg tracking-[0.22em] uppercase">
                The Houz
              </span>
              <span className="font-body text-[#F5F1E8] text-[10px] md:text-[11px] tracking-[0.4em] uppercase">
                Hospitality Group
              </span>
            </span>
          </Link>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#F5F1E8]/60 font-light">
            Six addresses across Maharashtra. One quiet obsession with hospitality.
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-4">Contact</p>
          <ul className="space-y-3 text-sm font-light text-[#F5F1E8]/80 break-all">
            <li>
              <a
                href="mailto:thehouzhospitalitygroup@gmail.com"
                data-testid="footer-email-1"
                className="gold-link"
              >
                thehouzhospitalitygroup@gmail.com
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
        <div className="max-w-[1500px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#F5F1E8]/40">
            © {new Date().getFullYear()} The Houz Hospitality Group
          </p>
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#F5F1E8]/40">
            Maharashtra · India
          </p>
        </div>
      </div>
    </footer>
  );
}
