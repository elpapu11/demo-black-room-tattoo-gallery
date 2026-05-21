import { useEffect, useRef, useState } from "react";
import { Globe, MapPin, Clock, Plane, AlertCircle } from "lucide-react";

export default function ForTourists() {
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

  const features = [
    {
      icon: Globe,
      label: "Bilingual option",
      desc: "Version bilingue propuesta para turistas",
    },
    {
      icon: MapPin,
      label: "Centro Historico",
      desc: "Cercado de Arequipa, ciudad blanca",
    },
    {
      icon: Clock,
      label: "Coordina con anticipacion",
      desc: "Reserva tu sesión antes de viajar",
    },
    {
      icon: Plane,
      label: "Souvenir permanente",
      desc: "Llevate una pieza unica de Arequipa",
    },
  ];

  return (
    <section
      id="tourists"
      ref={sectionRef}
      className="py-24 sm:py-32 lg:py-40"
      style={{ backgroundColor: "#0B0B0B" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div
          className={`mb-16 transition-all duration-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-[#8B1E24] mb-4 block">
            Para Visitantes
          </span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#F2EFEA] leading-none mb-6">
            FOR
            <br />
            <span className="text-[#F2EFEA]/15">TOURISTS</span>
            <br />
            <span className="text-[#B89B5E]">& VISITORS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* English */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="font-body text-[10px] tracking-widest uppercase text-[#F2EFEA]/25">
                English
              </span>
              <div className="h-px flex-1 bg-[#F2EFEA]/5" />
            </div>
            <p className="font-body text-lg text-[#F2EFEA]/60 leading-relaxed mb-8">
              Visiting Arequipa? Send your tattoo idea before your trip and
              coordinate your session in advance. Black Room Tattoo Gallery is
              located in the historic center of Arequipa, Peru&apos;s white
              city.
            </p>
            <p className="font-body text-sm text-[#F2EFEA]/35 leading-relaxed">
              Get a permanent piece of art as your souvenir from Arequipa.
              Consult styles, sizes, and availability via WhatsApp before you
              arrive.
            </p>
          </div>

          {/* Spanish */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="font-body text-[10px] tracking-widest uppercase text-[#F2EFEA]/25">
                Español
              </span>
              <div className="h-px flex-1 bg-[#F2EFEA]/5" />
            </div>
            <p className="font-body text-lg text-[#F2EFEA]/60 leading-relaxed mb-8">
              Si estás de visita en Arequipa, puedes consultar tu idea antes de
              llegar y coordinar una cita con anticipación. Black Room Tattoo
              Gallery está en el Cercado de Arequipa, la ciudad blanca del
              Perú.
            </p>
            <p className="font-body text-sm text-[#F2EFEA]/35 leading-relaxed">
              Llévate un recuerdo permanente de Arequipa en tu piel. Consulta
              estilos, tamaños y disponibilidad por WhatsApp antes de viajar.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.label}
                className={`p-6 border border-[#F2EFEA]/5 text-center transition-all duration-500 hover:border-[#F2EFEA]/10 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{
                  transitionDelay: isVisible ? `${300 + index * 80}ms` : "0ms",
                }}
              >
                <Icon
                  size={20}
                  className="text-[#8B1E24]/40 mx-auto mb-3"
                  strokeWidth={1.5}
                />
                <h4 className="font-display text-lg text-[#F2EFEA]/70 mb-1">
                  {feature.label}
                </h4>
                <p className="font-body text-[11px] text-[#F2EFEA]/25">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bilingual notice */}
        <div
          className={`mt-12 flex items-start gap-3 p-5 border border-[#F2EFEA]/5 bg-[#F2EFEA]/[0.015] transition-all duration-700 delay-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <AlertCircle
            size={14}
            className="text-[#F2EFEA]/20 mt-0.5 flex-shrink-0"
          />
          <p className="font-body text-[11px] text-[#F2EFEA]/25 leading-relaxed">
            Versión bilingüe propuesta para turistas. La opción de sitio web en
            inglés depende de confirmación con el estudio sobre atención a
            clientes internacionales.
          </p>
        </div>
      </div>
    </section>
  );
}
