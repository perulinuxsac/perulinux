import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";

export const metadata = { title: "Correo Corporativo Zimbra — PeruLinux", description: "Implementación y migración de Zimbra y Zextras Carbonio. Antispam, archivado legal y alta disponibilidad para empresas peruanas." };

const FEATURES = [
  { icon: "✉", title: "Zimbra & Carbonio", desc: "Suite completa de correo, calendario, contactos y videoconferencia. 100% open source." },
  { icon: "🛡", title: "Antispam avanzado", desc: "SpamAssassin + Amavis + ClamAV. Filtros bayesianos entrenados para correo en español." },
  { icon: "📁", title: "Archivado legal", desc: "Retención de correos según normativa peruana. Búsqueda forense y exportación eDiscovery." },
  { icon: "⚡", title: "Alta disponibilidad", desc: "Cluster activo-activo con HAProxy. Failover automático en menos de 30 segundos." },
  { icon: "🔒", title: "Cifrado TLS/S/MIME", desc: "TLS 1.3 en tránsito, S/MIME para firma y cifrado de mensajes. DKIM, SPF, DMARC configurados." },
  { icon: "🔄", title: "Migración sin corte", desc: "Migración desde Exchange, Office 365, Google Workspace o cualquier servidor IMAP." },
];

const PLANS = [
  { name: "Starter", users: "Hasta 100 usuarios", price: "Desde $2,800", features: ["Zimbra Open Source","Antispam básico","Soporte L1/L2","Capacitación equipo TI"] },
  { name: "Business", users: "100–1,000 usuarios", price: "Desde $6,500", features: ["Zimbra Network Edition","Antispam avanzado + archivado","HA con HAProxy","Soporte L3 24/7","Migración incluida"], highlight: true },
  { name: "Enterprise", users: "+1,000 usuarios", price: "A medida", features: ["Zextras Carbonio","Cluster multi-nodo","Archivado legal","SLA 99.99%","NOC dedicado"] },
];

