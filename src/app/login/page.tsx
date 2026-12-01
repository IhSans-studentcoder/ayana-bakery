"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get("redirect") || "";
  const registeredSuccess = searchParams.get("registered") === "1";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Mohon isi email dan password terlebih dahulu.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal masuk. Periksa kembali email dan password.");
        return;
      }

      const role = String(data.user?.role_name || "user").toLowerCase();
      if (redirectPath && redirectPath.startsWith("/")) {
        router.push(redirectPath);
      } else if (role === "admin") {
        router.push("/dashboard");
      } else {
        router.push("/akun");
      }
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server. Coba beberapa saat lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-xl p-8 sm:p-10">
      <div className="flex flex-col gap-2 text-center mb-8">
        <span className="text-xs uppercase tracking-widest text-primary font-bold">
          Akun Ayana Bakery
        </span>
        <h1 className="font-serif text-3xl font-semibold text-on-surface">
          Masuk ke Akun
        </h1>
        <p className="text-sm text-on-surface-variant">
          Kelola profil Anda atau masuk ke dashboard pengelola toko.
        </p>
      </div>

      {registeredSuccess && (
        <div
          role="status"
          className="mb-5 p-4 rounded-2xl bg-primary-fixed/30 border border-primary/30 text-xs sm:text-sm text-on-surface flex items-center gap-2.5"
        >
          <span className="material-symbols-outlined text-primary text-lg">
            check_circle
          </span>
          <span>Pendaftaran berhasil! Silakan masuk dengan akun baru Anda.</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-5 p-4 rounded-2xl bg-error-container text-on-error-container text-xs sm:text-sm flex items-start gap-2.5"
        >
          <span className="material-symbols-outlined text-lg shrink-0">error</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-email"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Alamat Email
          </label>
          <input
            id="login-email"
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
            htmlFor="login-password"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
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

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-md hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-on-primary-container/30 border-t-on-primary-container rounded-full animate-spin" />
              <span>Memproses...</span>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-lg">login</span>
              <span>Masuk</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-surface-container text-center text-sm text-on-surface-variant">
        Belum punya akun?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary hover:underline"
        >
          Daftar sekarang
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <section className="w-full min-h-[calc(100vh-10rem)] flex items-center justify-center py-12 px-4 sm:px-6 bg-surface">
      <Suspense
        fallback={
          <div className="w-full max-w-md h-80 rounded-3xl bg-surface-container-low animate-pulse" />
        }
      >
        <LoginFormContent />
      </Suspense>
    </section>
  );
}
