import Image from "next/image";
import type { ProductRecord } from "@/lib/types";
import { formatRupiah } from "@/lib/validation";

export default function ProductCatalogSection({
  products,
}: {
  products: ProductRecord[];
}) {
  return (
    <section id="katalog" className="w-full py-20 md:py-24 bg-surface-container-low">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="inline-flex items-center gap-2">
              <span className="h-0.5 w-6 bg-primary" />
              <span className="text-xs uppercase tracking-widest text-primary font-bold">
                Katalog Pilihan (20+ Varian)
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-on-surface font-semibold leading-tight">
              Menu Favorit Siap Pesan &amp; Antar
            </h2>
          </div>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-md">
            Sebagian dari 20+ varian roti dan pastry rumahan kami. Klik pesan langsung
            untuk order atau tanya stok harian via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((item) => {
            const waText = encodeURIComponent(
              `Halo Ayana Bakery, saya ingin pesan "${item.name}". Apakah stok hari ini tersedia?`
            );
            const waUrl = `https://wa.me/6287774202356?text=${waText}`;

            return (
              <article
                key={item.id}
                className="flex flex-col rounded-3xl bg-surface overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="relative h-52 w-full overflow-hidden bg-surface-container">
                  <Image
                    src={item.image_path || "/images/hero-showcase.png"}
                    alt={item.name}
                    fill
                    unoptimized={Boolean(item.image_path?.startsWith("http"))}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-secondary text-[11px] font-semibold shadow-sm border border-outline-variant/20">
                    {item.category}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-serif text-lg font-semibold text-on-surface leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-sm font-bold text-primary">
                      {formatRupiah(item.price)}
                    </p>
                    <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-xs font-semibold hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors"
                  >
                    <span className="material-symbols-outlined text-base">chat</span>
                    <span>Pesan via WA</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
