import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";

export const metadata = { title: "Firewall y Seguridad Perimetral — PeruLinux", description: "pfSense, Sophos, Fortinet y Palo Alto. VPN site-to-site, segmentación y políticas Zero Trust para empresas peruanas." };

const PRODUCTS = [
  { name: "pfSense / OPNsense", desc: "Firewall open source enterprise. IDS/IPS con Suricata, VPN, captive portal y segmentación VLAN.", tag: "Open Source" },
  { name: "Sophos XGS", desc: "Next-gen firewall con sandboxing, deep packet inspection y gestión centralizada Sophos Central.", tag: "Enterprise" },
  { name: "Fortinet FortiGate", desc: "NGFW con FortiGuard AI, SD-WAN integrado y visibilidad de aplicaciones en capa 7.", tag: "Enterprise" },
  { name: "Palo Alto Networks", desc: "Líder en seguridad de red. App-ID, User-ID y prevención de amenazas avanzadas.", tag: "Premium" },
];

const SERVICES_LIST = [
  { title: "Segmentación de red", desc: "VLANs, zonas DMZ, microsegmentación y políticas Zero Trust por usuario y dispositivo." },
  { title: "VPN Site-to-Site", desc: "IPSec e OpenVPN para conexión entre sedes y acceso remoto seguro con MFA." },
  { title: "IDS/IPS", desc: "Suricata y Snort con reglas actualizadas. Detección y bloqueo de intrusiones en tiempo real." },
  { title: "Filtrado web", desc: "Control de contenido por categoría, usuario y horario. Reportes de navegación detallados." },
  { title: "Alta disponibilidad", desc: "Clusters activo-pasivo con failover automático. Sin punto único de fallo en el perímetro." },
  { title: "Hardening y auditoría", desc: "Revisión de reglas existentes, eliminación de reglas obsoletas y documentación completa." },
];

