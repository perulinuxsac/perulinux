import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";

const PARTNERS = [
  "Proxmox", "Red Hat", "SUSE", "Zimbra", "Zextras Carbonio", "Zabbix",
  "Bacula", "pfSense", "Sophos", "Fortinet", "Palo Alto", "VMware",
  "HPE", "Huawei", "Yealink", "Issabel",
];

const SERVICES = [
  { cat: "Cloud & Data Center", tag: "01", href: "/servicios/virtualizacion", title: "Virtualización de servidores", desc: "Proxmox VE, VMware vSphere y SUSE Harvester. Migración desde entornos legacy con cero downtime.", stack: ["Proxmox", "VMware", "SUSE"] },
  { cat: "Cloud & Data Center", tag: "02", href: "/servicios/respaldos", title: "Respaldos empresariales", desc: "Bacula Enterprise y Proxmox Backup Server. Estrategias 3-2-1, retención y restauración granular.", stack: ["Bacula", "PBS"] },
  { cat: "Servicios TI", tag: "03", href: "/servicios/correo", title: "Correo corporativo", desc: "Implementación y migración de Zimbra y Zextras Carbonio. Antispam, archivado y alta disponibilidad.", stack: ["Zimbra", "Carbonio"] },
  { cat: "Servicios TI", tag: "04", href: "/servicios/monitoreo", title: "Monitoreo de infraestructura", desc: "Zabbix con dashboards a medida, alertas multicanal y SLA reporting para data centers en producción.", stack: ["Zabbix"] },
  { cat: "Seguridad", tag: "05", href: "/servicios/firewall", title: "Firewall y perímetro", desc: "pfSense, Sophos, Fortinet y Palo Alto. VPN site-to-site, segmentación y políticas Zero Trust.", stack: ["pfSense", "Fortinet", "Sophos"] },
  { cat: "Seguridad", tag: "06", href: "/servicios/hacking", title: "Hacking ético", desc: "Pentesting interno y externo, hardening de servidores Linux y auditorías ISO 27001.", stack: ["Kali", "OWASP"] },
  { cat: "Comunicaciones", tag: "07", href: "/servicios/telefonia", title: "Telefonía IP", desc: "Centrales Issabel y Asterisk con teléfonos Yealink. Integración con CRM y grabación de llamadas.", stack: ["Issabel", "Yealink"] },
  { cat: "Infraestructura", tag: "08", href: "/servicios/cableado", title: "Cableado estructurado", desc: "Diseño, certificación y tendido de redes Cat6/6A y fibra óptica. Categoría A/B/C según ANSI/TIA.", stack: ["Cat6A", "Fibra"] },
];

const COURSES = [
  { code: "LPIC-1", name: "Administrador Junior de Linux", hours: "60h", mode: "Remoto / Presencial" },
  { code: "LPIC-2", name: "Ingeniero Linux", hours: "80h", mode: "Remoto / Presencial" },
  { code: "ZBX-301", name: "Zabbix Specialist", hours: "40h", mode: "Remoto" },
  { code: "PVE-201", name: "Proxmox VE en Producción", hours: "32h", mode: "Remoto / In-house" },
];

const SECTORS = [
  { sector: "Banca & Seguros", desc: "Alta disponibilidad PCI-DSS, segmentación de red, auditoría continua." },
  { sector: "Salud", desc: "Historia clínica electrónica, respaldo HIPAA-equivalente, conexión IPRESS." },
  { sector: "Educación", desc: "Aulas virtuales, identidad federada (LDAP/Shibboleth), laboratorios remotos." },
  { sector: "Gobierno", desc: "Migración a software libre, transparencia activa, soberanía del dato." },
  { sector: "Retail", desc: "POS distribuidos, correo masivo, monitoreo de tiendas en tiempo real." },
  { sector: "Manufactura", desc: "SCADA seguro, OT/IT segmentation, redundancia de planta." },
];

const TESTIMONIALS = [
  { who: "Gerencia TI · Banca regional", text: "Migramos 60 servidores VMware a Proxmox sin perder un solo minuto productivo. El plan de cutover de Perulinux fue impecable.", proj: "PVE · 2025" },
  { who: "CISO · Aseguradora", text: "Su equipo detectó vulnerabilidades en nuestra DMZ que tres consultoras anteriores pasaron por alto. Ahora son nuestros pentesters de cabecera.", proj: "Hacking ético · 2024" },
  { who: "Director TI · Universidad", text: "Zimbra para 18,000 cuentas. Soporte L3 en español, en horario peruano, contestando en menos de 20 minutos. Imposible volver atrás.", proj: "Zimbra · 2023" },
];

