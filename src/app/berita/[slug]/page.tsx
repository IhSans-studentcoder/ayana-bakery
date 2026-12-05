import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedNewsBySlug } from "@/lib/public-data";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export default async function NewsDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await getPublishedNewsBySlug(params.slug);
  if (!article) {
    notFound();
  }

  const formattedDate = article.created_at
    ? new Date(article.created_at).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <article className="w-full py-12 md:py-20 bg-surface">
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline self-start"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Kembali ke Beranda</span>
        </Link>

        <header className="flex flex-col gap-3">
          {formattedDate && (
            <span className="text-xs uppercase tracking-widest text-secondary font-semibold">
              {formattedDate}
            </span>
          )}
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-on-surface leading-tight">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="text-base text-on-surface-variant leading-relaxed">
              {article.excerpt}
            </p>
          )}
        </header>

        <div className="relative w-full h-64 sm:h-96 rounded-3xl overflow-hidden bg-surface-container border border-outline-variant/30">
          <Image
            src={article.thumbnail_path || "/images/hero-showcase.png"}
            alt={article.title}
            fill
            unoptimized={Boolean(article.thumbnail_path?.startsWith("http"))}
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <div className="prose max-w-none text-on-surface-variant leading-relaxed whitespace-pre-line text-base">
          {article.content}
        </div>

        <div className="mt-6 p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-serif text-lg font-semibold text-on-surface">
              Tertarik pesan roti dari Ayana Bakery?
            </span>
            <span className="text-xs text-on-surface-variant">
              Hubungi kami langsung via WhatsApp di {siteConfig.contact.whatsapp}.
            </span>
          </div>
          <a
            href={siteConfig.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shrink-0"
          >
            <span className="material-symbols-outlined text-lg">chat</span>
            <span>Pesan via WA</span>
          </a>
        </div>
      </div>
    </article>
  );
}
