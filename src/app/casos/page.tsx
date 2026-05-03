import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";
import { prisma } from "@/lib/prisma";

const SECTORS = ["Todos", "Banca", "Seguros", "Educación", "Gobierno", "Retail", "Manufactura"];

export default async function CasosPage({
  searchParams,
}: {
  searchParams: Promise<{ sector?: string }>;
}) {
  const { sector } = await searchParams;
  const activeSector = sector || "Todos";

  const cases = await prisma.caseStudy.findMany({
    where: activeSector !== "Todos" ? { sector: activeSector } : undefined,
    orderBy: { year: "desc" },
  });

  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="bg-[#15161A] border-b border-[#2A2B30] py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-xs uppercase tracking-widest text-[#E8232E] mb-2">Casos de Éxito</div>
            <h1 className="text-4xl font-black mb-3">Resultados reales, empresas reales</h1>
            <p className="text-[#8A8D94] max-w-xl mb-10">
              Proyectos de infraestructura Linux implementados en sectores críticos del Perú.
            </p>
            {/* Stats */}
            <div className="flex flex-wrap gap-10">
              {[["200+","Proyectos completados"],["12","Años de experiencia"],["99.9%","SLA promedio"],["68%","Ahorro medio en TCO"]].map(([n,l]) => (
                <div key={l}>
                  <div className="text-3xl font-black text-[#E8232E]">{n}</div>
                  <div className="text-xs text-[#8A8D94] mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WeaveDivider />

        {/* Sector filter */}
        <div className="sticky top-14 z-40 bg-[#0B0B0D]/95 backdrop-blur border-b border-[#2A2B30]">
          <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto">
            {SECTORS.map((s) => (
              <Link
                key={s}
                href={s === "Todos" ? "/casos" : `/casos?sector=${s}`}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm transition-colors ${
                  activeSector === s
                    ? "bg-[#E8232E] text-white"
                    : "bg-[#15161A] border border-[#2A2B30] text-[#8A8D94] hover:text-white hover:border-white/30"
                }`}
              >
                {s}
              </Link>
            ))}
          </div>
        </div>

        {/* Cases grid */}
        <section className="max-w-7xl mx-auto px-6 py-16 space-y-6">
          <h2 className="text-sm text-[#8A8D94]">
            {cases.length} caso{cases.length !== 1 ? "s" : ""}{activeSector !== "Todos" ? ` en ${activeSector}` : " en total"}
          </h2>
          {cases.length === 0 ? (
            <div className="text-center py-20 text-[#8A8D94]">
              <p className="text-lg mb-2">No hay casos en este sector aún.</p>
              <Link href="/casos" className="text-[#E8232E] hover:underline text-sm">Ver todos →</Link>
            </div>
          ) : (
            cases.map((c) => {
              const metrics = c.metrics as Record<string, string>;
              return (
                <article key={c.id} className="bg-[#15161A] border border-[#2A2B30] rounded-lg overflow-hidden hover:border-[#E8232E]/20 transition-colors">
                  <div className="flex">
                    <div className="w-1 shrink-0 bg-[#E8232E]" />
                    <div className="flex-1 p-6 md:p-8 grid md:grid-cols-2 gap-8">
                      {/* Left */}
                      <div>
                        <div className="text-xs text-[#E8232E] uppercase tracking-widest mb-2">{c.sector}</div>
                        <h3 className="text-xl font-bold mb-3">{c.client}</h3>
                        <div className="flex gap-4 text-xs text-[#8A8D94] mb-4">
                          <span>Año: {c.year}</span>
                          <span>Duración: {c.duration}</span>
                        </div>
                        <p className="text-[#8A8D94] text-sm leading-relaxed mb-4">{c.solution}</p>
                        <div className="flex flex-wrap gap-2">
                          {c.stack.map((t) => (
                            <span key={t} className="font-mono text-xs bg-[#0B0B0D] border border-[#2A2B30] text-[#8A8D94] px-2 py-0.5 rounded">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      {/* Right */}
                      <div>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          {Object.entries(metrics).map(([k, v]) => (
                            <div key={k} className="bg-[#0B0B0D] border border-[#2A2B30] rounded p-3">
                              <div className="text-xl font-black text-[#E8232E]">{v}</div>
                              <div className="text-xs text-[#8A8D94] mt-0.5">{k}</div>
                            </div>
                          ))}
                        </div>
                        <blockquote className="border-l-2 border-[#E8232E] pl-4">
                          <p className="text-sm text-[#8A8D94] italic leading-relaxed mb-1">&ldquo;{c.quote}&rdquo;</p>
                          <cite className="text-xs text-[#8A8D94]">— {c.quoteAuthor}</cite>
                        </blockquote>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </section>

        {/* CTA */}
        <section className="bg-[#15161A] border-y border-[#2A2B30] py-16 text-center">
          <div className="max-w-xl mx-auto px-6">
            <h2 className="text-2xl font-black mb-3">¿Tu empresa podría ser el próximo caso?</h2>
            <p className="text-[#8A8D94] text-sm mb-6">Diagnóstico gratuito de infraestructura. Sin compromiso.</p>
            <Link href="/#contacto" className="inline-block bg-[#E8232E] hover:bg-[#C41D27] text-white px-8 py-3 rounded font-semibold transition-colors">
              Solicitar diagnóstico →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
