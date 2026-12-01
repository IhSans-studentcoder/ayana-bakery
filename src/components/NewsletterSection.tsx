"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <section className="w-full py-16 bg-surface-container-high border-y border-surface-container">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 md:p-12 rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-2 max-w-xl text-center lg:text-left">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">
              Warta Ragi & Promo Spesial
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-on-surface font-semibold">
              Dapatkan Kejutan Manis di Kotak Masuk Anda
            </h3>
            <p className="text-sm text-on-surface-variant">
              Daftarkan email Anda untuk menerima informasi menu musiman terbatas, resep
              baking akhir pekan, dan penawaran eksklusif dari Ayana Bakery.
            </p>
          </div>

          {subscribed ? (
            <div className="px-6 py-4 rounded-xl bg-surface-container-low border border-primary/30 text-center">
              <p className="text-sm font-semibold text-primary">
                Terima kasih telah bergabung dengan keluarga warta Ayana Bakery!
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-md flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan alamat email Anda..."
                className="flex-1 px-5 py-3 rounded-xl bg-surface text-on-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-md hover:bg-primary-fixed-dim transition-all shrink-0"
              >
                Langganan
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

