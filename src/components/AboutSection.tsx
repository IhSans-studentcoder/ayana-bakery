import Image from "next/image";
import { siteConfig } from "@/config/site";

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="w-full py-20 md:py-28 bg-surface-container-low relative"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl bg-surface-container-highest border border-outline-variant/30">
              <div className="relative w-full h-[500px]">
                <Image
                  src="/images/about-baker.png"
                  alt="Pembuat roti Ayana Bakery sedang menguleni adonan roti rumahan"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              {/* Caption Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-on-background/85 via-transparent to-transparent flex items-end p-6">
                <div className="flex items-center gap-3 text-white">
                  <span className="material-symbols-outlined text-primary-fixed text-2xl">
                    handyman
                  </span>
                  <p className="text-sm text-surface font-medium">
                    Merawat setiap adonan dengan ketelitian, dedikasi, dan rasa syukur.
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Stamp Accent */}
            <div className="hidden sm:flex absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-secondary text-white shadow-xl items-center justify-center p-3 text-center flex-col -rotate-12 border-2 border-surface">
              <span className="material-symbols-outlined text-2xl">workspace_premium</span>
              <span className="text-[10px] uppercase font-bold leading-tight mt-1">
                Homemade Quality
              </span>
            </div>
          </div>

          {/* Narrative & Story Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="h-0.5 w-6 bg-primary" />
                <span className="text-xs uppercase tracking-widest text-primary font-bold">
                  Kisah Perjalanan Kami
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-on-surface font-semibold leading-tight">
                Dari Modal Rp50.000, Menghidupkan Kehangatan Roti Homemade yang Berkah
              </h2>
            </div>

            <div className="space-y-4 text-base text-on-surface-variant leading-relaxed">
              {siteConfig.history.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Product Variety Highlights Tag Cloud */}
            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                Ragam Kreasi Homemade Ayana:
              </span>
              <div className="flex flex-wrap gap-2 mt-2.5">
                {siteConfig.history.productHighlights.map((prod, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-outline-variant/40 text-xs font-medium text-on-surface shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {prod}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-surface-container">
              {siteConfig.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-2.5 p-4 rounded-2xl bg-surface shadow-sm border border-outline-variant/20"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-fixed/40 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-xl">
                      {pillar.icon === "Wheat"
                        ? "grain"
                        : pillar.icon === "Hourglass"
                        ? "hourglass_top"
                        : "local_fire_department"}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-semibold text-on-surface">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
