import { useEffect, useRef, useState } from "react";
import { Eye, Filter } from "lucide-react";

interface GalleryItem {
  id: string;
  label: string;
  style: string;
  aspect: "tall" | "wide" | "square";
  image: string;
}

const galleryItems: GalleryItem[] = [
  { id: "01", label: "Manga Blackwork", style: "Blackwork", aspect: "tall", image: "/images/blackwork-manga.jpg" },
  { id: "02", label: "Tridente Fine Line", style: "Fine Line", aspect: "square", image: "/images/fineline-trident.jpg" },
  { id: "03", label: "Kaneki Anime", style: "Anime", aspect: "wide", image: "/images/anime-kaneki.jpg" },
  { id: "04", label: "Cover Demon Chest", style: "Cover Up", aspect: "tall", image: "/images/coverup-demon.jpg" },
  { id: "05", label: "Ángel Blackwork", style: "Blackwork", aspect: "square", image: "/images/blackwork-angel.jpg" },
  { id: "06", label: "Retrato Realismo", style: "Realismo", aspect: "tall", image: "/images/realismo-face.jpg" },
  { id: "07", label: "Dragones Fine Line", style: "Fine Line", aspect: "square", image: "/images/fineline-dragons.jpg" },
  { id: "08", label: "Lobo Neo Traditional", style: "Neo Traditional", aspect: "wide", image: "/images/neotrad-wolf.jpg" },
  { id: "09", label: "Samurai Blackwork", style: "Blackwork", aspect: "tall", image: "/images/blackwork-samurai.jpg" },
  { id: "10", label: "Sapo Japonés", style: "Personalizado", aspect: "square", image: "/images/custom-toad.jpg" },
  { id: "11", label: "Oni Anime", style: "Anime", aspect: "square", image: "/images/anime-oni.jpg" },
  { id: "12", label: "Oni Girl Fine Line", style: "Fine Line", aspect: "tall", image: "/images/fineline-onigirl.jpg" },
];

const filters = [
  "Todos",
  "Blackwork",
  "Fine Line",
  "Anime",
  "Realismo",
  "Cover Up",
  "Neo Traditional",
];

function getHeightClass(aspect: string) {
  switch (aspect) {
    case "tall":
      return "h-80 sm:h-96";
    case "wide":
      return "h-56 sm:h-64";
    default:
      return "h-64 sm:h-72";
  }
}

export default function CuratedWorks() {
  const [activeFilter, setActiveFilter] = useState("Todos");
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

  const filteredItems =
    activeFilter === "Todos"
      ? galleryItems
      : galleryItems.filter((item) => item.style === activeFilter);

  return (
    <section
      id="curated"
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
            Portfolio Curado
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-[#F2EFEA] leading-none">
              CURATED
              <br />
              <span className="text-[#F2EFEA]/15">WORKS</span>
            </h2>
            <p className="font-body text-sm text-[#F2EFEA]/40 max-w-md leading-relaxed">
              Piezas seleccionadas del portafolio de Black Room Tattoo Gallery.
              Cada trabajo es una pieza única de arte sobre piel. En producción,
              esta galería mostrará fotos autorizadas de los artistas.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div
          className={`mb-12 transition-all duration-700 delay-100 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <Filter size={12} className="text-[#F2EFEA]/20" />
            <span className="font-body text-[10px] tracking-widest uppercase text-[#F2EFEA]/30">
              Filtrar por estilo
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`font-body text-[11px] tracking-wider px-4 py-2 border transition-all duration-300 ${
                  activeFilter === filter
                    ? "border-[#8B1E24]/50 bg-[#8B1E24]/10 text-[#F2EFEA]"
                    : "border-[#F2EFEA]/8 text-[#F2EFEA]/35 hover:border-[#F2EFEA]/20 hover:text-[#F2EFEA]/60"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`masonry-item group relative overflow-hidden cursor-pointer transition-all duration-500 ${
                getHeightClass(item.aspect)
              } ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 60}ms` : "0ms",
              }}
            >
              {/* Real tattoo image */}
              <img
                src={item.image}
                alt={item.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              {/* Hover overlay */}
              <div className="gallery-hover-overlay !opacity-0 group-hover:!opacity-100" />

              {/* Content on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="font-body text-[9px] tracking-widest uppercase text-[#8B1E24] block mb-1">
                      {item.style}
                    </span>
                    <span className="font-display text-lg text-[#F2EFEA]">
                      {item.label}
                    </span>
                  </div>
                  <Eye
                    size={18}
                    className="text-[#F2EFEA]/40 mb-1 flex-shrink-0"
                  />
                </div>
              </div>

              {/* Border frame on hover */}
              <div className="absolute inset-0 border border-[#F2EFEA]/0 group-hover:border-[#F2EFEA]/10 transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 flex items-start gap-3 px-5 py-4 border border-[#F2EFEA]/5 bg-[#F2EFEA]/[0.015]">
          <span className="font-body text-[9px] tracking-wider uppercase text-[#F2EFEA]/25 mt-0.5 flex-shrink-0">
            Nota:
          </span>
          <p className="font-body text-[11px] text-[#F2EFEA]/30 leading-relaxed">
            Piezas reales del portafolio de Black Room Tattoo Gallery.
            Cada trabajo muestra la variedad de estilos disponibles. Todas las
            imágenes son propiedad de sus respectivos artistas.
          </p>
        </div>
      </div>
    </section>
  );
}
