import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";
import Link from "next/link";

const STATS = [
  { value: "50%", label: "Reducción de costos en llamadas" },
  { value: "+200", label: "Extensiones desplegadas" },
  { value: "4K", label: "Usuarios activos" },
  { value: "99.9%", label: "Uptime garantizado" },
];

const FEATURES = [
  {
    title: "Centralita IP (PBX)",
    desc: "Implementamos Issabel/Asterisk como centralita virtual. IVR, colas, grabación de llamadas, reportes de uso y extensiones ilimitadas.",
  },
  {
    title: "Telefonía en la Nube",
    desc: "Solución hosted: sin hardware en su oficina. Extensiones accesibles desde cualquier lugar con softphone o teléfono físico.",
  },
  {
    title: "Troncales SIP",
    desc: "Integración con proveedores SIP locales e internacionales para reducir el costo de llamadas hasta un 60% respecto a telefonía tradicional.",
  },
  {
    title: "Teléfonos IP Yealink",
    desc: "Suministro, configuración y soporte de equipos Yealink T4x, T5x y terminales inalámbricos W60B para cualquier escala.",
  },
  {
    title: "Video Conferencia",
    desc: "Integración con Jitsi Meet y salas de conferencia SIP para reuniones internas y externas sin costos por licencia.",
  },
  {
    title: "Softphones & Apps Móviles",
    desc: "Configuración de Zoiper, Linphone o apps corporativas para que su equipo atienda llamadas desde celular o PC.",
  },
];

const PLATFORMS = [
  {
    name: "Issabel PBX",
    desc: "Distribución open-source basada en Asterisk. Panel web completo con reportes CDR, grabación y estadísticas en tiempo real.",
    badge: "Recomendado",
  },
  {
    name: "FreePBX / Asterisk",
    desc: "Motor de telefonía más extendido del mundo. Ideal para integraciones custom con CRM, ERP o sistemas propietarios.",
    badge: "Enterprise",
  },
  {
    name: "3CX",
    desc: "PBX comercial con app móvil nativa, videoconferencia integrada y despliegue en nube o local.",
    badge: "SaaS",
  },
];

