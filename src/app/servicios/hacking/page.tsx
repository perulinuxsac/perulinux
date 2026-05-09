import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";
import Link from "next/link";

const STATS = [
  { value: "+120", label: "Auditorías realizadas" },
  { value: "100%", label: "Confidencialidad garantizada" },
  { value: "OWASP", label: "Metodología certificada" },
  { value: "ISO 27001", label: "Marco de referencia" },
];

const SERVICES = [
  {
    title: "Pentest de Infraestructura",
    desc: "Evaluación de servidores, routers, firewalls y servicios de red internos y externos para identificar vectores de ataque reales.",
  },
  {
    title: "Pentest de Aplicaciones Web",
    desc: "Pruebas OWASP Top 10 sobre portales, APIs REST y aplicaciones web. Inyecciones SQL, XSS, CSRF, broken auth y más.",
  },
  {
    title: "Ingeniería Social",
    desc: "Simulación de ataques de phishing, vishing y pretexting para medir la resiliencia humana de su organización.",
  },
  {
    title: "Red Team",
    desc: "Ejercicio avanzado de ataque real coordinado para evaluar la capacidad de detección y respuesta de su equipo de seguridad.",
  },
  {
    title: "Auditoría de Código Fuente",
    desc: "Revisión estática y dinámica del código de sus aplicaciones para detectar vulnerabilidades en etapas tempranas de desarrollo.",
  },
  {
    title: "Análisis de Vulnerabilidades",
    desc: "Escaneo automatizado y validación manual con Nessus, OpenVAS y Nuclei para priorizar riesgos por criticidad.",
  },
];

const METHODOLOGY = [
  { phase: "01", name: "Reconocimiento", desc: "Recopilación pasiva y activa de información del objetivo (OSINT, DNS, puertos)." },
  { phase: "02", name: "Enumeración", desc: "Identificación de servicios, versiones y usuarios mediante técnicas activas controladas." },
  { phase: "03", name: "Explotación", desc: "Intento controlado de vulnerabilidades identificadas para confirmar su explotabilidad real." },
  { phase: "04", name: "Post-explotación", desc: "Evaluación del impacto: pivoting, escalada de privilegios y acceso a datos sensibles." },
  { phase: "05", name: "Reporte", desc: "Informe técnico y ejecutivo con hallazgos, CVSS score, evidencias y plan de remediación." },
  { phase: "06", name: "Remediación", desc: "Acompañamiento al equipo técnico para corregir vulnerabilidades y verificar el cierre." },
];

const TOOLS = ["Kali Linux", "Metasploit", "Burp Suite Pro", "Nmap", "Nessus", "Nuclei", "SQLMap", "Hydra", "Mimikatz", "BloodHound", "Cobalt Strike", "Wireshark"];

const FAQS = [
  {
    q: "¿Sus pruebas afectarán la continuidad operativa?",
    a: "No. Coordinamos ventanas de mantenimiento y limitamos el impacto al mínimo. Las pruebas se realizan en entorno controlado o fuera de horario productivo según acuerdo.",
  },
  {
    q: "¿Qué diferencia a un pentest de un escaneo automático?",
    a: "Un pentest incluye validación manual, creatividad del atacante y explotación real de cadenas de vulnerabilidades. Un escaneo solo reporta posibles problemas sin confirmar su impacto.",
  },
  {
    q: "¿El equipo cuenta con certificaciones?",
    a: "Sí. Nuestros consultores tienen certificaciones CEH, OSCP y experiencia comprobada en entornos reales de ataque y defensa.",
  },
  {
    q: "¿Qué información necesitan para comenzar?",
    a: "Un acuerdo de confidencialidad (NDA) firmado y un alcance definido (IPs, dominios, aplicaciones). Nosotros guiamos el proceso de scoping sin costo adicional.",
  },
];

