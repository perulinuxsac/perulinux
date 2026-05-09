import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";

export const metadata = { title: "Respaldos Empresariales — PeruLinux", description: "Bacula Enterprise y Proxmox Backup Server. Estrategias 3-2-1, retención y restauración granular para empresas peruanas." };

const DELIVERABLES = [
  { title: "Diseño de política 3-2-1", desc: "3 copias, 2 medios distintos, 1 offsite. Diseñamos la arquitectura según tu RTO y RPO." },
  { title: "Bacula Enterprise", desc: "Instalación y configuración de Bacula con catálogo PostgreSQL, pools y schedules." },
  { title: "Proxmox Backup Server", desc: "PBS para respaldo incremental de VMs con deduplicación y cifrado AES-256." },
  { title: "Backup offsite / nube", desc: "Replicación cifrada a nube (S3-compatible) o sede secundaria para DR." },
  { title: "Pruebas de restauración", desc: "Simulacros mensuales documentados. Si no se prueba, no es un backup real." },
  { title: "Monitoreo y alertas", desc: "Integración con Zabbix para alertas de jobs fallidos o almacenamiento crítico." },
  { title: "Retención y cumplimiento", desc: "Políticas de retención según PCIDSS, SBS y normativa peruana de datos." },
  { title: "Documentación operativa", desc: "Runbooks de restauración paso a paso para tu equipo TI." },
];

const FAQS = [
  { q: "¿Cuánto tiempo toma restaurar una VM completa?", a: "Con Proxmox Backup Server, una VM de 100GB se restaura en 8–15 minutos gracias a la deduplicación y transferencia directa. Con Bacula, depende del ancho de banda disponible." },
  { q: "¿Qué diferencia hay entre Bacula y PBS?", a: "PBS es ideal para VMs en Proxmox: incremental, rápido y con deduplicación nativa. Bacula es más flexible para servidores físicos, bases de datos y entornos mixtos con agentes en Windows y Linux." },
  { q: "¿Mis backups están cifrados?", a: "Sí. PBS usa cifrado AES-256 en el cliente antes de transmitir. Bacula Enterprise soporta TLS en tránsito y cifrado en destino. Las claves nunca salen de tu entorno." },
  { q: "¿Cumplen con la Ley 29733 de protección de datos?", a: "Sí. Implementamos políticas de retención, acceso auditado y eliminación segura conforme a la normativa peruana y estándares internacionales." },
];

