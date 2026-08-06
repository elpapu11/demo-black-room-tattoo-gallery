import { AlertTriangle } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 border-t border-[#F2EFEA]/5" style={{ backgroundColor: "#050505" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mb-16">
          {/* Brand */}
          <div>
            <span className="font-display text-3xl text-[#F2EFEA] tracking-wider">
              BLACK ROOM <span className="text-[#8B1E24]">.</span>
            </span>
            <p className="font-body text-[11px] text-[#F2EFEA]/25 mt-2 tracking-wider uppercase">
              Tattoo Gallery — Arequipa, Perú
            </p>
          </div>

          {/* Quick info */}
          <div className="flex flex-col sm:flex-row gap-8 lg:gap-16">
            <div>
              <h4 className="font-body text-[10px] tracking-widest uppercase text-[#F2EFEA]/20 mb-3">
                Direccion
              </h4>
              <p className="font-body text-[12px] text-[#F2EFEA]/40 leading-relaxed">
                Calle Jerusalen 507
                <br />
                Cercado, Arequipa 04001
                <br />
                Peru
              </p>
            </div>
            <div>
              <h4 className="font-body text-[10px] tracking-widest uppercase text-[#F2EFEA]/20 mb-3">
                Contacto
              </h4>
              <p className="font-body text-[12px] text-[#F2EFEA]/40 leading-relaxed">
                +51 920 445 833
                <br />
                TikTok: @blackroom.tattoo
              </p>
            </div>
            <div>
              <h4 className="font-body text-[10px] tracking-widest uppercase text-[#F2EFEA]/20 mb-3">
                Horario
              </h4>
              <p className="font-body text-[12px] text-[#F2EFEA]/40 leading-relaxed">
                Lun - Vie
                <br />
                9:00 - 19:30
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#F2EFEA]/5 mb-8" />

        {/* Disclaimer */}
        <div className="hidden items-start gap-3 p-5 border border-[#8B1E24]/10 bg-[#8B1E24]/[0.02] mb-8">
          <AlertTriangle size={14} className="text-[#8B1E24]/50 mt-0.5 flex-shrink-0" />
          <div>
            <span className="font-body text-[10px] tracking-widest uppercase text-[#8B1E24]/60 block mb-1">
              Demo no oficial
            </span>
            <p className="font-body text-[11px] text-[#F2EFEA]/25 leading-relaxed">
              Imágenes usadas solo como referencia visual para propuesta privada.
              En producción se usarán únicamente fotos, textos y datos
              autorizados por Black Room Tattoo Gallery. Este sitio no es una
              web oficial del negocio.
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="hidden flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[10px] text-[#F2EFEA]/15 tracking-wider">
            &copy; {currentYear} Microdemo privada. No es sitio oficial.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-body text-[10px] text-[#F2EFEA]/15">
              No indexar
            </span>
            <span className="text-[#F2EFEA]/5">|</span>
            <span className="font-body text-[10px] text-[#F2EFEA]/15">
              No follow
            </span>
            <span className="text-[#F2EFEA]/5">|</span>
            <span className="font-body text-[10px] text-[#F2EFEA]/15">
              Demo privada
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