function HackingSvg() {
  return (
    <svg viewBox="0 0 420 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* Terminal background */}
      <rect x="20" y="20" width="260" height="180" rx="8" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5" />
      {/* Terminal title bar */}
      <rect x="20" y="20" width="260" height="28" rx="8" fill="#1E1F26" />
      <rect x="20" y="36" width="260" height="12" fill="#1E1F26" />
      <circle cx="38" cy="34" r="5" fill="#E8232E" />
      <circle cx="54" cy="34" r="5" fill="#F59E0B" />
      <circle cx="70" cy="34" r="5" fill="#22C55E" />
      <text x="105" y="38" fill="#8A8D94" fontSize="9" fontFamily="monospace">kali@pentest:~#</text>
      {/* Terminal lines */}
      <text x="32" y="68" fill="#22C55E" fontSize="8" fontFamily="monospace">$ nmap -sV -O 192.168.1.0/24</text>
      <text x="32" y="82" fill="#8A8D94" fontSize="8" fontFamily="monospace">Starting Nmap 7.94...</text>
      <text x="32" y="96" fill="#8A8D94" fontSize="8" fontFamily="monospace">Host: 192.168.1.10  Status: Up</text>
      <text x="32" y="110" fill="#E8232E" fontSize="8" fontFamily="monospace">PORT    STATE  SERVICE  VERSION</text>
      <text x="32" y="124" fill="#FFFFFF" fontSize="8" fontFamily="monospace">22/tcp  open   ssh      OpenSSH 7.9</text>
      <text x="32" y="138" fill="#FFFFFF" fontSize="8" fontFamily="monospace">80/tcp  open   http     Apache 2.4.38</text>
      <text x="32" y="152" fill="#F59E0B" fontSize="8" fontFamily="monospace">443/tcp open   https    ← VULN</text>
      <text x="32" y="166" fill="#22C55E" fontSize="8" fontFamily="monospace">$ _</text>
      <rect x="32" y="158" width="5" height="9" fill="#22C55E" opacity="0.8" />

      {/* Shield */}
      <path d="M310 40 L380 40 L395 80 L345 120 L295 80 Z" fill="#1E1F26" stroke="#E8232E" strokeWidth="1.5" />
      <path d="M320 55 L370 55 L382 82 L345 108 L308 82 Z" fill="#15161A" />
      <text x="345" y="78" fill="#E8232E" fontSize="20" fontFamily="monospace" textAnchor="middle">✓</text>
      <text x="345" y="92" fill="#8A8D94" fontSize="7" textAnchor="middle">AUDITED</text>

      {/* Risk chart */}
      <rect x="295" y="140" width="120" height="70" rx="6" fill="#15161A" stroke="#2A2B30" strokeWidth="1" />
      <text x="305" y="156" fill="#8A8D94" fontSize="7">Riesgo por categoría</text>
      <rect x="305" y="162" width="60" height="6" rx="2" fill="#E8232E" />
      <text x="370" y="168" fill="#E8232E" fontSize="6">CRÍTICO</text>
      <rect x="305" y="174" width="40" height="6" rx="2" fill="#F59E0B" />
      <text x="350" y="180" fill="#F59E0B" fontSize="6">ALTO</text>
      <rect x="305" y="186" width="25" height="6" rx="2" fill="#3B82F6" />
      <text x="335" y="192" fill="#3B82F6" fontSize="6">MEDIO</text>
      <rect x="305" y="198" width="12" height="6" rx="2" fill="#22C55E" />
      <text x="322" y="204" fill="#22C55E" fontSize="6">BAJO</text>

      {/* Arrow connecting terminal to shield */}
      <path d="M285 110 Q290 80 295 75" stroke="#E8232E" strokeWidth="1.5" strokeDasharray="4,3" markerEnd="url(#arrowRed)" />
      <defs>
        <marker id="arrowRed" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#E8232E" />
        </marker>
      </defs>

      {/* Decorative dots */}
      {[0,1,2,3,4].map(i => (
        <circle key={i} cx={30 + i * 18} cy={220} r="2" fill="#2A2B30" />
      ))}
      <circle cx="30" cy="220" r="3" fill="#E8232E" />
    </svg>
  );
}

export default function HackingPage() {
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
          <span className="text-white">Hacking Ético</span>
        </div>
      </div>

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#E8232E] uppercase mb-4 block">Ciberseguridad ofensiva</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Hacking Ético &<br />
              <span className="text-[#E8232E]">Pentesting</span>
            </h1>
            <p className="text-[#8A8D94] text-lg leading-relaxed mb-8">
              Encontramos sus vulnerabilidades antes que los atacantes. Pruebas de penetración profesionales bajo metodología OWASP con reporte ejecutivo y plan de remediación.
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
              Solicitar auditoría
            </Link>
          </div>
          <div className="hidden md:block">
            <HackingSvg />
          </div>
        </div>
      </section>

      <WeaveDivider />

      {/* Services grid */}
      <section className="py-20 px-6 bg-[#15161A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Servicios de seguridad ofensiva</h2>
          <p className="text-[#8A8D94] mb-12 max-w-2xl">
            Cubrimos todos los vectores de ataque relevantes para organizaciones peruanas, desde infraestructura hasta el factor humano.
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

      {/* Methodology */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Metodología de trabajo</h2>
          <p className="text-[#8A8D94] mb-12 max-w-2xl">Seguimos un proceso estructurado alineado con PTES, OWASP Testing Guide y NIST SP 800-115.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {METHODOLOGY.map((m) => (
              <div key={m.phase} className="relative bg-[#15161A] border border-[#2A2B30] rounded-xl p-6">
                <span className="text-4xl font-bold text-[#E8232E]/20 absolute top-4 right-6 font-mono">{m.phase}</span>
                <h3 className="font-semibold text-white mb-2">{m.name}</h3>
                <p className="text-sm text-[#8A8D94] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-16 px-6 bg-[#15161A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Herramientas especializadas</h2>
          <div className="flex flex-wrap gap-3">
            {TOOLS.map((t) => (
              <span key={t} className="bg-[#0B0B0D] border border-[#2A2B30] text-sm text-[#8A8D94] px-4 py-2 rounded-full font-mono">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">Preguntas frecuentes</h2>
          <div className="divide-y divide-[#2A2B30]">
            {FAQS.map((f) => (
              <div key={f.q} className="py-6">
                <h3 className="font-semibold text-white mb-3">{f.q}</h3>
                <p className="text-[#8A8D94] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[#E8232E]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">¿Cuán segura es su organización?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Solicite una evaluación inicial gratuita. Le diremos en 48 horas qué tan expuestos están sus sistemas.
          </p>
          <Link
            href="/#contacto"
            className="inline-block bg-white text-[#E8232E] font-bold px-8 py-3 rounded-lg hover:bg-white/90 transition-colors"
          >
            Agendar evaluación gratuita
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