export default function FirewallPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-[#15161A] border-b border-white/[0.08] py-16">
          <div className="max-w-[1320px] mx-auto px-12">
            <div className="text-xs text-[#8A8D94] mb-4 font-mono">
              <Link href="/" className="hover:text-white transition-colors">Inicio</Link> <span className="mx-2">/</span>
              <Link href="/#servicios" className="hover:text-white transition-colors">Servicios</Link> <span className="mx-2">/</span>
              <span className="text-white">Firewall y perímetro</span>
            </div>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">// 05 · SEGURIDAD</div>
                <h1 className="text-[clamp(40px,5vw,72px)] font-black leading-[1.04] tracking-tight mb-4">
                  Perímetro seguro, <em className="text-[#E8232E] not-italic">amenazas bloqueadas.</em>
                </h1>
                <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
                  pfSense, Sophos, Fortinet y Palo Alto. Diseñamos e implementamos arquitecturas Zero Trust con IDS/IPS, VPN y segmentación por usuario.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  {["pfSense","Sophos","Fortinet","Palo Alto","OPNsense"].map(b=>(
                    <span key={b} className="font-mono text-xs bg-[#0B0B0D] border border-white/[0.1] text-[#8A8D94] px-3 py-1.5 rounded-full">{b}</span>
                  ))}
                </div>
                <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Auditar mi red ahora →
                </Link>
              </div>
              {/* Network diagram SVG */}
              <div className="flex justify-center">
                <svg viewBox="0 0 380 300" className="w-full max-w-sm opacity-90">
                  {/* Internet */}
                  <circle cx="190" cy="40" r="30" fill="#1E1F26" stroke="#2A2B30" strokeWidth="1.5"/>
                  <text x="190" y="36" textAnchor="middle" fill="#8A8D94" fontSize="9" fontFamily="monospace">INTERNET</text>
                  <text x="190" y="48" textAnchor="middle" fill="#8A8D94" fontSize="8">🌐</text>
                  {/* Firewall */}
                  <line x1="190" y1="70" x2="190" y2="100" stroke="#E8232E" strokeWidth="2" strokeDasharray="4 2"/>
                  <rect x="140" y="100" width="100" height="45" rx="8" fill="#E8232E" opacity="0.15" stroke="#E8232E" strokeWidth="1.5"/>
                  <text x="190" y="118" textAnchor="middle" fill="#E8232E" fontSize="10" fontFamily="monospace" fontWeight="bold">FIREWALL</text>
                  <text x="190" y="133" textAnchor="middle" fill="#E8232E" fontSize="8" fontFamily="monospace">pfSense / NGFW</text>
                  {/* Zones */}
                  <line x1="190" y1="145" x2="190" y2="165" stroke="#2A2B30" strokeWidth="1.5"/>
                  <line x1="190" y1="165" x2="80" y2="185" stroke="#2A2B30" strokeWidth="1.5"/>
                  <line x1="190" y1="165" x2="190" y2="185" stroke="#2A2B30" strokeWidth="1.5"/>
                  <line x1="190" y1="165" x2="300" y2="185" stroke="#2A2B30" strokeWidth="1.5"/>
                  {[
                    {x:40,y:185,w:80,label:"DMZ",sub:"Servidores web",color:"#F59E0B"},
                    {x:150,y:185,w:80,label:"LAN",sub:"Usuarios internos",color:"#22C55E"},
                    {x:260,y:185,w:80,label:"VLAN-Admin",sub:"Gestión TI",color:"#3B82F6"},
                  ].map(z=>(
                    <g key={z.label}>
                      <rect x={z.x} y={z.y} width={z.w} height="55" rx="6" fill="#15161A" stroke={z.color} strokeWidth="1"/>
                      <text x={z.x+z.w/2} y={z.y+18} textAnchor="middle" fill={z.color} fontSize="9" fontFamily="monospace" fontWeight="bold">{z.label}</text>
                      <text x={z.x+z.w/2} y={z.y+32} textAnchor="middle" fill="#8A8D94" fontSize="8">{z.sub}</text>
                    </g>
                  ))}
                  {/* IDS badge */}
                  <rect x="290" y="100" width="70" height="35" rx="6" fill="#1E1F26" stroke="#22C55E" strokeWidth="1"/>
                  <text x="325" y="115" textAnchor="middle" fill="#22C55E" fontSize="9" fontFamily="monospace">IDS/IPS</text>
                  <text x="325" y="128" textAnchor="middle" fill="#8A8D94" fontSize="8" fontFamily="monospace">Suricata</text>
                  {/* VPN badge */}
                  <rect x="20" y="100" width="70" height="35" rx="6" fill="#1E1F26" stroke="#3B82F6" strokeWidth="1"/>
                  <text x="55" y="115" textAnchor="middle" fill="#3B82F6" fontSize="9" fontFamily="monospace">VPN</text>
                  <text x="55" y="128" textAnchor="middle" fill="#8A8D94" fontSize="8" fontFamily="monospace">IPSec/SSL</text>
                  {/* Blocked threat */}
                  <circle cx="330" cy="40" r="18" fill="#E8232E" opacity="0.1" stroke="#E8232E" strokeWidth="1"/>
                  <text x="330" y="36" textAnchor="middle" fill="#E8232E" fontSize="9">🚫</text>
                  <text x="330" y="50" textAnchor="middle" fill="#E8232E" fontSize="8" fontFamily="monospace">BLOCKED</text>
                </svg>
              </div>
            </div>
          </div>
        </section>
        <WeaveDivider />
        <section className="max-w-[1320px] mx-auto px-12 py-20">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">PLATAFORMAS</div>
              <h2 className="text-3xl font-black mb-6">Trabajamos con los líderes del mercado</h2>
              <div className="space-y-4">
                {PRODUCTS.map(p=>(
                  <div key={p.name} className="bg-[#15161A] border border-white/[0.08] rounded-xl p-5 flex gap-4">
                    <div className="shrink-0">
                      <span className="font-mono text-[10px] bg-[#E8232E]/10 text-[#E8232E] px-2 py-0.5 rounded border border-[#E8232E]/20">{p.tag}</span>
                    </div>
                    <div>
                      <div className="font-bold text-sm mb-1">{p.name}</div>
                      <div className="text-[#8A8D94] text-xs leading-relaxed">{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] text-[#E8232E] tracking-[2px] mb-2">SERVICIOS</div>
              <h2 className="text-3xl font-black mb-6">Qué implementamos</h2>
              <div className="space-y-4">
                {SERVICES_LIST.map(s=>(
                  <div key={s.title} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#E8232E] mt-2 shrink-0"/>
                    <div>
                      <div className="font-semibold text-sm mb-0.5">{s.title}</div>
                      <div className="text-[#8A8D94] text-xs leading-relaxed">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 max-w-xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-black mb-3">¿Tu firewall actual está bien configurado?</h2>
          <p className="text-[#8A8D94] text-sm mb-6">Auditamos tu perímetro de red sin costo. Detectamos reglas peligrosas y puertos expuestos.</p>
          <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-8 py-3 rounded-lg font-semibold transition-colors">Solicitar auditoría gratuita →</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
