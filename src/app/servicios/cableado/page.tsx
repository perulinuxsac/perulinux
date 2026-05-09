import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";
import Link from "next/link";

const STATS = [
  { value: "+80", label: "Proyectos ejecutados" },
  { value: "Cat6A", label: "Estándar mínimo instalado" },
  { value: "ANSI/TIA", label: "Normativa aplicada" },
  { value: "25 años", label: "Garantía de sistema" },
];

const SERVICES = [
  {
    title: "Cableado Horizontal Cat6A",
    desc: "Instalación certificada Cat6A para soportar 10 Gigabit Ethernet hasta 100 metros. Ideal para data centers y oficinas de alta demanda.",
  },
  {
    title: "Fibra Óptica",
    desc: "Tendido de fibra monomodo y multimodo para backbone de campus, inter-pisos y enlaces de larga distancia con certificación OTDR.",
  },
  {
    title: "Data Center & Cuartos de Telecomunicaciones",
    desc: "Diseño y montaje de TRs con rack, patch panel, canaletas, UPS y organización de cable según ANSI/TIA-942.",
  },
  {
    title: "Canalización y Tendido",
    desc: "Instalación de bandejas metálicas, electroductos, canaletas plásticas y tuberías conduit para protección y organización del cableado.",
  },
  {
    title: "Certificación de Red",
    desc: "Pruebas con equipos Fluke DSX-8000 para certificar cada enlace según estándar Cat6A/Cat6. Entrega de reportes por punto.",
  },
  {
    title: "Cableado Eléctrico regulado",
    desc: "Circuitos eléctricos independientes para equipos TI, tomacorrientes regulados y tableros de distribución dedicados.",
  },
];

const STANDARDS = [
  { code: "ANSI/TIA-568", desc: "Cableado de telecomunicaciones para edificios comerciales" },
  { code: "ANSI/TIA-569", desc: "Espacios y vías de telecomunicaciones" },
  { code: "ANSI/TIA-606", desc: "Estándares de administración para infraestructura" },
  { code: "ANSI/TIA-942", desc: "Infraestructura de telecomunicaciones para data centers" },
  { code: "ISO/IEC 11801", desc: "Cableado de telecomunicaciones de sitios en general" },
  { code: "NEC / NTP 370.001", desc: "Reglamentación eléctrica nacional aplicable" },
];

const PROCESS = [
  { step: "01", title: "Levantamiento de planos", desc: "Visita técnica para relevar la planta física, número de puntos requeridos y rutas de canalización." },
  { step: "02", title: "Diseño de infraestructura", desc: "Elaboración de planos de cableado, especificación de materiales y presupuesto detallado." },
  { step: "03", title: "Instalación certificada", desc: "Tendido por personal calificado siguiendo normativa TIA. Sin improvisaciones ni empalmes no documentados." },
  { step: "04", title: "Certificación Fluke", desc: "Prueba de cada enlace con Fluke DSX-8000. Entrega de reportes por punto con aprobación o falla." },
  { step: "05", title: "Documentación", desc: "Etiquetado de todos los puntos, planos as-built actualizados y manual de administración de la red." },
  { step: "06", title: "Garantía 25 años", desc: "Garantía de sistema del fabricante sobre materiales y rendimiento, válida cuando se usa cableado certificado." },
];

