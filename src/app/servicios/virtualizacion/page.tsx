import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";
import FaqAccordion from "./FaqAccordion";

export const metadata = {
  title: "Virtualización con Proxmox VE — PeruLinux",
  description: "Clusters Proxmox de alta disponibilidad. Migración desde VMware sin downtime para empresas peruanas.",
};

const DELIVERABLES = [
  { title: "Diseño de arquitectura", desc: "Diseño de clusters Proxmox con HA, storage Ceph y red SDN según tus requerimientos." },
  { title: "Instalación y configuración", desc: "Deploy completo de nodos, storage, red virtual y políticas de backup." },
  { title: "Migración de VMs", desc: "Migración sin downtime desde VMware, Hyper-V o servidores físicos." },
  { title: "Seguridad y hardening", desc: "Firewall, cifrado de storage, RBAC y auditoría de accesos." },
  { title: "Backup y recuperación", desc: "Políticas de backup con Proxmox Backup Server y pruebas de DR." },
  { title: "Monitoreo integrado", desc: "Integración con Zabbix para alertas proactivas de toda la infraestructura." },
  { title: "Documentación técnica", desc: "Runbooks, diagramas de arquitectura y procedimientos operativos." },
  { title: "Transferencia de conocimiento", desc: "Capacitación al equipo TI en gestión y operación de Proxmox." },
];

const PHASES = [
  { n: "01", name: "Diagnóstico", dur: "1 semana", desc: "Inventario de VMs, análisis de cargas de trabajo y diseño de arquitectura." },
  { n: "02", name: "Planificación", dur: "1 semana", desc: "Plan de migración, cronograma y configuración de entorno destino." },
  { n: "03", name: "Implementación", dur: "2–4 semanas", desc: "Deploy de clusters, configuración de storage y red virtual." },
  { n: "04", name: "Migración", dur: "1–3 semanas", desc: "Migración progresiva de VMs con validación y rollback plan." },
  { n: "05", name: "Estabilización", dur: "2 semanas", desc: "Ajustes de rendimiento, tuning y resolución de incidencias." },
  { n: "06", name: "Entrega", dur: "1 semana", desc: "Documentación final, capacitación y traspaso a operaciones." },
];

const COMPARE = [
  { feat: "Licencia por socket", vm: "$ 1,330/socket/año", px: "$ 125/socket/año" },
  { feat: "Soporte enterprise", vm: "$ 320/host/año adicional", px: "Incluido" },
  { feat: "Alta disponibilidad", vm: "Requiere vSAN adicional", px: "Nativo incluido" },
  { feat: "Backup integrado", vm: "Requiere Veeam/Zerto", px: "PBS incluido" },
  { feat: "Migración en vivo", vm: "Sí (vMotion)", px: "Sí (nativo)" },
  { feat: "Gestión vía web", vm: "vSphere Web Client", px: "Proxmox Web UI" },
  { feat: "Soporte ARM/RISC-V", vm: "No", px: "Sí" },
  { feat: "Código fuente abierto", vm: "No", px: "Sí (AGPLv3)" },
  { feat: "Ahorro promedio 3 años", vm: "—", px: "78% vs VMware" },
];

const FAQS = [
  { q: "¿Hay downtime durante la migración?", a: "No. Usamos migración en vivo con VMware Storage vMotion para exportar VMs al formato Proxmox, manteniendo ambos entornos en paralelo hasta la validación completa." },
  { q: "¿Qué pasa si necesitamos volver a VMware?", a: "Mantenemos el entorno VMware activo durante la migración. El rollback completo toma menos de 2 horas en cualquier momento del proceso." },
  { q: "¿Proxmox puede reemplazar todas las funciones de VMware?", a: "Sí para el 95% de los casos. Proxmox soporta HA, DRS equivalente, snapshots, backup integrado y gestión web completa. Solo casos con integraciones específicas de vRealize requieren evaluación adicional." },
  { q: "¿Ofrecen soporte post-implementación?", a: "Sí. Ofrecemos contratos NOC 24/7 con SLA de 15 minutos para incidencias críticas, monitoreo proactivo con Zabbix y actualizaciones de seguridad gestionadas." },
  { q: "¿Cuánto tiempo toma una migración típica?", a: "De 4 a 10 semanas dependiendo del número de VMs y complejidad. Un entorno de 50 VMs toma aproximadamente 6 semanas con nuestro proceso de migración en paralelo." },
];

