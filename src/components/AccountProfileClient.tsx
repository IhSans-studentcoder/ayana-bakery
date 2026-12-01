"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { SafeUser } from "@/lib/types";

export default function AccountProfileClient({
  initialUser,
  accessDenied,
}: {
  initialUser: SafeUser;
  accessDenied: boolean;
}) {
  const router = useRouter();
  const [user, setUser] = useState(initialUser);
  const [name, setName] = useState(initialUser.name);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword && newPassword !== confirmPassword) {
      setError("Konfirmasi password baru tidak sama.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          ...(newPassword ? { currentPassword, newPassword } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memperbarui akun.");
        return;
      }

      setUser(data.user);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setMessage(data.message || "Perubahan berhasil disimpan.");
      router.refresh();
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-6">
      {accessDenied && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-error-container text-on-error-container text-sm flex items-center gap-3"
        >
          <span className="material-symbols-outlined text-xl">lock</span>
          <span>
            Halaman Dashboard hanya dapat diakses oleh akun dengan role{" "}
            <strong>admin</strong>.
          </span>
        </div>
      )}

      <div className="rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">
            Profil Akun
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface">
            Halo, {user.name}
          </h1>
          <p className="text-sm text-on-surface-variant">
            {user.email} • Role:{" "}
            <span className="font-semibold uppercase text-secondary">
              {user.role_name}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {user.role_name.toLowerCase() === "admin" && (
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-sm hover:bg-primary-fixed-dim transition-all"
            >
              <span className="material-symbols-outlined text-lg">dashboard</span>
              <span>Buka Dashboard</span>
            </Link>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-container text-on-surface text-sm font-medium hover:bg-surface-container-high transition-all"
          >
            <span className="material-symbols-outlined text-lg">logout</span>
            <span>Keluar</span>
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm p-6 sm:p-8">
        <h2 className="font-serif text-xl font-semibold text-on-surface mb-5">
          Ubah Nama &amp; Password
        </h2>

        {message && (
          <div
            role="status"
            className="mb-5 p-4 rounded-2xl bg-primary-fixed/30 border border-primary/30 text-sm text-on-surface"
          >
            {message}
          </div>
        )}
        {error && (
          <div
            role="alert"
            className="mb-5 p-4 rounded-2xl bg-error-container text-on-error-container text-sm"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="account-name"
              className="text-xs font-semibold text-on-surface-variant"
            >
              Nama Lengkap
            </label>
            <input
              id="account-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="pt-2 border-t border-surface-container flex flex-col gap-4">
            <p className="text-xs text-on-surface-variant">
              Kosongkan bagian di bawah ini jika tidak ingin mengganti password.
            </p>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="account-current-pass"
                className="text-xs font-semibold text-on-surface-variant"
              >
                Password Saat Ini
              </label>
              <input
                id="account-current-pass"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="account-new-pass"
                  className="text-xs font-semibold text-on-surface-variant"
                >
                  Password Baru (min. 6 karakter)
                </label>
                <input
                  id="account-new-pass"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="account-confirm-pass"
                  className="text-xs font-semibold text-on-surface-variant"
                >
                  Konfirmasi Password Baru
                </label>
                <input
                  id="account-confirm-pass"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-2 self-start inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-sm hover:bg-primary-fixed-dim transition-all disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : "Simpan Perubahan"}
          </button>
        </form>
      </div>
    </div>
  );
}
