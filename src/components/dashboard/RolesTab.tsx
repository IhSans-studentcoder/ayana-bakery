"use client";

import { useState } from "react";
import type { RoleRecord } from "@/lib/types";
import { parsePermissions, toBoolean } from "@/lib/validation";

const AVAILABLE_PERMISSIONS = [
  { id: "users:manage", label: "Kelola User" },
  { id: "roles:manage", label: "Kelola Role" },
  { id: "products:manage", label: "Kelola Produk Roti" },
  { id: "news:manage", label: "Kelola Berita & Info" },
  { id: "profile:read", label: "Akses Profil Dasar" },
];

interface RolesTabProps {
  roles: RoleRecord[];
  loading: boolean;
  onRefresh: () => Promise<void>;
}

export default function RolesTab({ roles, loading, onRefresh }: RolesTabProps) {
  const [editingRole, setEditingRole] = useState<RoleRecord | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState<string[]>(["profile:read"]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<RoleRecord | null>(null);

  const openCreate = () => {
    setError("");
    setEditingRole(null);
    setName("");
    setDescription("");
    setPermissions(["profile:read"]);
    setIsCreating(true);
  };

  const openEdit = (role: RoleRecord) => {
    setError("");
    setIsCreating(false);
    setEditingRole(role);
    setName(role.name);
    setDescription(role.description);
    setPermissions(parsePermissions(role.permissions));
  };

  const closeForm = () => {
    setIsCreating(false);
    setEditingRole(null);
    setError("");
  };

  const togglePermission = (perm: string) => {
    setPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const url = editingRole
        ? `/api/admin/roles/${editingRole.id}`
        : "/api/admin/roles";
      const method = editingRole ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          permissions,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan role.");
        return;
      }

      closeForm();
      await onRefresh();
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setError("");
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/roles/${confirmDelete.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menghapus role.");
        setConfirmDelete(null);
        return;
      }
      setConfirmDelete(null);
      await onRefresh();
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-on-surface">
            Manajemen Role
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Role bawaan (admin &amp; user) dilindungi sistem. Anda dapat menambah role
            tambahan seperti kasir atau pengelola stok.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-sm hover:bg-primary-fixed-dim transition-all self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Tambah Role</span>
        </button>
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

      {(isCreating || editingRole) && (
        <form
          onSubmit={handleSubmit}
          className="p-6 rounded-2xl bg-surface border border-outline-variant/40 shadow-sm flex flex-col gap-4"
        >
          <h3 className="font-serif text-lg font-semibold text-on-surface">
            {editingRole ? `Ubah Role: ${editingRole.name}` : "Tambah Role Baru"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="role-name"
                className="text-xs font-semibold text-on-surface-variant"
              >
                Nama Role
              </label>
              <input
                id="role-name"
                type="text"
                required
                disabled={Boolean(editingRole && toBoolean(editingRole.is_system))}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="contoh: kasir_toko"
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="role-desc"
                className="text-xs font-semibold text-on-surface-variant"
              >
                Deskripsi Singkat
              </label>
              <input
                id="role-desc"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Penjelasan tugas role"
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-on-surface-variant">
              Hak Akses (Permissions)
            </span>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_PERMISSIONS.map((perm) => {
                const checked = permissions.includes(perm.id);
                const locked = Boolean(
                  editingRole &&
                    toBoolean(editingRole.is_system) &&
                    editingRole.name.toLowerCase() === "admin"
                );
                return (
                  <label
                    key={perm.id}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                      checked
                        ? "bg-primary-fixed/40 border-primary/40 text-on-surface"
                        : "bg-surface-container-low border-outline-variant/30 text-on-surface-variant"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={locked}
                      onChange={() => togglePermission(perm.id)}
                      className="rounded text-primary focus:ring-primary"
                    />
                    <span>{perm.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan Role"}
            </button>
            <button
              type="button"
              onClick={closeForm}
              className="px-4 py-2.5 rounded-xl bg-surface-container text-sm font-medium text-on-surface"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="p-8 text-center text-sm text-on-surface-variant bg-surface rounded-2xl border border-outline-variant/20">
          Memuat daftar role...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roles.map((role) => {
            const isSystem = toBoolean(role.is_system);
            const perms = parsePermissions(role.permissions);

            return (
              <div
                key={role.id}
                className="p-5 rounded-2xl bg-surface border border-outline-variant/30 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold text-on-surface capitalize">
                      {role.name}
                    </h3>
                    {isSystem ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-[11px] font-semibold text-secondary">
                        Role Sistem
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed/50 text-[11px] font-semibold text-on-primary-fixed">
                        Kustom
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant">
                    {role.description || "-"}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {perms.map((p) => (
                      <span
                        key={p}
                        className="px-2 py-0.5 rounded-md bg-surface-container-low border border-outline-variant/30 text-[11px] text-on-surface-variant"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-surface-container">
                  <button
                    type="button"
                    onClick={() => openEdit(role)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-primary hover:bg-surface-container"
                  >
                    <span className="material-symbols-outlined text-base">edit</span>
                    <span>Ubah</span>
                  </button>
                  {!isSystem && (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(role)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-error hover:bg-error-container"
                    >
                      <span className="material-symbols-outlined text-base">
                        delete
                      </span>
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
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
              Hapus Role?
            </h3>
            <p className="text-sm text-on-surface-variant">
              Anda yakin ingin menghapus role <strong>{confirmDelete.name}</strong>?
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
                disabled={saving}
                onClick={handleDelete}
                className="px-5 py-2 rounded-xl bg-error text-on-error text-sm font-semibold disabled:opacity-60"
              >
                {saving ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