export default function VirtualizacionPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="bg-[#15161A] border-b border-[#2A2B30] py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-xs text-[#8A8D94] mb-4">
              <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
              <span className="mx-2">/</span>
              <span>Servicios</span>
              <span className="mx-2">/</span>
              <span className="text-white">Virtualización</span>
            </div>
            <div className="text-xs uppercase tracking-widest text-[#E8232E] mb-2">Servicio</div>
            <h1 className="text-4xl font-black mb-3">Virtualización con Proxmox VE</h1>
            <p className="text-[#8A8D94] max-w-xl mb-10">
              Clusters enterprise de alta disponibilidad. Migramos tu infraestructura VMware a Proxmox sin downtime con ahorro promedio del 78%.
            </p>
            <div className="flex flex-wrap gap-10">
              {[["78%","Ahorro promedio vs VMware"],["72h","Migración express garantizada"],["99.99%","Uptime en producción"],["0","Downtime en migraciones"]].map(([n,l]) => (
                <div key={l}>
                  <div className="text-3xl font-black text-[#E8232E]">{n}</div>
                  <div className="text-xs text-[#8A8D94] mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WeaveDivider />

        {/* Alcance + Deliverables */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="md:sticky md:top-24">
              <div className="text-xs uppercase tracking-widest text-[#E8232E] mb-2">Alcance</div>
              <h2 className="text-3xl font-black mb-4">Todo lo que incluye el servicio</h2>
              <p className="text-[#8A8D94] leading-relaxed mb-6">
                Implementación completa desde el diseño hasta la operación. Sin sorpresas, sin costos ocultos.
              </p>
              <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-6 py-3 rounded font-semibold transition-colors text-sm">
                Cotizar proyecto →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {DELIVERABLES.map((d) => (
                <div key={d.title} className="bg-[#15161A] border border-[#2A2B30] rounded-lg p-5 hover:border-[#E8232E]/30 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E8232E] mb-3" />
                  <div className="font-bold text-sm mb-1">{d.title}</div>
                  <div className="text-[#8A8D94] text-xs leading-relaxed">{d.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#15161A] border-y border-[#2A2B30] py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-xs uppercase tracking-widest text-[#E8232E] mb-2">Proceso</div>
            <h2 className="text-3xl font-black mb-10">6 fases, resultados garantizados</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#2A2B30] text-[#8A8D94] text-xs uppercase tracking-widest">
                    <th className="text-left pb-3 pr-6">Fase</th>
                    <th className="text-left pb-3 pr-6">Nombre</th>
                    <th className="text-left pb-3 pr-6">Duración</th>
                    <th className="text-left pb-3">Descripción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A2B30]">
                  {PHASES.map((p) => (
                    <tr key={p.n} className="hover:bg-[#1E1F26] transition-colors">
                      <td className="py-4 pr-6 font-mono text-[#E8232E] font-bold">{p.n}</td>
                      <td className="py-4 pr-6 font-medium">{p.name}</td>
                      <td className="py-4 pr-6 text-[#8A8D94] whitespace-nowrap">{p.dur}</td>
                      <td className="py-4 text-[#8A8D94]">{p.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="py-20 max-w-7xl mx-auto px-6">
          <div className="text-xs uppercase tracking-widest text-[#E8232E] mb-2">Comparativa</div>
          <h2 className="text-3xl font-black mb-10">VMware vSphere vs Proxmox VE</h2>
          <div className="bg-white text-[#0B0B0D] rounded-xl overflow-hidden">
            <div className="grid grid-cols-[2fr_1fr_1fr] border-b border-gray-200 text-xs uppercase tracking-widest text-[#8A8D94] font-medium">
              <div className="p-4">Característica</div>
              <div className="p-4 border-l border-gray-200">VMware</div>
              <div className="p-4 border-l border-gray-200 text-[#E8232E]">Proxmox VE</div>
            </div>
            {COMPARE.map((r, i) => (
              <div key={r.feat} className={`grid grid-cols-[2fr_1fr_1fr] text-sm ${i % 2 === 0 ? "" : "bg-gray-50"}`}>
                <div className="p-4 font-medium">{r.feat}</div>
                <div className="p-4 border-l border-gray-100 text-[#8A8D94]">{r.vm}</div>
                <div className="p-4 border-l border-gray-100 text-[#E8232E] font-medium">{r.px}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#15161A] border-y border-[#2A2B30] py-20">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-xs uppercase tracking-widest text-[#E8232E] mb-2 text-center">FAQ</div>
            <h2 className="text-3xl font-black mb-10 text-center">Preguntas frecuentes</h2>
            <FaqAccordion faqs={FAQS} />
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 max-w-xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-black mb-3">¿Listo para migrar tu infraestructura?</h2>
          <p className="text-[#8A8D94] text-sm mb-6">Diagnóstico gratuito. Plan de migración en 48 horas.</p>
          <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-8 py-3 rounded font-semibold transition-colors">
            Solicitar diagnóstico gratuito →
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