function CableadoSvg() {
  return (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* Building outline */}
      <rect x="30" y="40" width="160" height="220" rx="4" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5" />
      {/* Floors */}
      <line x1="30" y1="115" x2="190" y2="115" stroke="#2A2B30" strokeWidth="1" />
      <line x1="30" y1="190" x2="190" y2="190" stroke="#2A2B30" strokeWidth="1" />

      {/* Floor labels */}
      <text x="40" y="80" fill="#8A8D94" fontSize="7">Piso 3</text>
      <text x="40" y="155" fill="#8A8D94" fontSize="7">Piso 2</text>
      <text x="40" y="230" fill="#8A8D94" fontSize="7">Piso 1</text>

      {/* TR Room (data room on each floor) */}
      <rect x="150" y="52" width="28" height="52" rx="3" fill="#1E1F26" stroke="#E8232E" strokeWidth="1" />
      <text x="164" y="68" fill="#E8232E" fontSize="5" textAnchor="middle">TR</text>
      <rect x="155" y="72" width="18" height="4" rx="1" fill="#2A2B30" />
      <rect x="155" y="80" width="18" height="4" rx="1" fill="#2A2B30" />
      <rect x="155" y="88" width="18" height="4" rx="1" fill="#2A2B30" />

      <rect x="150" y="127" width="28" height="52" rx="3" fill="#1E1F26" stroke="#E8232E" strokeWidth="1" />
      <text x="164" y="143" fill="#E8232E" fontSize="5" textAnchor="middle">TR</text>
      <rect x="155" y="147" width="18" height="4" rx="1" fill="#2A2B30" />
      <rect x="155" y="155" width="18" height="4" rx="1" fill="#2A2B30" />
      <rect x="155" y="163" width="18" height="4" rx="1" fill="#2A2B30" />

      {/* MDF Room (basement/ground floor data center) */}
      <rect x="140" y="202" width="40" height="55" rx="3" fill="#1E1F26" stroke="#E8232E" strokeWidth="2" />
      <text x="160" y="220" fill="#E8232E" fontSize="5" textAnchor="middle" fontWeight="bold">MDF</text>
      <rect x="146" y="224" width="28" height="4" rx="1" fill="#E8232E" opacity="0.4" />
      <rect x="146" y="232" width="28" height="4" rx="1" fill="#E8232E" opacity="0.4" />
      <rect x="146" y="240" width="28" height="4" rx="1" fill="#2A2B30" />
      <rect x="146" y="248" width="28" height="4" rx="1" fill="#2A2B30" />

      {/* Vertical backbone (fibra óptica) */}
      <line x1="148" y1="104" x2="148" y2="202" stroke="#F59E0B" strokeWidth="2.5" />
      <text x="140" y="158" fill="#F59E0B" fontSize="5" textAnchor="middle" transform="rotate(-90,140,158)">FIBRA</text>

      {/* Workstations on each floor */}
      {[65, 140, 215].map((y, fi) => (
        [40, 70, 100, 130].map((x, wi) => (
          <g key={`${fi}-${wi}`}>
            <rect x={x} y={y+5} width={16} height={11} rx="1" fill="#0B0B0D" stroke="#2A2B30" strokeWidth="0.8" />
            <rect x={x+2} y={y+2} width={12} height={8} rx="1" fill="#0B0B0D" stroke="#2A2B30" strokeWidth="0.8" />
            {/* Cable run */}
            <line x1={x+8} y1={y+5} x2={x+8} y2={y-5} stroke="#3B82F6" strokeWidth="0.8" strokeDasharray="2,2" />
          </g>
        ))
      ))}

      {/* Legend / right panel */}
      <rect x="210" y="40" width="180" height="220" rx="6" fill="#15161A" stroke="#2A2B30" strokeWidth="1" />
      <text x="225" y="62" fill="#FFFFFF" fontSize="9" fontWeight="bold">Infraestructura</text>

      {/* Cat6A */}
      <line x1="225" y1="80" x2="255" y2="80" stroke="#3B82F6" strokeWidth="2" />
      <text x="262" y="84" fill="#8A8D94" fontSize="8">Cat6A horizontal</text>

      {/* Fibra */}
      <line x1="225" y1="98" x2="255" y2="98" stroke="#F59E0B" strokeWidth="2" />
      <text x="262" y="102" fill="#8A8D94" fontSize="8">Fibra óptica backbone</text>

      {/* TR */}
      <rect x="225" y="110" width="12" height="10" rx="1" fill="#1E1F26" stroke="#E8232E" strokeWidth="1" />
      <text x="244" y="119" fill="#8A8D94" fontSize="8">Telecomunicaciones (TR)</text>

      {/* MDF */}
      <rect x="225" y="128" width="12" height="12" rx="1" fill="#1E1F26" stroke="#E8232E" strokeWidth="2" />
      <text x="244" y="138" fill="#8A8D94" fontSize="8">Main Distribution Frame</text>

      {/* Fluke certification badge */}
      <rect x="220" y="160" width="160" height="85" rx="6" fill="#0B0B0D" stroke="#22C55E" strokeWidth="1" />
      <text x="300" y="182" fill="#22C55E" fontSize="8" textAnchor="middle" fontWeight="bold">✓ CERTIFICADO FLUKE DSX-8000</text>
      <text x="300" y="198" fill="#8A8D94" fontSize="7" textAnchor="middle">Enlace 1 — Cat6A</text>
      <text x="300" y="210" fill="#FFFFFF" fontSize="7" textAnchor="middle">Wiremap: PASS</text>
      <text x="300" y="222" fill="#FFFFFF" fontSize="7" textAnchor="middle">Insertion Loss: PASS</text>
      <text x="300" y="234" fill="#FFFFFF" fontSize="7" textAnchor="middle">NEXT: PASS  |  ANEXT: PASS</text>
    </svg>
  );
}