const PLANS = [
  {
    name: "Starter",
    users: "Hasta 10 extensiones",
    price: "Desde $299",
    period: "instalación única",
    items: [
      "Issabel PBX instalado",
      "Configuración de troncal SIP",
      "IVR básico (2 niveles)",
      "Capacitación de administrador",
      "Soporte 30 días incluido",
    ],
  },
  {
    name: "Business",
    users: "Hasta 50 extensiones",
    price: "Desde $799",
    period: "instalación única",
    items: [
      "Todo lo de Starter",
      "Colas de llamadas ACD",
      "Grabación de llamadas",
      "Reportes CDR avanzados",
      "Integración con CRM",
      "Soporte 90 días incluido",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    users: "Extensiones ilimitadas",
    price: "A medida",
    period: "proyecto",
    items: [
      "Todo lo de Business",
      "Alta disponibilidad (HA)",
      "Multi-sede y multi-troncal",
      "SLA contractual 4h",
      "Soporte anual incluido",
    ],
  },
];

function TelefoniaSvg() {
  return (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* PBX Server box */}
      <rect x="160" y="100" width="100" height="60" rx="6" fill="#1E1F26" stroke="#E8232E" strokeWidth="1.5" />
      <text x="210" y="126" fill="#FFFFFF" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ISSABEL</text>
      <text x="210" y="140" fill="#8A8D94" fontSize="7" textAnchor="middle">PBX</text>
      {[0,1,2].map(i => (
        <rect key={i} x={170 + i*12} y="150" width="8" height="4" rx="1" fill="#E8232E" opacity="0.6" />
      ))}
      <rect x="210" y="150" width="8" height="4" rx="1" fill="#22C55E" opacity="0.8" />

      {/* Cloud */}
      <ellipse cx="210" cy="50" rx="35" ry="20" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5" />
      <ellipse cx="190" cy="58" rx="22" ry="14" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5" />
      <ellipse cx="230" cy="58" rx="22" ry="14" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5" />
      <text x="210" y="54" fill="#8A8D94" fontSize="7" textAnchor="middle">Troncal SIP</text>

      {/* Cloud to PBX */}
      <line x1="210" y1="68" x2="210" y2="100" stroke="#E8232E" strokeWidth="1.5" strokeDasharray="4,3" />

      {/* Left phone */}
      <rect x="30" y="115" width="80" height="50" rx="8" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5" />
      <rect x="40" y="122" width="60" height="30" rx="3" fill="#0B0B0D" />
      <text x="70" y="133" fill="#22C55E" fontSize="6" fontFamily="monospace" textAnchor="middle">192.168.1.10</text>
      <text x="70" y="143" fill="#8A8D94" fontSize="6" textAnchor="middle">Ext. 101</text>
      <rect x="42" y="156" width="14" height="4" rx="1" fill="#2A2B30" />
      <rect x="60" y="156" width="14" height="4" rx="1" fill="#E8232E" opacity="0.6" />
      <rect x="78" y="156" width="14" height="4" rx="1" fill="#2A2B30" />
      <text x="70" y="175" fill="#8A8D94" fontSize="7" textAnchor="middle">Yealink T48U</text>

      {/* Right phone */}
      <rect x="310" y="115" width="80" height="50" rx="8" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5" />
      <rect x="320" y="122" width="60" height="30" rx="3" fill="#0B0B0D" />
      <text x="350" y="133" fill="#22C55E" fontSize="6" fontFamily="monospace" textAnchor="middle">192.168.1.22</text>
      <text x="350" y="143" fill="#8A8D94" fontSize="6" textAnchor="middle">Ext. 102</text>
      <rect x="322" y="156" width="14" height="4" rx="1" fill="#2A2B30" />
      <rect x="340" y="156" width="14" height="4" rx="1" fill="#22C55E" opacity="0.6" />
      <rect x="358" y="156" width="14" height="4" rx="1" fill="#2A2B30" />
      <text x="350" y="175" fill="#8A8D94" fontSize="7" textAnchor="middle">Yealink T46U</text>

      {/* Mobile device */}
      <rect x="175" y="200" width="35" height="60" rx="5" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5" />
      <rect x="179" y="206" width="27" height="40" rx="2" fill="#0B0B0D" />
      <text x="192" y="222" fill="#22C55E" fontSize="5" fontFamily="monospace" textAnchor="middle">Zoiper</text>
      <text x="192" y="232" fill="#8A8D94" fontSize="5" textAnchor="middle">Ext. 201</text>
      <circle cx="192" cy="250" r="3" fill="#2A2B30" />

      {/* Remote office */}
      <rect x="230" y="208" width="70" height="45" rx="6" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5" />
      <text x="265" y="228" fill="#8A8D94" fontSize="7" textAnchor="middle">Sede Lima</text>
      <text x="265" y="240" fill="#FFFFFF" fontSize="7" textAnchor="middle" fontWeight="bold">Ext. 3XX</text>
      <text x="265" y="251" fill="#22C55E" fontSize="6" textAnchor="middle">●  Conectado</text>

      {/* Connections */}
      <line x1="110" y1="140" x2="160" y2="140" stroke="#2A2B30" strokeWidth="1.5" />
      <line x1="260" y1="140" x2="310" y2="140" stroke="#2A2B30" strokeWidth="1.5" />
      <line x1="210" y1="160" x2="210" y2="200" stroke="#2A2B30" strokeWidth="1.5" strokeDasharray="3,3" />
      <line x1="237" y1="160" x2="255" y2="208" stroke="#2A2B30" strokeWidth="1.5" strokeDasharray="3,3" />
    </svg>
  );
}

