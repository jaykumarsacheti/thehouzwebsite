import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/our-restaurants", label: "Our Restaurants" },
  { to: "/our-story", label: "Our Story" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-out ${
        scrolled
          ? "bg-[#0A0A0A]/92 backdrop-blur-xl border-b border-[#D4AF37]/15"
          : "bg-gradient-to-b from-black/40 to-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-6 md:px-10 lg:px-16 h-16 sm:h-20 md:h-24 flex items-center justify-between gap-4">
        <Link
          to="/"
          data-testid="navbar-logo"
          className="flex items-center gap-3 group leading-none"
        >
          <img
            src="/houz-logo.png"
            alt="The Houz Hospitality Group"
            className="h-9 sm:h-11 md:h-12 w-auto object-contain"
          />
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-ethereal text-[#D4AF37] text-[13px] md:text-[15px] tracking-[0.25em] uppercase">
              The Houz
            </span>
            <span className="font-body text-[#F5F1E8] text-[9px] md:text-[10px] tracking-[0.4em] uppercase">
              Hospitality Group
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({ isActive }) =>
                `gold-link font-body uppercase text-[11px] tracking-[0.25em] ${
                  isActive ? "text-[#D4AF37]" : "text-[#F5F1E8]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          data-testid="mobile-menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen((s) => !s)}
          className="lg:hidden text-[#D4AF37] p-2 -mr-2"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        data-testid="mobile-menu"
        className={`lg:hidden overflow-hidden transition-all duration-700 ease-out bg-[#0A0A0A] border-t border-[#D4AF37]/15 ${
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col py-6 px-6 sm:px-8 gap-5">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={`mobile-nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({ isActive }) =>
                `font-body uppercase text-sm tracking-[0.25em] py-2 ${
                  isActive ? "text-[#D4AF37]" : "text-[#F5F1E8]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
