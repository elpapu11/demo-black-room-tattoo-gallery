import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, Clock, ExternalLink, Navigation } from "lucide-react";

export default function BookingCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="py-24 sm:py-32 lg:py-40"
      style={{ backgroundColor: "#050505" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main CTA */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-[#8B1E24] mb-4 block">
            Reserva
          </span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-8xl text-[#F2EFEA] leading-none mb-8">
            COTIZA
            <br />
            <span className="text-[#F2EFEA]/15">TU</span>{" "}
            <span className="text-[#8B1E24]">IDEA</span>
          </h2>
          <p className="font-body text-sm text-[#F2EFEA]/40 max-w-lg mx-auto leading-relaxed mb-10">
            Instagram muestra el trabajo. Una galería web convierte esa
            confianza en reservas. Contacta directamente por WhatsApp para
            cotizar tu próxima pieza.
          </p>
          <a
            href="https://wa.me/51920445833"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 font-body text-xs tracking-widest uppercase bg-[#8B1E24] hover:bg-[#8B1E24]/80 text-[#F2EFEA] px-10 py-5 transition-all duration-300"
          >
            <Phone size={14} />
            Escribir por WhatsApp
            <ExternalLink
              size={12}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </div>

        {/* Info grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-700 delay-150 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          {/* WhatsApp */}
          <a
            href="https://wa.me/51920445833"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-8 border border-[#F2EFEA]/5 hover:border-[#8B1E24]/20 bg-[#0B0B0B] transition-all duration-500"
          >
            <Phone
              size={18}
              className="text-[#8B1E24]/50 mb-4 group-hover:text-[#8B1E24] transition-colors"
            />
            <h3 className="font-display text-xl text-[#F2EFEA] mb-1">
              WHATSAPP
            </h3>
            <p className="font-body text-sm text-[#F2EFEA]/50 mb-2">
              +51 920 445 833
            </p>
            <span className="font-body text-[10px] tracking-wider text-[#8B1E24]/60 group-hover:text-[#8B1E24] transition-colors">
              Clic para abrir chat &rarr;
            </span>
          </a>

          {/* Address */}
          <div className="group p-8 border border-[#F2EFEA]/5 hover:border-[#F2EFEA]/10 bg-[#0B0B0B] transition-all duration-500">
            <MapPin
              size={18}
              className="text-[#F2EFEA]/20 mb-4 group-hover:text-[#F2EFEA]/40 transition-colors"
            />
            <h3 className="font-display text-xl text-[#F2EFEA] mb-1">
              UBICACION
            </h3>
            <p className="font-body text-sm text-[#F2EFEA]/50 mb-2">
              Calle Jerusalen 507, Cercado
              <br />
              Arequipa 04001, Perú
            </p>
            <a
              href="https://maps.google.com/?q=Calle+Jerusalen+507+Arequipa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-[10px] tracking-wider text-[#F2EFEA]/25 hover:text-[#F2EFEA]/50 transition-colors"
            >
              <Navigation size={10} />
              Ver en Google Maps
            </a>
          </div>

          {/* Hours */}
          <div className="group p-8 border border-[#F2EFEA]/5 hover:border-[#F2EFEA]/10 bg-[#0B0B0B] transition-all duration-500">
            <Clock
              size={18}
              className="text-[#F2EFEA]/20 mb-4 group-hover:text-[#F2EFEA]/40 transition-colors"
            />
            <h3 className="font-display text-xl text-[#F2EFEA] mb-1">
              HORARIO
            </h3>
            <p className="font-body text-sm text-[#F2EFEA]/50 mb-1">
              Lunes - Viernes
            </p>
            <p className="font-body text-sm text-[#F2EFEA]/70">
              9:00 AM - 7:30 PM
            </p>
            <span className="font-body text-[10px] tracking-wider text-[#F2EFEA]/20 block mt-2">
              Datos de TripAdvisor
            </span>
          </div>
        </div>

        {/* TikTok */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-300 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <a
            href="https://www.tiktok.com/@blackroom.tattoo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-[11px] tracking-widest text-[#F2EFEA]/25 hover:text-[#F2EFEA]/50 transition-colors"
          >
            <ExternalLink size={10} />
            TikTok: @blackroom.tattoo
          </a>
        </div>
      </div>
    </section>
  );
}