export default function TelefoniaPage() {
  return (
    <>
      <Nav />

      {/* Breadcrumb */}
      <div className="border-b border-[#2A2B30]">
        <div className="max-w-6xl mx-auto px-6 py-3 flex gap-2 text-sm text-[#8A8D94]">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span>/</span>
          <Link href="/#servicios" className="hover:text-white transition-colors">Servicios</Link>
          <span>/</span>
          <span className="text-white">Telefonía IP</span>
        </div>
      </div>

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#E8232E] uppercase mb-4 block">Comunicaciones unificadas</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Telefonía IP &<br />
              <span className="text-[#E8232E]">Centralita PBX</span>
            </h1>
            <p className="text-[#8A8D94] text-lg leading-relaxed mb-8">
              Reemplace su telefonía analógica por una solución IP moderna. Issabel, Asterisk y Yealink para empresas que necesitan comunicaciones confiables y económicas.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {STATS.map((s) => (
                <div key={s.label} className="bg-[#15161A] border border-[#2A2B30] rounded-lg p-4">
                  <div className="text-2xl font-bold text-[#E8232E] mb-1">{s.value}</div>
                  <div className="text-xs text-[#8A8D94]">{s.label}</div>
                </div>
              ))}
            </div>
            <Link
              href="/#contacto"
              className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Solicitar demostración
            </Link>
          </div>
          <div className="hidden md:block">
            <TelefoniaSvg />
          </div>
        </div>
      </section>

      <WeaveDivider />

      {/* Features */}
      <section className="py-20 px-6 bg-[#15161A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Soluciones de telefonía IP</h2>
          <p className="text-[#8A8D94] mb-12 max-w-2xl">
            Desde una pequeña oficina hasta multi-sede con decenas de extensiones, diseñamos la solución correcta para su operación.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-[#0B0B0D] border border-[#2A2B30] rounded-xl p-6 hover:border-[#E8232E]/40 transition-colors">
                <h3 className="font-semibold text-white mb-3">{f.title}</h3>
                <p className="text-sm text-[#8A8D94] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Plataformas que implementamos</h2>
          <p className="text-[#8A8D94] mb-12 max-w-2xl">Seleccionamos la plataforma según su escala, presupuesto e integraciones requeridas.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {PLATFORMS.map((p) => (
              <div key={p.name} className="bg-[#15161A] border border-[#2A2B30] rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-white">{p.name}</h3>
                  <span className="text-xs bg-[#E8232E]/10 text-[#E8232E] border border-[#E8232E]/20 px-2 py-0.5 rounded-full">
                    {p.badge}
                  </span>
                </div>
                <p className="text-sm text-[#8A8D94] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 bg-[#15161A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Planes de implementación</h2>
          <p className="text-[#8A8D94] mb-12">Precios referenciales. Cotización exacta según su infraestructura.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`rounded-xl p-6 border ${
                  p.highlight
                    ? "bg-[#E8232E]/5 border-[#E8232E]/40"
                    : "bg-[#0B0B0D] border-[#2A2B30]"
                }`}
              >
                {p.highlight && (
                  <span className="text-xs bg-[#E8232E] text-white px-3 py-1 rounded-full font-semibold mb-4 inline-block">
                    Más popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-white mb-1">{p.name}</h3>
                <p className="text-xs text-[#8A8D94] mb-4">{p.users}</p>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-[#E8232E]">{p.price}</span>
                  <span className="text-[#8A8D94] text-sm ml-2">/ {p.period}</span>
                </div>
                <ul className="space-y-3">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#8A8D94]">
                      <span className="text-[#E8232E] mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#contacto"
                  className={`mt-8 block text-center py-2.5 rounded-lg font-semibold text-sm transition-colors ${
                    p.highlight
                      ? "bg-[#E8232E] hover:bg-[#C41D27] text-white"
                      : "border border-[#2A2B30] hover:border-[#E8232E]/40 text-white"
                  }`}
                >
                  Solicitar cotización
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[#E8232E]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Deje de pagar por minuto</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Con telefonía IP sus llamadas internas son gratuitas y las externas cuestan una fracción de lo que paga hoy.
          </p>
          <Link
            href="/#contacto"
            className="inline-block bg-white text-[#E8232E] font-bold px-8 py-3 rounded-lg hover:bg-white/90 transition-colors"
          >
            Calcular mi ahorro
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
