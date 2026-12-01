import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative w-full overflow-hidden bg-surface py-12 md:py-20 lg:py-24"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-fixed/25 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-container-high shadow-sm border border-outline-variant/30">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-semibold tracking-wider uppercase text-secondary">
                {siteConfig.brandTag} • Bekasi
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-on-surface font-semibold tracking-tight leading-[1.12]">
              Roti Rumahan Lembut &amp; Pastry Hangat,{" "}
              <span className="italic text-primary font-normal">
                Dipanggang Segar
              </span>{" "}
              Setiap Pagi
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              {siteConfig.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-primary-container text-on-primary-container font-semibold text-sm shadow-[0_4px_20px_rgba(197,155,75,0.25)] hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-all"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                <span>Pesan Antar via WhatsApp</span>
              </a>
              <Link
                href="#layanan"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-surface-container text-secondary font-semibold text-sm hover:bg-surface-container-highest transition-all border border-outline-variant/30"
              >
                <span>Lihat Produk &amp; Layanan</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
            </div>

            {/* Quick Trust Stats */}
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-2 border-t border-surface-container">
              {siteConfig.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="flex flex-col p-4 rounded-xl bg-surface-container-low shadow-sm border border-outline-variant/20"
                >
                  <span className="font-serif text-2xl sm:text-3xl text-primary font-bold">
                    {stat.value}
                  </span>
                  <span className="text-xs text-on-surface-variant mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-surface-container-high aspect-[4/5] flex items-center justify-center border border-outline-variant/30">
              <Image
                src="/images/hero-showcase.png"
                alt="Koleksi roti homemade dan pastry hangat Ayana Bakery"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />

              {/* Floating Organic Quality Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-surface/90 backdrop-blur-md shadow-xl flex items-center gap-4 border border-outline-variant/30">
                <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">eco</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-on-surface font-semibold">
                    100% Bahan Pilihan &amp; Alami
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    Tanpa pengawet, aman untuk bekal anak &amp; keluarga
                  </span>
                </div>
              </div>

              {/* Top Floating Decorative Tag */}
              <div className="absolute top-6 right-6 px-4 py-2 rounded-full bg-inverse-surface/85 backdrop-blur-md text-inverse-on-surface flex items-center gap-2 shadow-lg">
                <span
                  className="material-symbols-outlined text-secondary-fixed text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  verified
                </span>
                <span className="text-xs tracking-wider uppercase font-semibold">
                  Fresh Setiap Hari
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
