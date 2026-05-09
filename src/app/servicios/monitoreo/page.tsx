import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";

export const metadata = { title: "Monitoreo de Infraestructura Zabbix — PeruLinux", description: "Zabbix enterprise con dashboards a medida, alertas multicanal y SLA reporting para data centers en producción." };

const FEATURES = [
  { title: "Templates a medida", desc: "Templates personalizados para Proxmox, Zimbra, pfSense, Cisco, HPE y cualquier dispositivo SNMP." },
  { title: "Alertas multicanal", desc: "Notificaciones por correo, SMS, WhatsApp, Telegram y PagerDuty. Escalamiento automático." },
  { title: "Dashboards ejecutivos", desc: "Vistas en tiempo real para gerencia técnica y directivos. KPIs de disponibilidad y SLA." },
  { title: "Autodiscovery", desc: "Descubrimiento automático de hosts, interfaces y servicios en tu red." },
  { title: "SLA Reporting", desc: "Reportes mensuales de disponibilidad por servicio. Evidencia para auditorías y contratos." },
  { title: "NOC 24/7 opcional", desc: "Centro de operaciones con ingenieros certificados Zabbix monitoreando tu infraestructura." },
];

export default function MonitoreoPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-[#15161A] border-b border-white/[0.08] py-16">
          <div className="max-w-[1320px] mx-auto px-12">
            <div className="text-xs text-[#8A8D94] mb-4 font-mono">
              <Link href="/" className="hover:text-white transition-colors">Inicio</Link> <span className="mx-2">/</span>
              <Link href="/#servicios" className="hover:text-white transition-colors">Servicios</Link> <span className="mx-2">/</span>
              <span className="text-white">Monitoreo de infraestructura</span>
            </div>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">// 04 · SERVICIOS TI</div>
                <h1 className="text-[clamp(40px,5vw,72px)] font-black leading-[1.04] tracking-tight mb-4">
                  Ve todo lo que pasa en tu red, <em className="text-[#E8232E] not-italic">en tiempo real.</em>
                </h1>
                <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
                  Zabbix enterprise con 5,000+ métricas, alertas inteligentes y dashboards para directivos. Detectamos problemas antes de que afecten a tus usuarios.
                </p>
                <div className="flex flex-wrap gap-10 mb-8">
                  {[["5,000+","Métricas simultáneas"],["< 1min","Tiempo de detección"],["15min","SLA de respuesta NOC"],["99.9%","Disponibilidad plataforma"]].map(([n,l])=>(
                    <div key={l}><div className="text-xl font-black text-[#E8232E]">{n}</div><div className="text-xs text-[#8A8D94] mt-0.5">{l}</div></div>
                  ))}
                </div>
                <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Ver demo del dashboard →
                </Link>
              </div>
              {/* Dashboard SVG */}
              <div className="flex justify-center">
                <svg viewBox="0 0 400 300" className="w-full max-w-md opacity-90">
                  <rect x="20" y="20" width="360" height="260" rx="10" fill="#0B0B0D" stroke="#2A2B30" strokeWidth="1.5"/>
                  <rect x="20" y="20" width="360" height="32" rx="10" fill="#15161A"/>
                  <rect x="20" y="40" width="360" height="12" fill="#15161A"/>
                  <text x="200" y="38" textAnchor="middle" fill="#8A8D94" fontSize="10" fontFamily="monospace">ZABBIX · INFRAESTRUCTURA · TIEMPO REAL</text>
                  {/* Metric cards */}
                  {[
                    {x:30,y:62,w:80,h:50,label:"CPU",val:"23%",color:"#22C55E"},
                    {x:120,y:62,w:80,h:50,label:"RAM",val:"67%",color:"#F59E0B"},
                    {x:210,y:62,w:80,h:50,label:"DISCO",val:"45%",color:"#22C55E"},
                    {x:300,y:62,w:70,h:50,label:"RED",val:"OK",color:"#22C55E"},
                  ].map((m)=>(
                    <g key={m.label}>
                      <rect x={m.x} y={m.y} width={m.w} height={m.h} rx="6" fill="#15161A" stroke="#2A2B30" strokeWidth="1"/>
                      <text x={m.x+m.w/2} y={m.y+18} textAnchor="middle" fill="#8A8D94" fontSize="8" fontFamily="monospace">{m.label}</text>
                      <text x={m.x+m.w/2} y={m.y+36} textAnchor="middle" fill={m.color} fontSize="16" fontWeight="bold">{m.val}</text>
                    </g>
                  ))}
                  {/* Graph */}
                  <rect x="30" y="125" width="230" height="80" rx="6" fill="#15161A" stroke="#2A2B30" strokeWidth="1"/>
                  <text x="40" y="140" fill="#8A8D94" fontSize="8" fontFamily="monospace">LATENCIA · 24H</text>
                  <polyline points="40,190 60,175 80,185 100,160 120,170 140,155 160,165 180,150 200,158 220,145 240,152" stroke="#E8232E" strokeWidth="2" fill="none"/>
                  <polyline points="40,190 60,175 80,185 100,160 120,170 140,155 160,165 180,150 200,158 220,145 240,152 240,200 40,200" fill="#E8232E" opacity="0.08"/>
                  {/* Alert list */}
                  <rect x="270" y="125" width="110" height="80" rx="6" fill="#15161A" stroke="#2A2B30" strokeWidth="1"/>
                  <text x="280" y="140" fill="#8A8D94" fontSize="8" fontFamily="monospace">ALERTAS</text>
                  {[["● OK","#22C55E","150"],["● WARN","#F59E0B","163"],["● OK","#22C55E","176"],["● OK","#22C55E","189"]].map(([t,c,y])=>(
                    <text key={y} x="280" y={Number(y)} fill={c} fontSize="9" fontFamily="monospace">{t}</text>
                  ))}
                  {/* Hosts grid */}
                  <rect x="30" y="215" width="350" height="50" rx="6" fill="#15161A" stroke="#2A2B30" strokeWidth="1"/>
                  <text x="40" y="230" fill="#8A8D94" fontSize="8" fontFamily="monospace">HOSTS MONITOREADOS</text>
                  {["FW-01","DC-01","DC-02","MX-01","MON","BKP","VPN","DB-01"].map((h,i)=>(
                    <g key={h}>
                      <rect x={40+i*40} y="235" width="32" height="20" rx="3" fill="#0B0B0D" stroke="#22C55E" strokeWidth="1"/>
                      <text x={56+i*40} y="248" textAnchor="middle" fill="#22C55E" fontSize="7" fontFamily="monospace">{h}</text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </section>
        <WeaveDivider />
        <section className="max-w-[1320px] mx-auto px-12 py-20">
          <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">FUNCIONALIDADES</div>
          <h2 className="text-3xl font-black mb-10">Monitoreo proactivo, no reactivo</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f)=>(
              <div key={f.title} className="bg-[#15161A] border border-white/[0.08] rounded-xl p-6 hover:border-[#E8232E]/30 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E8232E] mb-3"/>
                <div className="font-bold mb-2">{f.title}</div>
                <div className="text-[#8A8D94] text-sm leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="py-16 max-w-xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-black mb-3">¿Sabes exactamente qué está pasando en tu red ahora mismo?</h2>
          <p className="text-[#8A8D94] text-sm mb-6">Demo gratuita del dashboard Zabbix con tus datos reales en 48 horas.</p>
          <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-8 py-3 rounded-lg font-semibold transition-colors">Solicitar demo gratuita →</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
