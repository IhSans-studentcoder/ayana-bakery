"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    subject: "Pemesanan Roti & Pastry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="kontak" className="w-full py-20 md:py-28 bg-surface">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="flex flex-col gap-2 max-w-xl">
          <div className="inline-flex items-center gap-2">
            <span className="h-0.5 w-6 bg-primary" />
            <span className="text-xs uppercase tracking-widest text-primary font-bold">
              Hubungi Kami
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-on-surface font-semibold">
            Kami Senang Mendengar dari Anda
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant">
            Punya pertanyaan seputar pesanan khusus, snack box hampers, atau kemitraan
            suplai kafe? Tim Ayana Bakery siap melayani dengan ramah dan hangat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Form & Info (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Quick Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-surface-container-low border border-outline-variant/30 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed/50 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl">location_on</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase font-bold tracking-wider text-secondary">
                    Lokasi Bakery
                  </span>
                  <span className="text-sm text-on-surface font-medium mt-1">
                    {siteConfig.contact.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-surface-container-low border border-outline-variant/30 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed/50 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl">call</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase font-bold tracking-wider text-secondary">
                    WhatsApp & Telepon
                  </span>
                  <a
                    href={siteConfig.contact.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-primary hover:underline mt-1"
                  >
                    {siteConfig.contact.whatsapp}
                  </a>
                  <span className="text-xs text-on-surface-variant">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Form Card */}
            <div className="p-8 rounded-3xl bg-surface-container-low border border-outline-variant/30 shadow-sm flex flex-col gap-6">
              <h3 className="font-serif text-xl font-semibold text-on-surface">
                Kirim Pesan atau Konsultasi Pesanan
              </h3>

              {isSubmitted ? (
                <div className="p-6 rounded-2xl bg-surface border border-primary/30 flex flex-col items-center text-center gap-3 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">check</span>
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-on-surface">
                    Pesan Anda Telah Diterima!
                  </h4>
                  <p className="text-sm text-on-surface-variant max-w-md">
                    Terima kasih telah menghubungi Ayana Bakery. Tim kami akan segera
                    menghubungi Anda melalui WhatsApp atau Email dalam 1x24 jam kerja.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-2 text-xs font-semibold text-primary underline"
                  >
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-on-surface-variant">
                        Nama Lengkap <span className="text-error">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Contoh: Raden Wijaya"
                        className="w-full px-4 py-3 rounded-xl bg-surface text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-on-surface-variant">
                        Alamat Email <span className="text-error">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="nama@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-surface text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="whatsapp" className="text-xs font-semibold text-on-surface-variant">
                        Nomor WhatsApp
                      </label>
                      <input
                        id="whatsapp"
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsapp: e.target.value })
                        }
                        placeholder="+62 812..."
                        className="w-full px-4 py-3 rounded-xl bg-surface text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="subject" className="text-xs font-semibold text-on-surface-variant">
                        Kebutuhan / Layanan
                      </label>
                      <select
                        id="subject"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-surface text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                      >
                        <option>Pemesanan Roti & Pastry Harian</option>
                        <option>Bolu & Custom Cake Perayaan</option>
                        <option>Paket Snack Box & Hampers</option>
                        <option>Kerja Sama Suplai Kafe (B2B)</option>
                        <option>Private Baking Workshop</option>
                        <option>Pertanyaan Umum Lainnya</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-on-surface-variant">
                      Pesan Anda <span className="text-error">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tuliskan rincian pesanan, tanggal kebutuhan, atau hal yang ingin Anda tanyakan..."
                      className="w-full px-4 py-3 rounded-xl bg-surface text-on-surface text-sm border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-[0_4px_20px_rgba(197,155,75,0.25)] hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-all self-start"
                  >
                    <span className="material-symbols-outlined text-lg">send</span>
                    <span>Kirim Pesan</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Google Maps Embed & Store Location Card (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="h-full min-h-[440px] rounded-3xl overflow-hidden shadow-sm bg-surface-container-low border border-outline-variant/30 flex flex-col">
              {/* Responsive Google Maps Embed */}
              <div className="w-full h-80 relative bg-surface-container">
                <iframe
                  title="Peta Lokasi Ayana Bakery"
                  src={siteConfig.contact.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-[25%] contrast-[1.05]"
                />
                {/* Floating Location Pin Action */}
                <div className="absolute bottom-4 right-4 z-10">
                  <a
                    href={siteConfig.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface/95 text-primary text-xs font-semibold shadow-md hover:bg-surface border border-outline-variant/40 transition-all backdrop-blur-sm"
                  >
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                    <span>Buka di Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Operating Hours & Guide */}
              <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-primary text-2xl">
                      schedule
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-on-surface">
                        Jam Operasional
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        {siteConfig.contact.openingHours}
                      </span>
                      <span className="text-[11px] text-primary font-medium">
                        {siteConfig.contact.freshBatchTimes}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-on-surface">
                    <span className="material-symbols-outlined text-primary text-2xl">
                      local_shipping
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-on-surface">
                        Layanan Pengiriman
                      </span>
                      <span className="text-xs text-on-surface-variant">
                        Instant Delivery, Sameday, & Ambil Langsung di Toko
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-surface border border-outline-variant/30 flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary text-xl shrink-0">
                    info
                  </span>
                  <p className="text-xs text-on-surface-variant">
                    Untuk pemesanan kue ulang tahun bertema khusus atau hampers besar, mohon hubungi kami minimal H-2 sebelum tanggal pengantaran.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

