import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WeaveDivider from "@/components/WeaveDivider";
import { prisma } from "@/lib/prisma";

const CATEGORIES = ["Todos", "Correo", "Monitoreo", "Automatización", "Redes", "Cloud", "Respaldos", "Cumplimiento", "VoIP"];

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const activecat = cat || "Todos";

  const posts = await prisma.blogPost.findMany({
    where: activecat !== "Todos" ? { category: activecat } : undefined,
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="bg-[#15161A] border-b border-[#2A2B30] py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-xs uppercase tracking-widest text-[#E8232E] mb-2">Blog</div>
            <h1 className="text-4xl font-black mb-3">Conocimiento Linux enterprise</h1>
            <p className="text-[#8A8D94] max-w-xl">Guías técnicas, casos de estudio y novedades del ecosistema open source para infraestructura empresarial.</p>
          </div>
        </section>

        {/* Category filter */}
        <div className="sticky top-14 z-40 bg-[#0B0B0D]/95 backdrop-blur border-b border-[#2A2B30]">
          <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                href={c === "Todos" ? "/blog" : `/blog?cat=${c}`}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm transition-colors ${
                  activecat === c
                    ? "bg-[#E8232E] text-white"
                    : "bg-[#15161A] border border-[#2A2B30] text-[#8A8D94] hover:text-white hover:border-white/30"
                }`}
              >
                {c}
              </Link>
            ))}
          </div>
        </div>

        {/* Posts grid */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          {posts.length === 0 ? (
            <div className="text-center py-20 text-[#8A8D94]">
              <p className="text-lg mb-2">No hay artículos en esta categoría aún.</p>
              <Link href="/blog" className="text-[#E8232E] hover:underline text-sm">Ver todos →</Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
                  <article className="bg-[#15161A] border border-[#2A2B30] rounded-lg overflow-hidden hover:border-[#E8232E]/30 hover:-translate-y-1 transition-all duration-200">
                    {/* Cover art */}
                    <div className="h-32 flex items-end p-3 relative overflow-hidden" style={{ backgroundColor: post.accentColor }}>
                      <div className="absolute inset-0 opacity-20 font-mono text-[8px] leading-3 text-white overflow-hidden p-2 select-none">
                        {`#!/bin/bash\nset -e\napt update && apt install -y\n${post.category.toLowerCase()}\n# config\nsystemctl enable --now`}
                      </div>
                      <span className="relative z-10 inline-block bg-black/30 text-white text-xs px-2 py-0.5 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-sm leading-snug mb-2 group-hover:text-[#E8232E] transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-[#8A8D94] text-xs leading-relaxed line-clamp-3 mb-3">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-[#8A8D94]">
                        <span>{post.readMin} min lectura</span>
                        <span>{new Date(post.publishedAt).toLocaleDateString("es-PE", { month: "short", year: "numeric" })}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </section>

        <WeaveDivider />

        {/* Newsletter */}
        <section className="py-16 max-w-xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-black mb-2">Newsletter técnico</h2>
          <p className="text-[#8A8D94] text-sm mb-6">Artículos, guías y novedades Linux cada dos semanas. Sin spam.</p>
          <NewsletterForm />
        </section>
      </main>
      <Footer />
    </>
  );
}

function NewsletterForm() {
  return (
    <form action="/api/newsletter-form" method="POST" className="flex gap-2">
      <input
        name="email"
        type="email"
        placeholder="tu@empresa.pe"
        required
        className="flex-1 bg-[#15161A] border border-[#2A2B30] rounded px-4 py-2.5 text-white text-sm placeholder-[#8A8D94] focus:outline-none focus:border-[#E8232E] transition-colors"
      />
      <button type="submit" className="bg-[#E8232E] hover:bg-[#C41D27] text-white px-5 py-2.5 rounded text-sm font-medium transition-colors whitespace-nowrap">
        Suscribirse →
      </button>
    </form>
  );
}
