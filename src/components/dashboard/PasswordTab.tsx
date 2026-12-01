"use client";

import { useState } from "react";
import type { SafeUser } from "@/lib/types";

export default function PasswordTab({ user }: { user: SafeUser }) {
  const [name, setName] = useState(user.name);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword && newPassword !== confirmPassword) {
      setError("Konfirmasi password baru tidak cocok.");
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
        setError(data.error || "Gagal menyimpan perubahan.");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setMessage(data.message || "Berhasil diperbarui.");
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 max-w-xl">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-on-surface">
          Keamanan &amp; Ganti Password
        </h2>
        <p className="text-xs sm:text-sm text-on-surface-variant">
          Jika masih menggunakan password bawaan awal (<code>123456</code>), segera ganti
          dengan password yang kuat sebelum website dipublikasikan.
        </p>
      </div>

      {message && (
        <div
          role="status"
          className="p-4 rounded-2xl bg-primary-fixed/30 border border-primary/30 text-sm text-on-surface"
        >
          {message}
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-error-container text-on-error-container text-sm"
        >
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-2xl bg-surface border border-outline-variant/30 shadow-sm flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-name"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Nama Admin
          </label>
          <input
            id="admin-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-current-pass"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Password Saat Ini
          </label>
          <input
            id="admin-current-pass"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Masukkan password saat ini"
            className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-new-pass"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Password Baru (minimal 6 karakter)
          </label>
          <input
            id="admin-new-pass"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimal 6 karakter"
            className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-confirm-pass"
            className="text-xs font-semibold text-on-surface-variant"
          >
            Ulangi Password Baru
          </label>
          <input
            id="admin-confirm-pass"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Ketik ulang password baru"
            className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="mt-2 self-start px-6 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-sm hover:bg-primary-fixed-dim disabled:opacity-60"
        >
          {saving ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </form>
    </div>
  );
}
