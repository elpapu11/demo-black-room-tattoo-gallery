import { useEffect, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";

export default function SchoolCourses() {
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
      id="courses"
      ref={sectionRef}
      className="py-24 sm:py-32 lg:py-40"
      style={{ backgroundColor: "#050505" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-[#8B1E24] mb-4 block">
              Formación
            </span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#F2EFEA] leading-none mb-8">
              TATTOO
              <br />
              <span className="text-[#F2EFEA]/15">LEARNING</span>
              <br />
              <span className="text-[#8B1E24]">SPACE</span>
            </h2>

            {/* Visual block */}
            <div className="relative w-full h-64 sm:h-80 bg-[#121212] border border-[#F2EFEA]/5 overflow-hidden mb-8">
              <img
                src="/images/extra-panda.jpg"
                alt="Trabajo de referencia - Panda Samurai"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="font-body text-[9px] tracking-widest uppercase text-[#F2EFEA]/60 block">
                  Trabajo de referencia — Panda Samurai
                </span>
              </div>
            </div>
          </div>

          {/* Right */}
          <div
            className={`flex flex-col justify-center transition-all duration-700 delay-150 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            {/* Verification notice */}
            <div className="flex items-start gap-3 p-5 border border-[#B89B5E]/15 bg-[#B89B5E]/[0.03] mb-8">
              <AlertCircle
                size={14}
                className="text-[#B89B5E] mt-0.5 flex-shrink-0"
              />
              <div>
                <span className="font-body text-[10px] tracking-widest uppercase text-[#B89B5E] block mb-1">
                  Sección referencial
                </span>
                <p className="font-body text-[11px] text-[#F2EFEA]/35 leading-relaxed">
                  Contenido pendiente de validación con Black Room Tattoo
                  Gallery.
                </p>
              </div>
            </div>

            <p className="font-body text-sm text-[#F2EFEA]/45 leading-relaxed mb-6">
              Si Black Room Tattoo Gallery ofrece cursos o talleres de tatuaje,
              esta sección se convierte en un segundo canal de conversión: no
              solo clientes que quieren tatuarse, sino también futuros artistas
              que quieren aprender.
            </p>

            <p className="font-body text-sm text-[#F2EFEA]/45 leading-relaxed mb-8">
              La estructura propuesta incluye: descripción del programa,
              modalidad, requisitos, galería de trabajos de alumnos, próximas
              fechas y formulario de consulta.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 p-4 border border-[#F2EFEA]/5">
                <span className="font-display text-2xl text-[#F2EFEA]/10">
                  01
                </span>
                <div>
                  <h4 className="font-display text-lg text-[#F2EFEA]/60">
                    CURSOS Y TALLERES
                  </h4>
                  <p className="font-body text-[11px] text-[#F2EFEA]/25">
                    Contenido pendiente de validación
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 border border-[#F2EFEA]/5">
                <span className="font-display text-2xl text-[#F2EFEA]/10">
                  02
                </span>
                <div>
                  <h4 className="font-display text-lg text-[#F2EFEA]/60">
                    FORMACION PARA NUEVOS ARTISTAS
                  </h4>
                  <p className="font-body text-[11px] text-[#F2EFEA]/25">
                    Contenido pendiente de validación
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 border border-[#F2EFEA]/5">
                <span className="font-display text-2xl text-[#F2EFEA]/10">
                  03
                </span>
                <div>
                  <h4 className="font-display text-lg text-[#F2EFEA]/60">
                    CONSULTA PROXIMAS FECHAS
                  </h4>
                  <p className="font-body text-[11px] text-[#F2EFEA]/25">
                    Contenido pendiente de validación
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
