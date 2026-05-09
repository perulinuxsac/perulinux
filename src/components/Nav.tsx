"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const SERVICES_MENU = [
  { href: "/servicios/virtualizacion", label: "Virtualización", sub: "Proxmox · VMware · SUSE" },
  { href: "/servicios/respaldos", label: "Respaldos", sub: "Bacula · PBS · 3-2-1" },
  { href: "/servicios/correo", label: "Correo corporativo", sub: "Zimbra · Carbonio" },
  { href: "/servicios/monitoreo", label: "Monitoreo", sub: "Zabbix · Dashboards" },
  { href: "/servicios/firewall", label: "Firewall & Red", sub: "pfSense · Fortinet · Sophos" },
  { href: "/servicios/hacking", label: "Hacking ético", sub: "Pentest · OWASP" },
  { href: "/servicios/telefonia", label: "Telefonía IP", sub: "Issabel · Yealink" },
  { href: "/servicios/cableado", label: "Cableado estructurado", sub: "Cat6A · Fibra · TIA" },
];

const TOP_LINKS = [
  { href: "/casos", label: "Casos" },
  { href: "/calculadora-tco", label: "Calculadora TCO", accent: true },
  { href: "/blog", label: "Blog" },
  { href: "/#contacto", label: "Contacto", muted: true },
];

export default function Nav() {
  const path = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);

  const isServiceActive = path.startsWith("/servicios");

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
          <nav className="hidden md:flex gap-7 text-sm items-center">
            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 transition-colors ${
                  isServiceActive ? "text-white border-b border-white pb-0.5" : "text-white/80 hover:text-white"
                }`}
              >
                Servicios
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}>
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[520px] bg-[#15161A] border border-[#2A2B30] rounded-xl shadow-2xl p-4 grid grid-cols-2 gap-1">
                  <div className="col-span-2 font-mono text-[10px] text-[#E8232E] tracking-[2px] px-2 pb-2 border-b border-[#2A2B30] mb-1">
                    TODOS LOS SERVICIOS
                  </div>
                  {SERVICES_MENU.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-[#1E1F26] transition-colors no-underline group"
                    >
                      <span className="text-[13px] text-white group-hover:text-[#E8232E] transition-colors font-medium">{s.label}</span>
                      <span className="text-[11px] text-[#8A8D94] font-mono mt-0.5">{s.sub}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {TOP_LINKS.map((l) => {
              const isActive = l.href === path || (l.href !== "/" && !l.href.startsWith("#") && path.startsWith(l.href));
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
