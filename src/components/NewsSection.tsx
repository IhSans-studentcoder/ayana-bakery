import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function NewsSection() {
  return (
    <section id="berita" className="w-full py-20 md:py-28 bg-surface-container-low">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-3">
          <div className="inline-flex items-center gap-2">
            <span className="h-0.5 w-6 bg-primary" />
            <span className="text-xs uppercase tracking-widest text-primary font-bold">
              Kabar & Cerita
            </span>
            <span className="h-0.5 w-6 bg-primary" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-on-surface font-semibold">
            Cerita dari Dapur & Wawasan Bakery Terkini
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Inspirasi wawasan kreasi roti rumahan, panduan nutrisi fermentasi alami,
            dan kabar hangat dari dapur Ayana Bakery.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteConfig.initialNews.map((article) => (
            <article
              key={article.id}
              className="flex flex-col rounded-3xl bg-surface overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="relative h-60 w-full overflow-hidden bg-surface-container">
                <Image
                  src={article.thumbnail}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-secondary text-xs font-semibold shadow-sm border border-outline-variant/20">
                  {article.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs text-on-surface-variant flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm text-primary">
                      calendar_today
                    </span>
                    {article.date}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-on-surface group-hover:text-primary transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <div className="pt-2 border-t border-surface-container">
                  <Link
                    href={`#kontak`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-primary font-semibold hover:text-secondary transition-colors group/link"
                  >
                    <span>Baca Selengkapnya</span>
                    <span className="material-symbols-outlined text-base group-hover/link:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Action Button Centered */}
        <div className="flex justify-center pt-2">
          <Link
            href="#kontak"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-surface text-secondary text-sm font-semibold border border-outline-variant/40 shadow-sm hover:bg-surface-container transition-all"
          >
            <span>Konsultasi Resep & Pesanan Khusus</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

