"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductRecord } from "@/lib/types";
import { formatRupiah, toBoolean } from "@/lib/validation";
import ImageUploadField from "./ImageUploadField";

interface ProductsTabProps {
  products: ProductRecord[];
  loading: boolean;
  onRefresh: () => Promise<void>;
}

const PRODUCT_CATEGORIES = [
  "Roti Lembut & Milk Bun",
  "Croissant & Pastry",
  "Bolen & Kue Rumahan",
  "Roti Harian & Bekal",
  "Cookies & Snack Box",
];

export default function ProductsTab({
  products,
  loading,
  onRefresh,
}: ProductsTabProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [editing, setEditing] = useState<ProductRecord | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState(PRODUCT_CATEGORIES[0]);
  const [price, setPrice] = useState("15000");
  const [description, setDescription] = useState("");
  const [imagePath, setImagePath] = useState("/images/hero-showcase.png");
  const [isAvailable, setIsAvailable] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<ProductRecord | null>(null);

  const openCreate = () => {
    setError("");
    setEditing(null);
    setName("");
    setCategory(PRODUCT_CATEGORIES[0]);
    setPrice("15000");
    setDescription("");
    setImagePath("/images/hero-showcase.png");
    setIsAvailable(true);
    setIsCreating(true);
  };

  const openEdit = (item: ProductRecord) => {
    setError("");
    setIsCreating(false);
    setEditing(item);
    setName(item.name);
    setCategory(item.category || PRODUCT_CATEGORIES[0]);
    setPrice(String(item.price || 0));
    setDescription(item.description || "");
    setImagePath(item.image_path || "/images/hero-showcase.png");
    setIsAvailable(toBoolean(item.is_available));
  };

  const closeForm = () => {
    setIsCreating(false);
    setEditing(null);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const url = editing
        ? `/api/admin/products/${editing.id}`
        : "/api/admin/products";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          category,
          price: Number(price) || 0,
          description,
          image_path: imagePath,
          is_available: isAvailable,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan produk.");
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
      const res = await fetch(`/api/admin/products/${confirmDelete.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menghapus produk.");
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
            Katalog Produk Roti &amp; Pastry
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Produk yang berstatus tersedia otomatis tampil di bagian menu pada halaman utama.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-sm hover:bg-primary-fixed-dim transition-all self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Tambah Produk</span>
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

      {(isCreating || editing) && (
        <form
          onSubmit={handleSubmit}
          className="p-6 rounded-2xl bg-surface border border-outline-variant/40 shadow-sm flex flex-col gap-4"
        >
          <h3 className="font-serif text-lg font-semibold text-on-surface">
            {editing ? `Ubah Produk: ${editing.name}` : "Tambah Varian Roti Baru"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label
                htmlFor="prod-name"
                className="text-xs font-semibold text-on-surface-variant"
              >
                Nama Roti / Pastry
              </label>
              <input
                id="prod-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Milk Bun Keju Susu"
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="prod-price"
                className="text-xs font-semibold text-on-surface-variant"
              >
                Harga (Rp)
              </label>
              <input
                id="prod-price"
                type="number"
                min="0"
                step="500"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="prod-category"
                className="text-xs font-semibold text-on-surface-variant"
              >
                Kategori
              </label>
              <select
                id="prod-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <label className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                  className="rounded text-primary focus:ring-primary"
                />
                <span>Tersedia untuk dipesan</span>
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="prod-desc"
              className="text-xs font-semibold text-on-surface-variant"
            >
              Deskripsi Singkat
            </label>
            <textarea
              id="prod-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ceritakan rasa, isi, atau kecocokan untuk bekal/titip jual..."
              className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <ImageUploadField
            label="Foto Produk"
            value={imagePath}
            prefix="product"
            onChange={setImagePath}
          />

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan Produk"}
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
          Memuat katalog produk...
        </div>
      ) : products.length === 0 ? (
        <div className="p-8 text-center text-sm text-on-surface-variant bg-surface rounded-2xl border border-outline-variant/20">
          Belum ada produk roti di database. Klik <strong>Tambah Produk</strong> untuk
          mulai mengisi katalog.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((item) => {
            const available = toBoolean(item.is_available);
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-surface border border-outline-variant/30 shadow-sm flex flex-col sm:flex-row gap-4"
              >
                <div className="relative w-full sm:w-28 h-40 sm:h-28 rounded-xl overflow-hidden bg-surface-container shrink-0">
                  <Image
                    src={item.image_path || "/images/hero-showcase.png"}
                    alt={item.name}
                    fill
                    unoptimized={Boolean(item.image_path?.startsWith("http"))}
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-wider font-semibold text-secondary">
                        {item.category}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          available
                            ? "bg-primary-fixed/50 text-on-primary-fixed"
                            : "bg-surface-container-high text-on-surface-variant"
                        }`}
                      >
                        {available ? "Tersedia" : "Habis"}
                      </span>
                    </div>
                    <h3 className="font-serif text-base font-semibold text-on-surface mt-0.5">
                      {item.name}
                    </h3>
                    <p className="text-xs font-bold text-primary mt-0.5">
                      {formatRupiah(item.price)}
                    </p>
                    <p className="text-xs text-on-surface-variant line-clamp-2 mt-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-surface-container">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold text-primary hover:bg-surface-container"
                    >
                      <span className="material-symbols-outlined text-base">edit</span>
                      <span>Ubah</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(item)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold text-error hover:bg-error-container"
                    >
                      <span className="material-symbols-outlined text-base">
                        delete
                      </span>
                      <span>Hapus</span>
                    </button>
                  </div>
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
              Hapus Produk?
            </h3>
            <p className="text-sm text-on-surface-variant">
              Anda yakin ingin menghapus <strong>{confirmDelete.name}</strong>?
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
