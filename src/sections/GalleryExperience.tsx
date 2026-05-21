import { useEffect, useRef, useState } from "react";
import { MessageSquare, Palette, Calendar, Star } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Consulta",
    description:
      "Conversamos sobre tu idea, referencias visuales, tamaño estimado y ubicación en el cuerpo.",
  },
  {
    icon: Palette,
    number: "02",
    title: "Diseño",
    description:
      "Desarrollamos un diseño personalizado basado en tu concepto. Ajustes hasta que estés 100% seguro.",
  },
  {
    icon: Calendar,
    number: "03",
    title: "Sesión",
    description:
      "Coordinamos día y hora para tu sesión de tatuaje en el estudio. Acompañamiento durante todo el proceso.",
  },
  {
    icon: Star,
    number: "04",
    title: "Curación",
    description:
      "Indicaciones de cuidado post-sesión y seguimiento. Tu pieza merece el mejor cuidado.",
  },
];

export default function GalleryExperience() {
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
      id="experience"
      ref={sectionRef}
      className="py-24 sm:py-32 lg:py-40"
      style={{ backgroundColor: "#050505" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column — sticky */}
          <div
            className={`lg:sticky lg:top-32 lg:self-start transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-[#8B1E24] mb-4 block">
              La Experiencia
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#F2EFEA] leading-none mb-8">
              NO ES SOLO
              <br />
              UN <span className="text-[#8B1E24]">TATUAJE</span>
              <br />
              <span className="text-[#F2EFEA]/15">ES ARTE</span>
            </h2>
            <div className="w-16 h-px bg-[#8B1E24]/30 mb-8" />
            <p className="font-body text-sm text-[#F2EFEA]/45 leading-relaxed max-w-md mb-6">
              Un espacio para diseñar, conversar y transformar una idea en una
              pieza permanente. Consulta previa, referencias, diseño
              personalizado y acompañamiento durante el proceso.
            </p>
            <p className="font-body text-sm text-[#F2EFEA]/45 leading-relaxed max-w-md">
              Una experiencia visual pensada para clientes locales y visitantes
              que buscan algo más que un tatuaje: buscan una pieza de arte
              única.
            </p>
          </div>

          {/* Right column — steps */}
          <div className="flex flex-col gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className={`group relative p-8 border border-[#F2EFEA]/5 bg-[#0B0B0B] hover:border-[#F2EFEA]/10 hover:bg-[#0B0B0B]/80 transition-all duration-500 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{
                    transitionDelay: isVisible ? `${index * 120}ms` : "0ms",
                  }}
                >
                  {/* Number */}
                  <span className="absolute top-6 right-6 font-display text-5xl text-[#F2EFEA]/[0.04]">
                    {step.number}
                  </span>

                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-[#8B1E24]/20 group-hover:border-[#8B1E24]/40 transition-colors">
                      <Icon size={16} className="text-[#8B1E24]/60" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl text-[#F2EFEA] mb-2">
                        {step.title}
                      </h3>
                      <p className="font-body text-[13px] text-[#F2EFEA]/40 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom line accent */}
                  <div className="absolute bottom-0 left-0 w-0 h-px bg-[#8B1E24]/30 group-hover:w-full transition-all duration-700" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