const RESOURCES = [
  { href: "/casos", tag: "/CASOS", title: "Casos de éxito con cifras", body: "6 proyectos representativos: bancos, salud, gobierno, retail. Métricas verificadas, NDAs respetadas.", cta: "Ver casos →" },
  { href: "/servicios/virtualizacion", tag: "/SERVICIO", title: "Migración VMware → Proxmox", body: "Página técnica con alcance, fases, comparativa y FAQ. Lo que necesitas para evaluar el cambio.", cta: "Leer detalle →" },
  { href: "/calculadora-tco", tag: "/HERRAMIENTA", title: "Calculadora TCO", body: "Estima en 30 segundos cuánto ahorrarías saliendo de VMware. Sin registro, sin fricción.", cta: "Calcular ahorro →" },
  { href: "/blog", tag: "/BLOG", title: "Blog técnico en español", body: "Tutoriales, postmortems y guías de Linux escritas por nuestros ingenieros. Sin marketing, con comandos.", cta: "Leer artículos →" },
];

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section className="max-w-[1320px] mx-auto px-12 pt-10 pb-20">
          <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
            {/* Left */}
            <div className="animate-rise">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#E8232E]/10 text-[#E8232E] font-mono text-xs tracking-widest mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8232E] animate-blink" />
                16+ AÑOS · 200+ EMPRESAS · 100% LINUX
              </div>
              <h1 className="text-[clamp(48px,6vw,92px)] font-black leading-[1.04] tracking-tight mb-9">
                Infraestructura crítica sobre Linux,{" "}
                <em className="text-[#E8232E] not-italic">diseñada en Lima.</em>
              </h1>
              <p className="text-lg leading-relaxed text-white/80 max-w-xl mb-9">
                Cloud privado, virtualización, correo corporativo, ciberseguridad, monitoreo y telefonía IP — implementados con software libre por ingenieros certificados.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="#contacto" className="bg-[#E8232E] hover:bg-[#C41D27] text-white px-6 py-3.5 rounded-lg font-medium text-sm transition-colors">
                  Solicitar diagnóstico gratuito →
                </Link>
                <Link href="/casos" className="border border-white/20 hover:border-white/40 text-white px-6 py-3.5 rounded-lg font-medium text-sm transition-colors">
                  Ver casos de éxito
                </Link>
              </div>
              <div className="flex flex-wrap gap-9 mt-14 font-mono text-xs tracking-wider text-[#8A8D94]">
                {[["200+","empresas atendidas"],["16","años en el mercado"],["24/7","soporte continuo"],["ISO","27001 ready"]].map(([n,l]) => (
                  <div key={l}>
                    <div className="text-2xl font-black text-white tracking-tight">{n}</div>
                    <div className="mt-0.5 opacity-70">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Topology */}
            <div className="relative">
              <div className="absolute inset-[-30px_-10px_-10px_-20px] opacity-50 pointer-events-none">
                <svg viewBox="0 0 800 380" className="w-full h-auto" aria-hidden>
                  <defs>
                    <pattern id="dots2" width="22" height="22" patternUnits="userSpaceOnUse">
                      <circle cx="1.6" cy="1.6" r="1.1" fill="white" fillOpacity="0.1" />
                    </pattern>
                  </defs>
                  <rect width="800" height="380" fill="url(#dots2)" />
                  <path d="M 120 70 C 180 150, 230 220, 320 270 S 540 330, 720 320"
                    fill="none" stroke="#E8232E" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="720" cy="320" r="6" fill="#E8232E" />
                </svg>
              </div>
              <div className="relative mt-5 bg-[#15161A] border border-white/[0.13] rounded-2xl p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
                <div className="flex justify-between items-center mb-4 font-mono text-[11px] text-[#8A8D94] tracking-wider">
                  <span>TOPOLOGÍA · CLIENTE-TIPO</span>
                  <span className="text-[#E8232E]">● ONLINE</span>
                </div>
                <svg viewBox="0 0 420 240" className="w-full h-60">
                  {([[0,1],[1,2],[1,4],[3,1],[1,5],[0,3]] as [number,number][]).map(([a,b],i) => {
                    const nodes = [{x:50,y:50},{x:200,y:50},{x:350,y:50},{x:50,y:180},{x:200,y:180},{x:350,y:180}];
                    return <line key={i} x1={nodes[a].x+30} y1={nodes[a].y+30} x2={nodes[b].x+30} y2={nodes[b].y+30} stroke="white" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 4" />;
                  })}
                  {[
                    {x:50,y:50,label:"FW",title:"pfSense"},
                    {x:200,y:50,label:"DC",title:"Proxmox"},
                    {x:350,y:50,label:"MX",title:"Zimbra"},
                    {x:50,y:180,label:"MON",title:"Zabbix"},
                    {x:200,y:180,label:"BKP",title:"Bacula"},
                    {x:350,y:180,label:"VPN",title:"Site-to-Site"},
                  ].map((n,i) => (
                    <g key={i}>
                      <rect x={n.x} y={n.y} width="60" height="60" rx="8" fill={i===1?"#E8232E":"rgba(255,255,255,0.06)"} stroke="white" strokeOpacity="0.2" />
                      <text x={n.x+30} y={n.y+32} textAnchor="middle" fontFamily="monospace" fontSize="11" fontWeight="600" fill={i===1?"white":"white"}>{n.label}</text>
                      <text x={n.x+30} y={n.y+48} textAnchor="middle" fontFamily="monospace" fontSize="8" fill={i===1?"rgba(255,255,255,0.8)":"#8A8D94"} letterSpacing="0.5">{n.title}</text>
                    </g>
                  ))}
                  <circle cx="230" cy="80" r="6" fill="#E8232E">
                    <animate attributeName="r" from="6" to="22" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
                  </circle>
                </svg>
                <div className="grid grid-cols-3 gap-2 mt-4 font-mono text-[10px] text-[#8A8D94]">
                  <span>UPTIME · 99.97%</span>
                  <span>NODOS · 6/6</span>
                  <span>ALERTAS · 0</span>
                </div>
              </div>
              <div className="absolute -bottom-7 right-0 font-mono text-[10px] text-[#8A8D94] tracking-wider">
                ↳ FIG.01 · STACK MEDIANA EMPRESA, LIMA 2026
              </div>
            </div>
          </div>
        </section>

        {/* PARTNERS marquee */}
        <div className="overflow-hidden border-t border-b border-white/10 py-7 bg-[#15161A]">
          <div className="font-mono text-[10px] text-[#8A8D94] tracking-[2px] text-center mb-5">
            PARTNERS TECNOLÓGICOS — ALIANZAS Y SOPORTE OFICIAL
          </div>
          <div className="flex gap-16 animate-scrollX whitespace-nowrap items-center">
            {[...PARTNERS, ...PARTNERS, ...PARTNERS].map((p, i) => (
              <span key={i} className="text-[#8A8D94] text-sm font-mono hover:text-white transition-colors cursor-default">{p}</span>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <section id="servicios" className="max-w-[1320px] mx-auto px-12 pt-24 pb-10">
          <div className="flex justify-between items-end mb-12 gap-10 flex-wrap">
            <div>
              <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">§ 01 · SERVICIOS</div>
              <h2 className="text-[clamp(36px,4vw,56px)] font-black leading-[1.1] tracking-tight max-w-3xl">
                Una sola consultora para toda tu{" "}
                <em className="text-[#E8232E] not-italic">infraestructura.</em>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {SERVICES.map((s) => (
              <Link key={s.tag} href={s.href} className="relative flex flex-col min-h-[240px] p-6 bg-[#15161A] border border-white/[0.08] rounded-xl overflow-hidden hover:border-[#E8232E]/30 hover:-translate-y-0.5 transition-all duration-200">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#E8232E] to-transparent" />
                <div className="flex justify-between mb-3.5">
                  <span className="font-mono text-[11px] text-[#E8232E] tracking-wider">//{s.tag}</span>
                  <span className="font-mono text-[9px] text-[#8A8D94] tracking-wider uppercase">{s.cat}</span>
                </div>
                <h3 className="text-2xl font-light leading-snug mb-2.5">{s.title}</h3>
                <p className="text-white/70 text-[13.5px] leading-relaxed flex-1">{s.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-3.5">
                  {s.stack.map((t) => (
                    <span key={t} className="font-mono text-[10px] text-[#8A8D94] px-2 py-0.5 border border-white/[0.1] rounded-full tracking-wide">{t}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <div className="max-w-[1320px] mx-auto px-12 my-16">
          <WeaveDivider />
        </div>

        {/* RESOURCES */}
        <section className="max-w-[1320px] mx-auto px-12 pb-24">
          <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2.5">§ RECURSOS</div>
          <h2 className="text-[clamp(36px,4vw,56px)] font-light leading-[1.1] tracking-tight max-w-3xl mb-8">
            Mira cómo trabajamos,{" "}
            <em className="text-[#E8232E] not-italic">antes de hablarnos.</em>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {RESOURCES.map((r) => (
              <Link key={r.href} href={r.href} className="group relative flex flex-col min-h-[280px] p-8 bg-[#15161A] border border-white/[0.08] rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] transition-all duration-200">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#E8232E] to-transparent" />
                <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-3.5">{r.tag}</div>
                <h3 className="text-3xl font-light leading-[1.15] tracking-tight mb-2.5 group-hover:text-[#E8232E] transition-colors">{r.title}</h3>
                <p className="text-white/70 text-[14.5px] leading-relaxed flex-1">{r.body}</p>
                <div className="mt-4 font-mono text-xs text-[#E8232E] tracking-wider">{r.cta}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* SECTORS */}
        <section className="max-w-[1320px] mx-auto px-12 pt-24 pb-24">
          <div className="grid md:grid-cols-[1fr_1.2fr] gap-16 items-start">
            <div className="md:sticky md:top-8">
              <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">§ 02 · SECTORES</div>
              <h2 className="text-[clamp(36px,4vw,56px)] font-black leading-[1.1] tracking-tight mb-6">
                Donde fallar{" "}
                <em className="text-[#E8232E] not-italic">no es opción.</em>
              </h2>
              <p className="text-[#8A8D94] text-base leading-relaxed max-w-sm">
                Hemos diseñado e implementado infraestructura para banca, salud, educación superior, gobierno regional, retail y manufactura. Cada sector con su propio compliance, sus propios horarios, sus propias urgencias.
              </p>
            </div>
            <div>
              {SECTORS.map((row, i) => (
                <div key={i} className="grid grid-cols-[60px_1fr_2fr] py-5 border-b border-white/[0.08] items-baseline gap-6">
                  <span className="font-mono text-[11px] text-[#8A8D94] tracking-wider">0{i+1}</span>
                  <span className="text-[26px] leading-[1.1]">{row.sector}</span>
                  <span className="text-white/70 text-sm leading-relaxed">{row.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRAINING */}
        <section id="capacitacion" className="max-w-[1320px] mx-auto px-12 pb-10">
          <div className="relative bg-white text-[#0B0B0D] rounded-2xl p-14 overflow-hidden">
            <div className="absolute top-[-40px] right-[-40px] opacity-[0.08] pointer-events-none">
              <svg width="320" height="320" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" fill="none" stroke="#E8232E" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="36" fill="none" stroke="#E8232E" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="24" fill="none" stroke="#E8232E" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="12" fill="#E8232E" />
              </svg>
            </div>
            <div className="grid md:grid-cols-[1fr_1.4fr] gap-16 relative">
              <div>
                <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">§ 03 · CAPACITACIÓN</div>
                <h2 className="text-[clamp(36px,4vw,60px)] font-black leading-[1.05] tracking-tight mb-6">
                  Formamos al equipo que{" "}
                  <em className="text-[#E8232E] not-italic">opera tu plataforma.</em>
                </h2>
                <p className="text-[#0B0B0D]/70 text-base leading-relaxed max-w-sm mb-6">
                  Centro de entrenamiento autorizado LPI. Cursos modulares, certificación oficial y prácticas en laboratorios reales — no en VMs de juguete.
                </p>
                <Link href="#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors">
                  Ver calendario 2026 →
                </Link>
              </div>
              <div>
                {COURSES.map((c, i) => (
                  <div key={i} className="grid grid-cols-[100px_1fr_auto_auto] gap-6 py-5 border-b border-[#0B0B0D]/10 items-center">
                    <span className="font-mono text-[13px] text-[#E8232E] font-semibold tracking-wider">{c.code}</span>
                    <span className="text-[22px] text-[#0B0B0D]">{c.name}</span>
                    <span className="font-mono text-[11px] text-[#0B0B0D]/50 tracking-wider">{c.hours}</span>
                    <span className="font-mono text-[11px] text-[#0B0B0D]/50 tracking-wider">{c.mode}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="clientes" className="max-w-[1320px] mx-auto px-12 pt-24 pb-24">
          <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2.5">§ 04 · CLIENTES</div>
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-16 items-start">
            <h2 className="text-[clamp(40px,4.5vw,64px)] font-black leading-[1.08] tracking-tight">
              La confianza no se factura.{" "}
              <em className="text-[#E8232E] not-italic">Se renueva cada año.</em>
            </h2>
            <div className="flex flex-col gap-6">
              {TESTIMONIALS.map((t, i) => (
                <figure key={i} className="m-0 pl-5 border-l-2 border-[#E8232E]">
                  <blockquote className="m-0 text-[16.5px] leading-relaxed">
                    &ldquo;{t.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 flex justify-between font-mono text-[11px] text-[#8A8D94] tracking-wider">
                    <span>— {t.who}</span>
                    <span>{t.proj}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <div className="max-w-[1320px] mx-auto px-12">
          <WeaveDivider />
        </div>

        {/* CONTACT */}
        <section id="contacto" className="max-w-[1320px] mx-auto px-12 pt-24 pb-16">
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-16">
            {/* Info */}
            <div>
              <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">§ 05 · CONTACTO</div>
              <h2 className="text-[clamp(40px,5vw,76px)] font-black leading-[1.04] tracking-tight mb-7">
                Hablemos de tu{" "}
                <em className="text-[#E8232E] not-italic">arquitectura.</em>
              </h2>
              <p className="text-[#8A8D94] text-base leading-relaxed max-w-md mb-10">
                Diagnóstico inicial gratuito. Reunión presencial en nuestras oficinas en Lince o videollamada con tu equipo, donde te resulte más cómodo.
              </p>
              <div className="grid grid-cols-2 gap-3.5">
                {[
                  { k: "Oficina principal", v: "Av. Arenales 1912, Lince", sub: "Lima 15046, Perú" },
                  { k: "Teléfono", v: "+51 (01) 640 5800", sub: "Lun–Vie · 9:00–18:00" },
                  { k: "WhatsApp", v: "+51 994 629 700", sub: "Soporte 24/7" },
                  { k: "Correo", v: "ventas@perulinux.pe", sub: "Respuesta < 4h hábiles" },
                ].map((c) => (
                  <div key={c.k} className="p-5 bg-[#15161A] border border-white/[0.08] rounded-xl">
                    <div className="font-mono text-[10px] text-[#E8232E] tracking-[1.5px] mb-1.5">{c.k.toUpperCase()}</div>
                    <div className="text-[19px]">{c.v}</div>
                    <div className="text-xs text-[#8A8D94] mt-1">{c.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <form action="/api/contact" method="POST" className="bg-[#15161A] border border-white/[0.08] rounded-2xl p-7 flex flex-col gap-3.5">
              <div className="font-mono text-[11px] text-[#8A8D94] tracking-[1.5px] mb-1">
                FORMULARIO · TIEMPO ESTIMADO 90 SEG
              </div>
              {[
                { name: "company", label: "EMPRESA", placeholder: "Razón social o nombre comercial" },
                { name: "name", label: "TU NOMBRE", placeholder: "Nombre y cargo" },
                { name: "email", label: "CORREO CORPORATIVO", placeholder: "contacto@empresa.com", type: "email" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="font-mono text-[10px] text-[#8A8D94] tracking-[1.5px]">{f.label}</label>
                  <input name={f.name} type={f.type || "text"} placeholder={f.placeholder} required={f.name !== "company"}
                    className="w-full mt-1.5 px-3 py-3 bg-[#0B0B0D] border border-white/[0.13] rounded-lg text-sm text-white placeholder-[#8A8D94] focus:outline-none focus:border-[#E8232E] transition-colors" />
                </div>
              ))}
              <div>
                <label className="font-mono text-[10px] text-[#8A8D94] tracking-[1.5px]">SERVICIO DE INTERÉS</label>
                <select name="service" className="w-full mt-1.5 px-3 py-3 bg-[#0B0B0D] border border-white/[0.13] rounded-lg text-sm text-[#8A8D94] focus:outline-none focus:border-[#E8232E] transition-colors">
                  <option>Cloud privado / Virtualización</option>
                  <option>Correo corporativo (Zimbra/Carbonio)</option>
                  <option>Monitoreo (Zabbix)</option>
                  <option>Ciberseguridad / Pentesting</option>
                  <option>Telefonía IP</option>
                  <option>Capacitación LPIC</option>
                  <option>Otro</option>
                </select>
              </div>
              <div>
                <label className="font-mono text-[10px] text-[#8A8D94] tracking-[1.5px]">MENSAJE</label>
                <textarea name="message" rows={3} placeholder="Cuéntanos sobre tu infraestructura actual…" required
                  className="w-full mt-1.5 px-3 py-3 bg-[#0B0B0D] border border-white/[0.13] rounded-lg text-sm text-white placeholder-[#8A8D94] focus:outline-none focus:border-[#E8232E] transition-colors resize-none" />
              </div>
              <button type="submit" className="bg-[#E8232E] hover:bg-[#C41D27] text-white py-3.5 rounded-lg text-[15px] font-medium transition-colors mt-1">
                Solicitar diagnóstico →
              </button>
              <div className="font-mono text-[10px] text-[#8A8D94] tracking-wider text-center">
                ENVÍO CIFRADO · NO COMPARTIMOS DATOS · LEY 29733
              </div>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
