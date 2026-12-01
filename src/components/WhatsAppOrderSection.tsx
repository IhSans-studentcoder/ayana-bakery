import { siteConfig } from "@/config/site";

export default function WhatsAppOrderSection() {
  return (
    <section className="w-full py-16 bg-surface-container-high border-y border-surface-container">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 md:p-12 rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-2 max-w-xl text-center lg:text-left">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">
              Pesan Mudah &amp; Cepat
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-on-surface font-semibold">
              Ingin Roti Hangat Diantar Hari Ini?
            </h3>
            <p className="text-sm text-on-surface-variant">
              Chat langsung ke WhatsApp Ayana Bakery untuk cek stok roti hari ini, pesan
              antar ke rumah, atau kerja sama titip jual untuk kantin sekolah dan minimarket.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-md hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-all"
            >
              <span className="material-symbols-outlined text-lg">chat</span>
              <span>Chat WhatsApp: {siteConfig.contact.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
