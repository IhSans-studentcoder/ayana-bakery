import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface-container-low text-on-surface pt-16 pb-12 border-t border-surface-container">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12">
          {/* Brand & Brief */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-primary-container/40 bg-surface-container shadow-sm flex items-center justify-center">
                <Image
                  src={siteConfig.logo.src}
                  alt={siteConfig.logo.alt}
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-primary tracking-tight leading-none">
                  Ayana Bakery
                </span>
                <span className="text-[10px] uppercase tracking-widest text-secondary mt-0.5 font-semibold">
                  {siteConfig.brandTag} • Bekasi
                </span>
              </div>
            </div>

            <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
              Aneka roti lembut, milk bun, croissant, dan pastry rumahan yang dipanggang
              hangat setiap hari. Melayani pesan antar via WhatsApp serta titip jual untuk
              minimarket dan kantin sekolah sejak 2021.
            </p>

            <div className="flex items-center gap-3 mt-2">
              <a
                href={siteConfig.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Ayana Bakery"
                className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Email Ayana Bakery"
                className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-lg">mail</span>
              </a>
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Ayana Bakery"
                className="w-10 h-10 rounded-full bg-surface-container border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-lg">location_on</span>
              </a>
            </div>
          </div>

          {/* Quick Menu Links */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-serif text-lg font-semibold text-on-surface">
              Navigasi Halaman
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link
                  href="/#beranda"
                  className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/#tentang"
                  className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  Tentang Kisah Ayana
                </Link>
              </li>
              <li>
                <Link
                  href="/#layanan"
                  className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  Layanan &amp; Varian Produk
                </Link>
              </li>
              <li>
                <Link
                  href="/#katalog"
                  className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  Menu Roti Pilihan
                </Link>
              </li>
              <li>
                <Link
                  href="/#kontak"
                  className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                >
                  Kontak &amp; Lokasi Bakery
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Location & Hours */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h4 className="font-serif text-lg font-semibold text-on-surface">
              Lokasi &amp; Kontak
            </h4>
            <div className="flex flex-col gap-3 text-sm text-on-surface-variant">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-xl mt-0.5">
                  storefront
                </span>
                <span>{siteConfig.contact.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">
                  call
                </span>
                <a
                  href={siteConfig.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors font-medium"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">
                  schedule
                </span>
                <span>{siteConfig.contact.openingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-surface-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <p>© {currentYear} Ayana Bakery. Seluruh Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-6">
            <Link href="#layanan" className="hover:text-primary transition-colors">
              Layanan &amp; Titip Jual
            </Link>
            <Link href="#kontak" className="hover:text-primary transition-colors">
              Pesan via WhatsApp
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