export default function CableadoPage() {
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
          <span className="text-white">Cableado Estructurado</span>
        </div>
      </div>

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#E8232E] uppercase mb-4 block">Infraestructura física de red</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Cableado<br />
              <span className="text-[#E8232E]">Estructurado</span>
            </h1>
            <p className="text-[#8A8D94] text-lg leading-relaxed mb-8">
              Diseño e instalación de infraestructura de red certificada bajo normas ANSI/TIA. Cat6A, fibra óptica y data centers con garantía de 25 años de sistema.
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
              Solicitar visita técnica
            </Link>
          </div>
          <div className="hidden md:block">
            <CableadoSvg />
          </div>
        </div>
      </section>

      <WeaveDivider />

      {/* Services */}
      <section className="py-20 px-6 bg-[#15161A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Servicios de infraestructura</h2>
          <p className="text-[#8A8D94] mb-12 max-w-2xl">
            Cubrimos todos los componentes de la capa física: cobre, fibra, canalización y salas técnicas.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div key={s.title} className="bg-[#0B0B0D] border border-[#2A2B30] rounded-xl p-6 hover:border-[#E8232E]/40 transition-colors">
                <h3 className="font-semibold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-[#8A8D94] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Proceso de trabajo</h2>
          <p className="text-[#8A8D94] mb-12 max-w-2xl">Cada proyecto sigue un proceso documentado desde el diseño hasta la certificación final.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS.map((p) => (
              <div key={p.step} className="relative bg-[#15161A] border border-[#2A2B30] rounded-xl p-6">
                <span className="text-4xl font-bold text-[#E8232E]/20 absolute top-4 right-6 font-mono">{p.step}</span>
                <h3 className="font-semibold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-[#8A8D94] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-20 px-6 bg-[#15161A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Normativas que aplicamos</h2>
          <p className="text-[#8A8D94] mb-12 max-w-2xl">
            Trabajamos bajo las normas internacionales vigentes para garantizar interoperabilidad, rendimiento y validez de la garantía de sistema.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2A2B30]">
                  <th className="text-left py-3 px-4 text-xs font-mono text-[#E8232E] uppercase tracking-widest">Norma</th>
                  <th className="text-left py-3 px-4 text-xs font-mono text-[#E8232E] uppercase tracking-widest">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A2B30]">
                {STANDARDS.map((s) => (
                  <tr key={s.code} className="hover:bg-[#0B0B0D] transition-colors">
                    <td className="py-4 px-4 font-mono text-sm text-white whitespace-nowrap">{s.code}</td>
                    <td className="py-4 px-4 text-sm text-[#8A8D94]">{s.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Certifier highlight */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto bg-[#15161A] border border-[#22C55E]/30 rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-3">Certificación con Fluke DSX-8000</h2>
              <p className="text-[#8A8D94] leading-relaxed mb-4">
                Cada enlace instalado es certificado con el Fluke DSX-8000, el analizador de referencia para Cat6A/8. Entregamos reporte de certificación por punto: Wiremap, IL, NEXT, ANEXT, PS-ANEXT y más.
              </p>
              <p className="text-sm text-[#8A8D94]">
                Sin certificación, no hay garantía de sistema. Sin garantía de sistema, su inversión en cableado no está protegida.
              </p>
            </div>
            <div className="bg-[#0B0B0D] border border-[#22C55E]/20 rounded-xl p-6 min-w-[180px] text-center">
              <div className="text-4xl font-bold text-[#22C55E] mb-2">100%</div>
              <div className="text-sm text-[#8A8D94]">de enlaces certificados con Fluke</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[#E8232E]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">¿Planificando una nueva sede o renovación?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Le acompañamos desde el diseño hasta la certificación. Visita técnica sin costo para proyectos en Lima.
          </p>
          <Link
            href="/#contacto"
            className="inline-block bg-white text-[#E8232E] font-bold px-8 py-3 rounded-lg hover:bg-white/90 transition-colors"
          >
            Solicitar visita técnica
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
