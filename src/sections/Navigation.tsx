import { useState, useEffect } from "react";
import { Menu, X, MapPin } from "lucide-react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Galería", href: "#curated" },
    { label: "Experiencia", href: "#experience" },
    { label: "Estilos", href: "#styles" },
    { label: "Cursos", href: "#courses" },
    { label: "Turistas", href: "#tourists" },
    { label: "Contacto", href: "#booking" },
  ];

  const handleClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#050505]/90 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="font-display text-xl lg:text-2xl tracking-wider text-[#F2EFEA] hover:text-[#B89B5E] transition-colors"
            >
              BLACK ROOM <span className="text-[#8B1E24]">.</span>
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="font-body text-xs tracking-widest uppercase text-[#F2EFEA]/50 hover:text-[#F2EFEA] transition-colors duration-300"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Location + CTA */}
            <div className="hidden lg:flex items-center gap-6">
              <span className="flex items-center gap-1.5 text-[10px] text-[#F2EFEA]/30 tracking-wider uppercase">
                <MapPin size={10} />
                Arequipa, PE
              </span>
              <a
                href="https://wa.me/51920445833"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-[10px] tracking-widest uppercase bg-[#8B1E24] hover:bg-[#8B1E24]/80 text-[#F2EFEA] px-5 py-2.5 transition-all duration-300"
              >
                Reservar
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-[#F2EFEA] p-2"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleClick(link.href)}
              className="font-display text-3xl tracking-wider text-[#F2EFEA]/70 hover:text-[#F2EFEA] transition-colors"
            >
              {link.label}
            </button>
          ))}
          <a
            href="https://wa.me/51920445833"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 font-body text-xs tracking-widest uppercase bg-[#8B1E24] text-[#F2EFEA] px-8 py-3"
          >
            Reservar por WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