export default function CorreoPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-[#15161A] border-b border-white/[0.08] py-16">
          <div className="max-w-[1320px] mx-auto px-12">
            <div className="text-xs text-[#8A8D94] mb-4 font-mono">
              <Link href="/" className="hover:text-white transition-colors">Inicio</Link> <span className="mx-2">/</span>
              <Link href="/#servicios" className="hover:text-white transition-colors">Servicios</Link> <span className="mx-2">/</span>
              <span className="text-white">Correo corporativo</span>
            </div>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">// 03 · SERVICIOS TI</div>
                <h1 className="text-[clamp(40px,5vw,72px)] font-black leading-[1.04] tracking-tight mb-4">
                  Correo corporativo <em className="text-[#E8232E] not-italic">sin depender de Microsoft.</em>
                </h1>
                <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
                  Zimbra y Zextras Carbonio. Correo, calendario y colaboración con antispam avanzado, archivado legal y soporte en español 24/7.
                </p>
                <div className="flex flex-wrap gap-10 mb-8">
                  {[["18,000+","Cuentas gestionadas"],["99.95%","Uptime promedio"],["< 20min","Tiempo de respuesta soporte"],["0","Dependencia de Microsoft"]].map(([n,l])=>(
                    <div key={l}><div className="text-xl font-black text-[#E8232E]">{n}</div><div className="text-xs text-[#8A8D94] mt-0.5">{l}</div></div>
                  ))}
                </div>
                <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Cotizar implementación →
                </Link>
              </div>
              {/* SVG */}
              <div className="flex justify-center">
                <svg viewBox="0 0 380 300" className="w-full max-w-sm opacity-90">
                  <rect x="40" y="80" width="300" height="180" rx="12" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5"/>
                  <rect x="40" y="80" width="300" height="40" rx="12" fill="#1E1F26"/>
                  <rect x="40" y="108" width="300" height="12" fill="#1E1F26"/>
                  <circle cx="62" cy="100" r="6" fill="#E8232E"/>
                  <circle cx="80" cy="100" r="6" fill="#F59E0B" opacity="0.5"/>
                  <circle cx="98" cy="100" r="6" fill="#22C55E" opacity="0.5"/>
                  <text x="210" y="104" textAnchor="middle" fill="#8A8D94" fontSize="10" fontFamily="monospace">webmail.empresa.pe</text>
                  {[0,1,2,3].map(i=>(
                    <g key={i}>
                      <rect x="55" y={135+i*38} width="270" height="30" rx="4" fill={i===0?"#E8232E":"transparent"} stroke={i===0?"#E8232E":"#2A2B30"} strokeWidth="1"/>
                      <circle cx="72" cy={150+i*38} r="8" fill={i===0?"rgba(255,255,255,0.2)":"#2A2B30"}/>
                      <rect x="88" y={143+i*38} width="120" height="5" rx="2" fill={i===0?"rgba(255,255,255,0.6)":"#2A2B30"}/>
                      <rect x="88" y={153+i*38} width="80" height="4" rx="1" fill={i===0?"rgba(255,255,255,0.3)":"#1E1F26"}/>
                      <text x="300" y={152+i*38} textAnchor="end" fill={i===0?"rgba(255,255,255,0.5)":"#8A8D94"} fontSize="9" fontFamily="monospace">09:0{i}</text>
                    </g>
                  ))}
                  <g>
                    <rect x="60" y="20" width="60" height="40" rx="6" fill="#1E1F26" stroke="#E8232E" strokeWidth="1"/>
                    <text x="90" y="36" textAnchor="middle" fill="#E8232E" fontSize="8" fontFamily="monospace">DKIM</text>
                    <text x="90" y="48" textAnchor="middle" fill="#8A8D94" fontSize="8" fontFamily="monospace">SPF</text>
                    <rect x="160" y="20" width="60" height="40" rx="6" fill="#1E1F26" stroke="#22C55E" strokeWidth="1"/>
                    <text x="190" y="36" textAnchor="middle" fill="#22C55E" fontSize="8" fontFamily="monospace">TLS 1.3</text>
                    <text x="190" y="48" textAnchor="middle" fill="#8A8D94" fontSize="8" fontFamily="monospace">S/MIME</text>
                    <rect x="260" y="20" width="60" height="40" rx="6" fill="#1E1F26" stroke="#F59E0B" strokeWidth="1"/>
                    <text x="290" y="36" textAnchor="middle" fill="#F59E0B" fontSize="8" fontFamily="monospace">SPAM</text>
                    <text x="290" y="48" textAnchor="middle" fill="#8A8D94" fontSize="8" fontFamily="monospace">FILTER</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <WeaveDivider />
        <section className="max-w-[1320px] mx-auto px-12 py-20">
          <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">FUNCIONALIDADES</div>
          <h2 className="text-3xl font-black mb-10">Todo lo que necesita tu empresa</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f)=>(
              <div key={f.title} className="bg-[#15161A] border border-white/[0.08] rounded-xl p-6 hover:border-[#E8232E]/30 transition-colors">
                <div className="text-2xl mb-3">{f.icon}</div>
                <div className="font-bold mb-2">{f.title}</div>
                <div className="text-[#8A8D94] text-sm leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="bg-[#15161A] border-y border-white/[0.08] py-20">
          <div className="max-w-[1320px] mx-auto px-12">
            <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2 text-center">PLANES</div>
            <h2 className="text-3xl font-black mb-10 text-center">Elige según tu tamaño</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {PLANS.map((p)=>(
                <div key={p.name} className={`relative rounded-xl p-7 border ${p.highlight?"bg-white text-[#0B0B0D] border-white":"bg-[#0B0B0D] border-white/[0.08]"}`}>
                  {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E8232E] text-white text-xs px-3 py-1 rounded-full font-mono tracking-wider">MÁS POPULAR</div>}
                  <div className={`font-mono text-[11px] tracking-[2px] mb-1 ${p.highlight?"text-[#E8232E]":"text-[#E8232E]"}`}>{p.name.toUpperCase()}</div>
                  <div className={`text-sm mb-2 ${p.highlight?"text-[#8A8D94]":"text-[#8A8D94]"}`}>{p.users}</div>
                  <div className="text-2xl font-black mb-5">{p.price}</div>
                  <ul className="space-y-2 mb-6">
                    {p.features.map((f)=>(
                      <li key={f} className={`flex items-center gap-2 text-sm ${p.highlight?"text-[#0B0B0D]":"text-white/80"}`}>
                        <span className="text-[#E8232E] font-bold">✓</span>{f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/#contacto" className={`block text-center py-2.5 rounded-lg text-sm font-medium transition-colors ${p.highlight?"bg-[#E8232E] text-white hover:bg-[#C41D27]":"border border-white/20 text-white hover:border-white/40"}`}>
                    Cotizar →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-20 max-w-xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-black mb-3">¿Listo para liberarte de Microsoft?</h2>
          <p className="text-[#8A8D94] text-sm mb-6">Migramos tus buzones sin perder un solo correo. Diagnóstico gratuito en 48 horas.</p>
          <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-8 py-3 rounded-lg font-semibold transition-colors">Solicitar diagnóstico gratuito →</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
