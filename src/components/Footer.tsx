import Link from "next/link";

export default function Footer() {
  const cols = [
    { h: "Servicios", l: ["Virtualización", "Correo corporativo", "Monitoreo", "Ciberseguridad", "Telefonía IP"] },
    { h: "Partners", l: ["Proxmox", "Zimbra", "Zabbix", "Sophos", "Bacula"] },
    { h: "Capacitación", l: ["LPIC-1", "LPIC-2", "Zabbix Specialist", "Proxmox VE", "In-house"] },
    { h: "Empresa", l: ["Nosotros", "Casos", "Blog", "Trabaja con nosotros", "Aviso legal"] },
  ];

  return (
    <footer className="border-t border-white/[0.08] mt-10 bg-[#15161A]">
      <div className="max-w-[1320px] mx-auto px-12 pt-12 pb-8 grid grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-9">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center font-mono font-bold text-[#0B0B0D]">P</div>
            <span className="text-2xl">perulinux<span className="text-[#E8232E]">.</span></span>
          </div>
          <p className="text-[#8A8D94] text-[13px] leading-relaxed max-w-[280px] mb-4">
            Soluciones TI sobre software libre desde 2009. Lima — Arequipa — Trujillo.
          </p>
          <div className="flex gap-2">
            {[["fb","FB"],["in","LI"],["yt","YT"],["wa","WA"]].map(([k,label]) => (
              <Link key={k} href="#" className="w-8 h-8 flex items-center justify-center border border-white/[0.13] rounded-lg font-mono text-[10px] text-white/80 hover:text-white hover:border-white/30 transition-colors no-underline tracking-wide">
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Columns */}
        {cols.map((c) => (
          <div key={c.h}>
            <div className="font-mono text-[11px] text-[#E8232E] tracking-[1.5px] mb-3.5">{c.h.toUpperCase()}</div>
            <ul className="list-none m-0 p-0 flex flex-col gap-2">
              {c.l.map((x) => (
                <li key={x}>
                  <Link href="#" className="text-[13.5px] text-white/80 hover:text-white no-underline transition-colors">
                    {x}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/[0.07]">
        <div className="max-w-[1320px] mx-auto px-12 py-4 flex justify-between font-mono text-[11px] text-[#8A8D94] tracking-wider">
          <span>© 2009–{new Date().getFullYear()} PERULINUX SAC · RUC 20612345678</span>
          <span>HECHO EN LIMA · CONSTRUIDO CON SOFTWARE LIBRE</span>
        </div>
      </div>
    </footer>
  );
}
