"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { NewsRecord } from "@/lib/types";
import ImageUploadField from "./ImageUploadField";

interface NewsTabProps {
  news: NewsRecord[];
  loading: boolean;
  onRefresh: () => Promise<void>;
}

export default function NewsTab({ news, loading, onRefresh }: NewsTabProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [editing, setEditing] = useState<NewsRecord | null>(null);
  const [previewItem, setPreviewItem] = useState<NewsRecord | null>(null);
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [thumbnailPath, setThumbnailPath] = useState("/images/hero-showcase.png");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<NewsRecord | null>(null);

  const openCreate = () => {
    setError("");
    setEditing(null);
    setTitle("");
    setExcerpt("");
    setContent("");
    setThumbnailPath("/images/hero-showcase.png");
    setStatus("draft");
    setIsCreating(true);
  };

  const openEdit = (item: NewsRecord) => {
    setError("");
    setIsCreating(false);
    setEditing(item);
    setTitle(item.title);
    setExcerpt(item.excerpt || "");
    setContent(item.content || "");
    setThumbnailPath(item.thumbnail_path || "/images/hero-showcase.png");
    setStatus(item.status === "published" ? "published" : "draft");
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
      const url = editing ? `/api/admin/news/${editing.id}` : "/api/admin/news";
      const method = editing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          excerpt,
          content,
          thumbnail_path: thumbnailPath,
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan berita/info.");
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
      const res = await fetch(`/api/admin/news/${confirmDelete.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal menghapus berita/info.");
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
            Kelola Berita &amp; Info
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Buat catatan info promo, jadwal libur, atau pengumuman yang dapat dibagikan
            lewat tautan halaman <code className="text-primary">/berita/slug</code>.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold shadow-sm hover:bg-primary-fixed-dim transition-all self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Tulis Berita / Info</span>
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
            {editing ? `Ubah Info: ${editing.title}` : "Tambah Berita / Info Baru"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label
                htmlFor="news-title"
                className="text-xs font-semibold text-on-surface-variant"
              >
                Judul
              </label>
              <input
                id="news-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Jadwal Pengantaran Roti Selama Libur Sekolah"
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="news-status"
                className="text-xs font-semibold text-on-surface-variant"
              >
                Status
              </label>
              <select
                id="news-status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value === "published" ? "published" : "draft")
                }
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="draft">Draft (Disimpan saja)</option>
                <option value="published">Published (Bisa dibuka via link)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-excerpt"
              className="text-xs font-semibold text-on-surface-variant"
            >
              Ringkasan Singkat
            </label>
            <input
              id="news-excerpt"
              type="text"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Ringkasan singkat satu kalimat..."
              className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-content"
              className="text-xs font-semibold text-on-surface-variant"
            >
              Isi Lengkap
            </label>
            <textarea
              id="news-content"
              rows={5}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tuliskan isi info atau pengumuman secara lengkap..."
              className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <ImageUploadField
            label="Thumbnail Gambar"
            value={thumbnailPath}
            prefix="news"
            onChange={setThumbnailPath}
          />

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan Berita / Info"}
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
          Memuat daftar berita...
        </div>
      ) : news.length === 0 ? (
        <div className="p-8 text-center text-sm text-on-surface-variant bg-surface rounded-2xl border border-outline-variant/20">
          Belum ada berita atau info yang dibuat. Klik{" "}
          <strong>Tulis Berita / Info</strong> untuk menambahkan.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {news.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-surface border border-outline-variant/30 shadow-sm flex flex-col sm:flex-row gap-4"
            >
              <div className="relative w-full sm:w-36 h-40 sm:h-28 rounded-xl overflow-hidden bg-surface-container shrink-0">
                <Image
                  src={item.thumbnail_path || "/images/hero-showcase.png"}
                  alt={item.title}
                  fill
                  unoptimized={Boolean(item.thumbnail_path?.startsWith("http"))}
                  className="object-cover"
                  sizes="144px"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        item.status === "published"
                          ? "bg-primary-fixed/50 text-on-primary-fixed"
                          : "bg-surface-container-high text-on-surface-variant"
                      }`}
                    >
                      {item.status === "published" ? "Published" : "Draft"}
                    </span>
                    <span className="text-[11px] text-on-surface-variant">
                      /berita/{item.slug}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-on-surface mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant line-clamp-2 mt-1">
                    {item.excerpt || item.content}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-surface-container">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold text-secondary hover:bg-surface-container"
                  >
                    <span className="material-symbols-outlined text-base">
                      visibility
                    </span>
                    <span>Pratinjau</span>
                  </button>
                  {item.status === "published" && (
                    <Link
                      href={`/berita/${item.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold text-primary hover:bg-surface-container"
                    >
                      <span className="material-symbols-outlined text-base">
                        open_in_new
                      </span>
                      <span>Buka Link</span>
                    </Link>
                  )}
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
          ))}
        </div>
      )}

      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-surface p-6 sm:p-8 shadow-2xl border border-outline-variant/40 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-widest text-primary font-bold">
                Pratinjau ({previewItem.status})
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Tutup pratinjau"
                className="p-1.5 rounded-lg hover:bg-surface-container"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
            <h3 className="font-serif text-2xl font-semibold text-on-surface">
              {previewItem.title}
            </h3>
            <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-surface-container">
              <Image
                src={previewItem.thumbnail_path || "/images/hero-showcase.png"}
                alt={previewItem.title}
                fill
                unoptimized={Boolean(previewItem.thumbnail_path?.startsWith("http"))}
                className="object-cover"
                sizes="640px"
              />
            </div>
            <p className="text-sm text-on-surface-variant whitespace-pre-line leading-relaxed">
              {previewItem.content}
            </p>
          </div>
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
              Hapus Berita / Info?
            </h3>
            <p className="text-sm text-on-surface-variant">
              Anda yakin ingin menghapus <strong>{confirmDelete.title}</strong>?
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
