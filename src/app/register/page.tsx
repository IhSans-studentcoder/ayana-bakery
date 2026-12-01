"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Nama lengkap minimal 2 karakter.");
      return;
    }

    if (!email.trim()) {
      setError("Alamat email wajib diisi.");
      return;
    }

    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak sama.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Pendaftaran gagal. Silakan coba lagi.");
        return;
      }

      router.push("/login?registered=1");
    } catch {
      setError("Gagal terhubung ke server. Coba beberapa saat lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center py-12 px-4 sm:px-6 bg-surface">
      <div className="w-full max-w-md rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl p-8 sm:p-10">
        <div className="flex flex-col gap-2 text-center mb-8">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">
            Bergabung Bersama Kami
          </span>
          <h1 className="font-serif text-3xl font-semibold text-on-surface">
            Buat Akun Baru
          </h1>
          <p className="text-sm text-on-surface-variant">
            Daftar akun pelanggan Ayana Bakery dengan mudah.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 p-4 rounded-2xl bg-error-container text-on-error-container text-xs sm:text-sm flex items-start gap-2.5"
          >
            <span className="material-symbols-outlined text-lg shrink-0">error</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="register-name"
              className="text-xs font-semibold text-on-surface-variant"
            >
              Nama Lengkap
            </label>
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Siti Aminah"
              className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="register-email"
              className="text-xs font-semibold text-on-surface-variant"
            >
              Alamat Email
            </label>
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="register-password"
              className="text-xs font-semibold text-on-surface-variant"
            >
              Password (minimal 6 karakter)
            </label>
            <div className="relative">
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full px-4 py-3 pr-12 rounded-xl bg-surface-container-low text-on-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
              >
                <span className="material-symbols-outlined text-xl">
                  {showPassword ? "visibility_off" : "visibility"}
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="register-confirm"
              className="text-xs font-semibold text-on-surface-variant"
            >
              Ulangi Password
            </label>
            <input
              id="register-confirm"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ketik ulang password"
              className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-md hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-on-primary-container/30 border-t-on-primary-container rounded-full animate-spin" />
                <span>Mendaftarkan...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-lg">person_add</span>
                <span>Daftar Akun</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-surface-container text-center text-sm text-on-surface-variant">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Masuk di sini
          </Link>
        </div>
      </div>
    </section>
  );
}
