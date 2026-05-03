"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/servicios/virtualizacion", label: "Virtualización" },
  { href: "/casos", label: "Casos" },
  { href: "/calculadora-tco", label: "Calculadora TCO", accent: true },
  { href: "/blog", label: "Blog" },
  { href: "/#contacto", label: "Contacto", muted: true },
];

export default function Nav() {
  const path = usePathname();

  return (
    <>
      {/* Topbar */}
      <div className="bg-white text-[#0B0B0D] px-12 py-2 font-mono text-[11px] tracking-wider flex justify-between items-center">
        <span>AV. ARENALES 1912 · LINCE · LIMA, PERÚ</span>
        <span className="flex gap-6">
          <span>☎ +51 (01) 640 5800</span>
          <span>✆ WHATSAPP +51 994 629 700</span>
          <span className="text-[#E8232E]">● SOPORTE 24/7</span>
        </span>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-50 bg-[#0B0B0D]/95 backdrop-blur border-b border-white/[0.08]">
        <div className="max-w-[1320px] mx-auto px-12 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3.5 no-underline">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center font-mono text-[16px] font-bold text-[#0B0B0D]">P</div>
            <div className="flex flex-col leading-none">
              <span className="text-2xl tracking-tight text-white">perulinux<span className="text-[#E8232E]">.</span></span>
              <span className="font-mono text-[9px] text-[#8A8D94] tracking-[1.8px] mt-1">SOLUCIONES TI · DESDE 2009</span>
            </div>
          </Link>

          {/* Links */}
          <nav className="hidden md:flex gap-7 text-sm">
            {links.map((l) => {
              const isActive = l.href === path || (l.href !== "/" && path.startsWith(l.href.split("#")[0]) && l.href.split("#")[0] !== "/");
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`no-underline transition-colors ${
                    l.accent ? "text-[#E8232E]" :
                    l.muted ? "text-[#8A8D94] hover:text-white" :
                    isActive ? "text-white border-b border-white pb-0.5" :
                    "text-white/80 hover:text-white"
                  }`}
                >
                  {l.label}{l.accent ? " ↗" : ""}
                </Link>
              );
            })}
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-2.5">
            <Link href="/soporte" className="hidden md:block text-sm text-white border border-white/20 hover:border-white/40 rounded-lg px-4 py-2 transition-colors">
              Soporte
            </Link>
            <Link href="/#contacto" className="text-sm bg-[#E8232E] hover:bg-[#C41D27] text-white rounded-lg px-4 py-2 transition-colors font-medium">
              Cotizar →
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