export default function RespaldosPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-[#15161A] border-b border-white/[0.08] py-16">
          <div className="max-w-[1320px] mx-auto px-12">
            <div className="text-xs text-[#8A8D94] mb-4 font-mono">
              <Link href="/" className="hover:text-white transition-colors">Inicio</Link> <span className="mx-2">/</span>
              <Link href="/#servicios" className="hover:text-white transition-colors">Servicios</Link> <span className="mx-2">/</span>
              <span className="text-white">Respaldos empresariales</span>
            </div>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">// 02 · CLOUD & DATA CENTER</div>
                <h1 className="text-[clamp(40px,5vw,72px)] font-black leading-[1.04] tracking-tight mb-4">
                  Respaldos que <em className="text-[#E8232E] not-italic">realmente restauran.</em>
                </h1>
                <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
                  Bacula Enterprise y Proxmox Backup Server. Estrategias 3-2-1, deduplicación, cifrado AES-256 y pruebas de restauración documentadas.
                </p>
                <div className="flex flex-wrap gap-10 mb-8">
                  {[["RPO","< 1 hora"],["RTO","< 15 min"],["Cifrado","AES-256"],["Retención","Personalizada"]].map(([n,l])=>(
                    <div key={n}><div className="text-2xl font-black text-[#E8232E]">{n}</div><div className="text-xs text-[#8A8D94] mt-0.5">{l}</div></div>
                  ))}
                </div>
                <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Solicitar diagnóstico gratuito →
                </Link>
              </div>
              {/* SVG Illustration */}
              <div className="flex justify-center">
                <svg viewBox="0 0 400 320" className="w-full max-w-md opacity-90">
                  {/* Server rack */}
                  {[0,1,2].map(i=>(
                    <g key={i}>
                      <rect x="60" y={60+i*70} width="120" height="50" rx="6" fill="#15161A" stroke="#2A2B30" strokeWidth="1.5"/>
                      <rect x="70" y={70+i*70} width="8" height="30" rx="2" fill={i===0?"#E8232E":"#22C55E"}/>
                      <rect x="84" y={74+i*70} width="80" height="4" rx="1" fill="#2A2B30"/>
                      <rect x="84" y={82+i*70} width="60" height="4" rx="1" fill="#2A2B30"/>
                      <rect x="84" y={90+i*70} width="70" height="4" rx="1" fill="#2A2B30"/>
                      <circle cx="165" cy={85+i*70} r="4" fill={i===0?"#E8232E":"#22C55E"}/>
                    </g>
                  ))}
                  {/* Arrow to cloud */}
                  <path d="M 190 130 Q 260 100 300 80" stroke="#E8232E" strokeWidth="2" strokeDasharray="6 3" fill="none"/>
                  <polygon points="295,72 308,80 296,88" fill="#E8232E"/>
                  {/* Cloud storage */}
                  <ellipse cx="330" cy="60" rx="50" ry="30" fill="#1E1F26" stroke="#E8232E" strokeWidth="1.5"/>
                  <text x="330" y="55" textAnchor="middle" fill="#E8232E" fontSize="10" fontFamily="monospace" fontWeight="bold">OFFSITE</text>
                  <text x="330" y="68" textAnchor="middle" fill="#8A8D94" fontSize="9" fontFamily="monospace">S3 / Nube</text>
                  {/* Shield */}
                  <path d="M 220 200 L 240 190 L 260 200 L 260 225 Q 240 240 220 225 Z" fill="#E8232E" opacity="0.15" stroke="#E8232E" strokeWidth="1.5"/>
                  <text x="240" y="218" textAnchor="middle" fill="#E8232E" fontSize="11" fontWeight="bold">AES</text>
                  {/* Labels */}
                  <text x="120" y="250" textAnchor="middle" fill="#8A8D94" fontSize="10" fontFamily="monospace">PRODUCCIÓN</text>
                  <text x="330" y="100" textAnchor="middle" fill="#8A8D94" fontSize="10" fontFamily="monospace">BACKUP OFFSITE</text>
                  <text x="240" y="250" textAnchor="middle" fill="#8A8D94" fontSize="10" fontFamily="monospace">CIFRADO</text>
                  {/* 3-2-1 labels */}
                  {[["3","Copias","40"],["2","Medios","140"],["1","Offsite","240"]].map(([n,l,x])=>(
                    <g key={n}>
                      <circle cx={Number(x)} cy="290" r="14" fill="#E8232E" opacity="0.15" stroke="#E8232E" strokeWidth="1"/>
                      <text x={x} y="294" textAnchor="middle" fill="#E8232E" fontSize="12" fontWeight="bold">{n}</text>
                      <text x={x} y="315" textAnchor="middle" fill="#8A8D94" fontSize="9" fontFamily="monospace">{l}</text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </section>
        <WeaveDivider />
        <section className="max-w-[1320px] mx-auto px-12 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="md:sticky md:top-24">
              <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">ALCANCE DEL SERVICIO</div>
              <h2 className="text-3xl font-black mb-4">Todo incluido,<br/>sin sorpresas.</h2>
              <p className="text-[#8A8D94] leading-relaxed">Desde el diseño de la arquitectura hasta las pruebas de restauración mensuales. Implementamos, monitoreamos y documentamos.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {DELIVERABLES.map((d)=>(
                <div key={d.title} className="bg-[#15161A] border border-white/[0.08] rounded-xl p-5 hover:border-[#E8232E]/30 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E8232E] mb-3"/>
                  <div className="font-bold text-sm mb-1">{d.title}</div>
                  <div className="text-[#8A8D94] text-xs leading-relaxed">{d.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#15161A] border-y border-white/[0.08] py-20">
          <div className="max-w-3xl mx-auto px-12">
            <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2 text-center">FAQ</div>
            <h2 className="text-3xl font-black mb-10 text-center">Preguntas frecuentes</h2>
            <div className="space-y-3">
              {FAQS.map((f,i)=>(
                <div key={i} className="bg-[#0B0B0D] border border-white/[0.08] rounded-xl p-6">
                  <div className="font-semibold text-sm mb-2 text-[#E8232E]">{f.q}</div>
                  <div className="text-[#8A8D94] text-sm leading-relaxed">{f.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-20 max-w-xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-black mb-3">¿Tu empresa tiene backups probados?</h2>
          <p className="text-[#8A8D94] text-sm mb-6">Auditamos tu estrategia actual sin costo. Detectamos gaps antes de que ocurra un incidente.</p>
          <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-8 py-3 rounded-lg font-semibold transition-colors">Solicitar auditoría gratuita →</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
