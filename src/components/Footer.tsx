import Link from "next/link";

const SERVICES_LINKS = [
  { label: "Virtualización", href: "/servicios/virtualizacion" },
  { label: "Respaldos", href: "/servicios/respaldos" },
  { label: "Correo corporativo", href: "/servicios/correo" },
  { label: "Monitoreo", href: "/servicios/monitoreo" },
  { label: "Firewall y perímetro", href: "/servicios/firewall" },
  { label: "Hacking ético", href: "/servicios/hacking" },
  { label: "Telefonía IP", href: "/servicios/telefonia" },
  { label: "Cableado estructurado", href: "/servicios/cableado" },
];

const PARTNERS_LINKS = [
  { label: "Proxmox VE", href: "https://www.proxmox.com" },
  { label: "Zimbra / Carbonio", href: "https://www.zimbra.com" },
  { label: "Zabbix", href: "https://www.zabbix.com" },
  { label: "Sophos", href: "https://www.sophos.com" },
  { label: "Bacula Systems", href: "https://www.baculasystems.com" },
];

const TRAINING_LINKS = [
  { label: "LPIC-1 Linux Jr", href: "/#capacitacion" },
  { label: "LPIC-2 Ingeniero Linux", href: "/#capacitacion" },
  { label: "Zabbix Specialist", href: "/#capacitacion" },
  { label: "Proxmox VE", href: "/#capacitacion" },
  { label: "In-house corporativo", href: "/#contacto" },
];

const COMPANY_LINKS = [
  { label: "Nosotros", href: "/#clientes" },
  { label: "Casos de éxito", href: "/casos" },
  { label: "Blog técnico", href: "/blog" },
  { label: "Soporte", href: "/soporte" },
  { label: "Aviso legal", href: "#" },
];

const SOCIAL = [
  { key: "fb", label: "FB", href: "https://www.facebook.com/perulinux" },
  { key: "in", label: "LI", href: "https://www.linkedin.com/company/perulinux" },
  { key: "yt", label: "YT", href: "https://www.youtube.com/@perulinux" },
  { key: "wa", label: "WA", href: "https://wa.me/51994629700" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] mt-10 bg-[#15161A]">
      <div className="max-w-[1320px] mx-auto px-12 pt-12 pb-8 grid grid-cols-2 md:grid-cols-[1.5fr_1.4fr_1fr_1fr_1fr] gap-9">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center font-mono font-bold text-[#0B0B0D]">P</div>
            <span className="text-2xl">perulinux<span className="text-[#E8232E]">.</span></span>
          </div>
          <p className="text-[#8A8D94] text-[13px] leading-relaxed max-w-[280px] mb-4">
            Soluciones TI sobre software libre desde 2009. Lima — Arequipa — Trujillo.
          </p>
          <div className="flex gap-2 mb-5">
            {SOCIAL.map((s) => (
              <Link
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center border border-white/[0.13] rounded-lg font-mono text-[10px] text-white/80 hover:text-white hover:border-white/30 transition-colors no-underline tracking-wide"
              >
                {s.label}
              </Link>
            ))}
          </div>
          <p className="font-mono text-[10px] text-[#8A8D94] tracking-wider">
            ☎ +51 (01) 640 5800<br />
            ✆ WA +51 994 629 700
          </p>
        </div>

        {/* Servicios */}
        <div>
          <div className="font-mono text-[11px] text-[#E8232E] tracking-[1.5px] mb-3.5">SERVICIOS</div>
          <ul className="list-none m-0 p-0 flex flex-col gap-2">
            {SERVICES_LINKS.map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="text-[13px] text-white/80 hover:text-white no-underline transition-colors">
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Partners */}
        <div>
          <div className="font-mono text-[11px] text-[#E8232E] tracking-[1.5px] mb-3.5">PARTNERS</div>
          <ul className="list-none m-0 p-0 flex flex-col gap-2">
            {PARTNERS_LINKS.map((x) => (
              <li key={x.label}>
                <Link href={x.href} target="_blank" rel="noopener noreferrer" className="text-[13px] text-white/80 hover:text-white no-underline transition-colors">
                  {x.label} ↗
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Capacitación */}
        <div>
          <div className="font-mono text-[11px] text-[#E8232E] tracking-[1.5px] mb-3.5">CAPACITACIÓN</div>
          <ul className="list-none m-0 p-0 flex flex-col gap-2">
            {TRAINING_LINKS.map((x) => (
              <li key={x.label}>
                <Link href={x.href} className="text-[13px] text-white/80 hover:text-white no-underline transition-colors">
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Empresa */}
        <div>
          <div className="font-mono text-[11px] text-[#E8232E] tracking-[1.5px] mb-3.5">EMPRESA</div>
          <ul className="list-none m-0 p-0 flex flex-col gap-2">
            {COMPANY_LINKS.map((x) => (
              <li key={x.label}>
                <Link href={x.href} className="text-[13px] text-white/80 hover:text-white no-underline transition-colors">
                  {x.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.07]">
        <div className="max-w-[1320px] mx-auto px-12 py-4 flex justify-between font-mono text-[11px] text-[#8A8D94] tracking-wider flex-wrap gap-2">
          <span>© 2009–{new Date().getFullYear()} PERULINUX SAC · RUC 20612345678</span>
          <span>HECHO EN LIMA · CONSTRUIDO CON SOFTWARE LIBRE</span>
        </div>
      </div>
    </footer>
  );
}
