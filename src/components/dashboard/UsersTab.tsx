"use client";

import { useState } from "react";
import type { RoleRecord, SafeUser } from "@/lib/types";

interface UsersTabProps {
  currentUserId: string;
  users: SafeUser[];
  roles: RoleRecord[];
  loading: boolean;
  onRefresh: () => Promise<void>;
}

export default function UsersTab({
  currentUserId,
  users,
  roles,
  loading,
  onRefresh,
}: UsersTabProps) {
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<SafeUser | null>(null);

  const filtered = users.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role_name.toLowerCase().includes(q)
    );
  });

  const handleUpdateUser = async (
    id: string,
    payload: { role_id?: string; status?: string }
  ) => {
    setError("");
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memperbarui user.");
        return;
      }
      await onRefresh();
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteUser = async () => {
    if (!confirmDelete) return;
    setError("");
    setBusyId(confirmDelete.id);
    try {
      const res = await fetch(`/api/admin/users/${confirmDelete.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menghapus user.");
        return;
      }
      setConfirmDelete(null);
      await onRefresh();
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-on-surface">
            Manajemen User
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Kelola daftar akun pengguna, role akses, dan status aktif.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <span className="material-symbols-outlined text-lg text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2">
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, email, atau role..."
            aria-label="Cari user"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-error-container text-on-error-container text-sm flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">error</span>
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-sm text-on-surface-variant bg-surface rounded-2xl border border-outline-variant/20">
          Memuat daftar user...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-8 text-center text-sm text-on-surface-variant bg-surface rounded-2xl border border-outline-variant/20">
          Tidak ada user yang cocok dengan pencarian Anda.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-outline-variant/30 bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-container-low text-xs uppercase tracking-wider text-secondary border-b border-outline-variant/30">
              <tr>
                <th className="px-4 py-3.5 font-semibold">Nama &amp; Email</th>
                <th className="px-4 py-3.5 font-semibold">Role</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
                <th className="px-4 py-3.5 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {filtered.map((user) => {
                const isSelf = user.id === currentUserId;
                const isBusy = busyId === user.id;

                return (
                  <tr key={user.id} className="hover:bg-surface-container-low/50">
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col">
                        <span className="font-semibold text-on-surface">
                          {user.name}{" "}
                          {isSelf && (
                            <span className="ml-1 text-[11px] px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-semibold">
                              Anda
                            </span>
                          )}
                        </span>
                        <span className="text-xs text-on-surface-variant">
                          {user.email}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        aria-label={`Ubah role ${user.name}`}
                        value={user.role_id}
                        disabled={isBusy || isSelf}
                        onChange={(e) =>
                          handleUpdateUser(user.id, { role_id: e.target.value })
                        }
                        className="px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/40 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
                      >
                        {roles.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        disabled={isBusy || isSelf}
                        onClick={() =>
                          handleUpdateUser(user.id, {
                            status: user.status === "active" ? "inactive" : "active",
                          })
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-colors disabled:opacity-60 ${
                          user.status === "active"
                            ? "bg-primary-fixed/50 text-on-primary-fixed hover:bg-primary-fixed"
                            : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            user.status === "active" ? "bg-primary" : "bg-outline"
                          }`}
                        />
                        <span>
                          {user.status === "active" ? "Aktif" : "Nonaktif"}
                        </span>
                      </button>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        disabled={isBusy || isSelf}
                        onClick={() => setConfirmDelete(user)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-error hover:bg-error-container transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <span className="material-symbols-outlined text-base">
                          delete
                        </span>
                        <span>Hapus</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-surface p-6 shadow-2xl border border-outline-variant/40 flex flex-col gap-4">
            <h3 className="font-serif text-xl font-semibold text-on-surface">
              Hapus User?
            </h3>
            <p className="text-sm text-on-surface-variant">
              Anda yakin ingin menghapus akun <strong>{confirmDelete.name}</strong> (
              {confirmDelete.email})? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-xl bg-surface-container text-sm font-medium text-on-surface"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={busyId === confirmDelete.id}
                onClick={handleDeleteUser}
                className="px-5 py-2 rounded-xl bg-error text-on-error text-sm font-semibold disabled:opacity-60"
              >
                {busyId === confirmDelete.id ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
