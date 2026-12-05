"use client";

import { useState } from "react";
import Image from "next/image";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  prefix: string;
  onChange: (newPath: string) => void;
}

export default function ImageUploadField({
  label,
  value,
  prefix,
  onChange,
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("prefix", prefix);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setUploadError(data.error || "Gagal mengunggah gambar.");
        return;
      }

      onChange(data.path);
    } catch {
      setUploadError("Gagal menghubungi server saat mengunggah gambar.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-semibold text-on-surface-variant">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 rounded-2xl bg-surface-container-low border border-outline-variant/30">
        <div className="relative w-24 h-20 rounded-xl overflow-hidden bg-surface-container shrink-0 border border-outline-variant/30">
          <Image
            src={value || "/images/hero-showcase.png"}
            alt={label}
            fill
            unoptimized={Boolean(value?.startsWith("http"))}
            className="object-cover"
            sizes="96px"
          />
        </div>
        <div className="flex flex-col gap-1.5 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface border border-outline-variant/40 text-xs font-semibold text-primary hover:bg-surface-container cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-base">upload</span>
              <span>{uploading ? "Mengunggah..." : "Pilih Gambar"}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                disabled={uploading}
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
            {value && value !== "/images/hero-showcase.png" && (
              <button
                type="button"
                onClick={() => onChange("/images/hero-showcase.png")}
                className="text-xs text-on-surface-variant hover:text-error underline"
              >
                Pakai gambar default
              </button>
            )}
          </div>
          <p className="text-[11px] text-on-surface-variant break-all">
            Format JPG, PNG, atau WEBP (maks. 3 MB). Disimpan ke Google Drive. Link:{" "}
            <code>{value || "-"}</code>
          </p>
          {uploadError && (
            <p role="alert" className="text-xs text-error font-medium">
              {uploadError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
