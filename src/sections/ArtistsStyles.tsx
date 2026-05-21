import { useEffect, useRef, useState } from "react";

const styles = [
  {
    name: "Blackwork",
    description:
      "Trazos sólidos en negro profundo. Contraste máximo para piezas de alto impacto visual.",
    note: "Mencionado en reseñas públicas",
  },
  {
    name: "Fine Line",
    description:
      "Líneas delicadas y precisas. Ideal para piezas sutiles, minimalistas y detalles intrincados.",
    note: "Estilo destacado",
  },
  {
    name: "Anime",
    description:
      "Interpretación de personajes y estética japonesa. Color y expresión con fidelidad al género.",
    note: "Mencionado en reseñas de TripAdvisor",
  },
  {
    name: "Realismo",
    description:
      "Recreación fotográfica sobre piel. Sombras, luces y detalles que desafían la percepción.",
    note: "Estilo destacado",
  },
  {
    name: "Cover Up",
    description:
      "Transformación de tatuajes existentes. Nuevas piezas que integran o reemplazan trabajos previos.",
    note: "Mencionado en contenido público",
  },
  {
    name: "Neo Traditional",
    description:
      "Evolución del tradicional americano. Líneas gruesas, paleta ampliada y temática contemporánea.",
    note: "Estilo destacado",
  },
];

function getStylePattern(index: number) {
  const patterns = [
    "radial-gradient(ellipse at 20% 80%, rgba(139,30,36,0.08) 0%, transparent 60%)",
    "radial-gradient(ellipse at 80% 20%, rgba(184,155,94,0.06) 0%, transparent 55%)",
    "linear-gradient(160deg, rgba(139,30,36,0.05) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(242,239,234,0.02) 0%, transparent 40%)",
    "radial-gradient(ellipse at 60% 70%, rgba(184,155,94,0.05) 0%, transparent 50%)",
    "linear-gradient(200deg, rgba(139,30,36,0.06) 0%, transparent 60%)",
    "radial-gradient(circle at 40% 30%, rgba(242,239,234,0.025) 0%, transparent 50%)",
  ];
  return patterns[index % patterns.length];
}

export default function ArtistsStyles() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="styles"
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
            Estilos &amp; Artistas
          </span>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#F2EFEA] leading-none mb-6">
            STYLE
            <br />
            <span className="text-[#F2EFEA]/15">ROSTER</span>
          </h2>
          <p className="font-body text-sm text-[#F2EFEA]/40 max-w-xl leading-relaxed">
            Portafolio organizado por estilo. Cada técnica tiene un espacio
            propio dentro de la galería. En producción, se incluirán los
            artistas residentes con sus perfiles verificados.
          </p>
        </div>

        {/* Style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {styles.map((style, index) => (
            <div
              key={style.name}
              className={`group relative p-8 border border-[#F2EFEA]/5 hover:border-[#F2EFEA]/10 transition-all duration-500 overflow-hidden ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 80}ms` : "0ms",
                background: getStylePattern(index),
                backgroundColor: "#121212",
              }}
            >
              {/* Index number */}
              <span className="absolute top-4 right-5 font-display text-4xl text-[#F2EFEA]/[0.03]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="font-display text-3xl text-[#F2EFEA] mb-3 relative z-10 group-hover:text-[#F2EFEA] transition-colors">
                {style.name}
              </h3>
              <p className="font-body text-[13px] text-[#F2EFEA]/40 leading-relaxed mb-4 relative z-10">
                {style.description}
              </p>
              <span className="inline-block font-body text-[9px] tracking-widest uppercase text-[#B89B5E]/50 border border-[#B89B5E]/10 px-3 py-1 relative z-10">
                {style.note}
              </span>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 w-full h-0 bg-[#8B1E24]/[0.04] group-hover:h-full transition-all duration-700" />
            </div>
          ))}
        </div>

        {/* Artist placeholder note */}
        <div
          className={`mt-12 p-6 border border-[#F2EFEA]/5 bg-[#050505]/50 transition-all duration-700 delay-500 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <h4 className="font-display text-xl text-[#F2EFEA]/60 mb-2">
            ARTISTAS RESIDENTES
          </h4>
          <p className="font-body text-[12px] text-[#F2EFEA]/30 leading-relaxed max-w-2xl">
            Espacio reservado para perfiles de artistas verificados. Se incluirá
            foto autorizada, nombre artístico, estilos principales, portafolio
            personal y bio breve.
          </p>
          <p className="font-body text-[11px] text-[#F2EFEA]/20 leading-relaxed mt-2">
            Artista identificado en contenido público: Sacres Artattoo Davi.
            Pendiente de confirmación para versión final.
          </p>
        </div>
      </div>
    </section>
  );
}
