import { useEffect, useRef } from "react";
import { ArrowRight, Phone, AlertTriangle } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    [titleRef, subtitleRef, ctaRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#050505" }}
    >
      {/* Abstract visual blocks — no IA images, no fake photos */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left texture block */}
        <div
          className="absolute top-0 left-0 w-[55%] h-[45%] opacity-[0.03]"
          style={{
            background:
              "linear-gradient(135deg, #F2EFEA 0%, transparent 60%)",
          }}
        />
        {/* Bottom-right texture block */}
        <div
          className="absolute bottom-0 right-0 w-[60%] h-[50%] opacity-[0.02]"
          style={{
            background:
              "linear-gradient(315deg, #8B1E24 0%, transparent 55%)",
          }}
        />
        {/* Center faint glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.015]"
          style={{
            background:
              "radial-gradient(circle, #F2EFEA 0%, transparent 70%)",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(242,239,234,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(242,239,234,0.3) 1px, transparent 1px)",
            backgroundSize: "120px 120px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center pt-24 pb-28 sm:pb-16">
        {/* Microcopy demo */}
        <div className="inline-flex items-center gap-2 mb-10 px-4 py-2 border border-[#8B1E24]/20 bg-[#8B1E24]/5">
          <AlertTriangle size={12} className="text-[#8B1E24]" />
          <span className="font-body text-[10px] tracking-widest uppercase text-[#8B1E24]/70">
            Demo visual no oficial — Microdemo privada
          </span>
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="hero-animate font-display text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.9] tracking-wide text-[#F2EFEA] mb-6"
        >
          ARTE SOBRE PIEL,
          <br />
          <span className="text-[#F2EFEA]/20">CURADO COMO</span>{" "}
          <span className="text-[#8B1E24]">GALERÍA</span>
        </h1>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-12 bg-[#8B1E24]/30" />
          <span className="font-body text-[10px] tracking-[0.3em] uppercase text-[#F2EFEA]/30">
            Black Room Tattoo Gallery
          </span>
          <div className="h-px w-12 bg-[#8B1E24]/30" />
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="hero-animate font-body text-sm md:text-base lg:text-lg text-[#F2EFEA]/50 max-w-2xl mx-auto leading-relaxed mb-12"
          style={{ animationDelay: "0.15s" }}
        >
          Estilos destacados: blackwork, anime, fine line, cover ups y piezas
          personalizadas en un espacio creado para quienes ven el tattoo como
          arte.
        </p>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          className="hero-animate flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: "0.3s" }}
        >
          <a
            href="https://wa.me/51920445833"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 font-body text-xs tracking-widest uppercase bg-[#8B1E24] hover:bg-[#8B1E24]/80 text-[#F2EFEA] px-8 py-4 transition-all duration-300"
          >
            <Phone size={14} />
            Cotiza tu idea
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <button
            onClick={() =>
              document
                .querySelector("#curated")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group flex items-center gap-3 font-body text-xs tracking-widest uppercase border border-[#F2EFEA]/15 hover:border-[#F2EFEA]/30 text-[#F2EFEA]/70 hover:text-[#F2EFEA] px-8 py-4 transition-all duration-300"
          >
            Explorar galería
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        {/* Bottom info */}
        <div className="mt-12 sm:mt-20 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-[#F2EFEA]/20">
          <span className="font-body text-[10px] tracking-widest uppercase">
            Calle Jerusalen 507, Cercado, Arequipa
          </span>
          <span className="hidden sm:inline text-[#F2EFEA]/10">|</span>
          <span className="font-body text-[10px] tracking-widest uppercase">
            Lun - Vie 9:00 - 19:30
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-body text-[9px] tracking-widest uppercase text-[#F2EFEA]/15">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[#F2EFEA]/20 to-transparent" />
      </div>

      <style>{`
        .hero-animate {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .hero-animate.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
