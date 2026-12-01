import { siteConfig } from "@/config/site";

export default function ServiceSection() {
  const getIconName = (id: string) => {
    switch (id) {
      case "roti-harian":
        return "bakery_dining";
      case "pastry-viennoiserie":
        return "cake";
      case "pesan-antar-wa":
        return "local_shipping";
      case "titip-jual-kantin":
        return "store";
      case "bolu-cake":
        return "celebration";
      case "cookies-hampers":
        return "featured_seasonal_and_gifts";
      default:
        return "bakery_dining";
    }
  };

  return (
    <section id="layanan" className="w-full py-20 md:py-28 bg-surface">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="inline-flex items-center gap-2">
              <span className="h-0.5 w-6 bg-primary" />
              <span className="text-xs uppercase tracking-widest text-primary font-bold">
                Layanan &amp; Produk
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-on-surface font-semibold leading-tight">
              Pilihan Roti Rumahan &amp; Layanan Pesan Antar
            </h2>
          </div>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-md">
            Mulai dari roti bekal anak sekolah, titip jual di minimarket dan kantin sekolah,
            hingga pesan antar roti hangat langsung lewat WhatsApp.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col p-8 rounded-3xl bg-surface-container-low border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-surface-container text-primary flex items-center justify-center mb-6 group-hover:bg-primary-container group-hover:text-on-primary-container transition-colors shadow-sm">
                <span className="material-symbols-outlined text-3xl">
                  {getIconName(service.id)}
                </span>
              </div>
              <span className="text-xs uppercase text-secondary font-bold tracking-wider mb-2">
                {service.category}
              </span>
              <h3 className="font-serif text-xl font-semibold text-on-surface mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
