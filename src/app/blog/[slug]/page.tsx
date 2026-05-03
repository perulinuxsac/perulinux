import { notFound } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";

export async function generateStaticParams() {
  const posts = await prisma.blogPost.findMany({ select: { slug: true } });
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) notFound();

  return (
    <>
      <Nav />
      <main className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-xs text-[#8A8D94] mb-6">
          <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          <span className="mx-2">/</span>
          <span className="text-[#E8232E]">{post.category}</span>
        </div>

        <div className="inline-block bg-[#E8232E] text-white text-xs px-3 py-1 rounded-full mb-4">
          {post.category}
        </div>
        <h1 className="text-3xl font-black leading-tight mb-4">{post.title}</h1>
        <div className="flex items-center gap-4 text-xs text-[#8A8D94] mb-10 pb-8 border-b border-[#2A2B30]">
          <span>{post.readMin} min lectura</span>
          <span>·</span>
          <span>{new Date(post.publishedAt).toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" })}</span>
        </div>

        <div
          className="prose prose-invert prose-sm max-w-none text-[#8A8D94] leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-12 pt-8 border-t border-[#2A2B30]">
          <Link href="/blog" className="text-sm text-[#E8232E] hover:underline">
            ← Volver al blog
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
