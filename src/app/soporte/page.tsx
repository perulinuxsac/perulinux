import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

const CHANNELS = [
  {
    icon: "📞",
    title: "Teléfono directo",
    value: "+51 (01) 640 5800",
    desc: "Línea fija Lima. Lun–Vie 8 am – 8 pm. Sáb 9 am – 2 pm.",
    cta: "Llamar ahora",
    href: "tel:+5116405800",
  },
  {
    icon: "💬",
    title: "WhatsApp soporte",
    value: "+51 994 629 700",
    desc: "Respuesta en menos de 15 minutos en horario hábil. Disponible 24/7 para clientes con contrato.",
    cta: "Abrir WhatsApp",
    href: "https://wa.me/51994629700?text=Hola%2C%20necesito%20soporte%20técnico",
  },
  {
    icon: "✉️",
    title: "Correo de soporte",
    value: "soporte@perulinux.pe",
    desc: "Para incidencias no urgentes y solicitudes de cambio. SLA según contrato de servicio.",
    cta: "Enviar correo",
    href: "mailto:soporte@perulinux.pe",
  },
  {
    icon: "🎫",
    title: "Portal de tickets",
    value: "tickets.perulinux.pe",
    desc: "Seguimiento de incidentes, historial y escalamiento. Acceso exclusivo para clientes con contrato activo.",
    cta: "Acceder al portal",
    href: "https://tickets.perulinux.pe",
  },
];

const SLA_TIERS = [
  { tier: "Crítico (P1)", desc: "Sistema productivo caído, impacto total en operaciones", response: "15 min", resolution: "2 horas" },
  { tier: "Alto (P2)", desc: "Degradación significativa, impacto parcial en usuarios", response: "1 hora", resolution: "4 horas" },
  { tier: "Medio (P3)", desc: "Funcionalidad degradada, workaround disponible", response: "4 horas", resolution: "24 horas" },
  { tier: "Bajo (P4)", desc: "Consultas, mejoras, tareas programadas", response: "1 día hábil", resolution: "A coordinar" },
];

const FAQS = [
  {
    q: "¿Qué incluye el soporte 24/7?",
    a: "El soporte 24/7 está disponible para clientes con contrato de Managed Services activo. Incluye atención de incidencias críticas (P1) en cualquier hora del día, incluyendo fines de semana y feriados.",
  },
  {
    q: "¿Cómo escalo una incidencia urgente?",
    a: "Llame directamente al +51 (01) 640 5800 o escriba por WhatsApp al +51 994 629 700 indicando URGENTE en el mensaje. Para clientes con contrato, respuesta garantizada en 15 minutos.",
  },
  {
    q: "¿Puedo contratar horas de soporte sin contrato anual?",
    a: "Sí. Ofrecemos bolsas de horas prepagadas desde 10 horas. Ideal para empresas que necesitan soporte puntual sin compromiso mensual.",
  },
  {
    q: "¿El soporte es remoto o presencial?",
    a: "El 90% de incidencias se resuelven de forma remota (SSH, RDP, VPN). Para casos que requieran intervención física en Lima, coordinamos visita en el mismo día o siguiente día hábil.",
  },
];

export default function SoportePage() {
  return (
    <>
      <Nav />

      {/* Breadcrumb */}
      <div className="border-b border-[#2A2B30]">
        <div className="max-w-6xl mx-auto px-6 py-3 flex gap-2 text-sm text-[#8A8D94]">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span>/</span>
          <span className="text-white">Soporte</span>
        </div>
      </div>

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-xs font-mono tracking-widest text-[#E8232E] uppercase mb-4 block">Centro de soporte técnico</span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            ¿Cómo podemos<br />
            <span className="text-[#E8232E]">ayudarle?</span>
          </h1>
          <p className="text-[#8A8D94] text-lg max-w-2xl mx-auto">
            Soporte técnico especializado en Linux, virtualización, correo, redes y ciberseguridad. Ingenieros peruanos, en español, con respuesta rápida garantizada.
          </p>
        </div>
      </section>

      {/* Channels */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CHANNELS.map((c) => (
            <div key={c.title} className="bg-[#15161A] border border-[#2A2B30] rounded-xl p-6 flex flex-col">
              <span className="text-3xl mb-4">{c.icon}</span>
              <h3 className="font-semibold text-white mb-1">{c.title}</h3>
              <p className="text-[#E8232E] font-mono text-sm mb-3">{c.value}</p>
              <p className="text-sm text-[#8A8D94] leading-relaxed flex-1 mb-6">{c.desc}</p>
              <Link
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block text-center bg-[#E8232E] hover:bg-[#C41D27] text-white text-sm font-semibold py-2.5 rounded-lg transition-colors"
              >
                {c.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* SLA table */}
      <section className="py-20 px-6 bg-[#15161A]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Niveles de servicio (SLA)</h2>
          <p className="text-[#8A8D94] mb-10 max-w-2xl">
            Los tiempos aplican a clientes con contrato de Managed Services activo. Para clientes sin contrato, los tiempos de respuesta son referenciales.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2A2B30]">
                  {["Prioridad", "Descripción", "1ª respuesta", "Resolución objetivo"].map((h) => (
                    <th key={h} className="text-left py-3 px-4 text-xs font-mono text-[#E8232E] uppercase tracking-widest">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A2B30]">
                {SLA_TIERS.map((s) => (
                  <tr key={s.tier} className="hover:bg-[#0B0B0D] transition-colors">
                    <td className="py-4 px-4 font-semibold text-white text-sm whitespace-nowrap">{s.tier}</td>
                    <td className="py-4 px-4 text-sm text-[#8A8D94]">{s.desc}</td>
                    <td className="py-4 px-4 text-sm text-[#E8232E] font-mono whitespace-nowrap">{s.response}</td>
                    <td className="py-4 px-4 text-sm text-white font-mono whitespace-nowrap">{s.resolution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">Preguntas frecuentes de soporte</h2>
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
          <h2 className="text-3xl font-bold text-white mb-4">¿Necesita un contrato de soporte?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Cuéntenos su infraestructura y le armamos un plan a medida. Sin letra chica, sin costos ocultos.
          </p>
          <Link
            href="/#contacto"
            className="inline-block bg-white text-[#E8232E] font-bold px-8 py-3 rounded-lg hover:bg-white/90 transition-colors"
          >
            Solicitar contrato de soporte
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
