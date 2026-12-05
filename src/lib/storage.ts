import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import {
  deleteMediaFromDrive,
  isAppsScriptConfigured,
  uploadMediaToDrive,
} from "./apps-script";

/**
 * Modul abstraksi penyimpanan media.
 * Menggunakan Google Drive (melalui Google Apps Script) saat terkonfigurasi,
 * dengan fallback lokal `public/uploads/` jika Apps Script belum disiapkan.
 */

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_FILE_SIZE_BYTES = 3 * 1024 * 1024; // 3 MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

function hasValidImageSignature(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;
  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  return false;
}

export function extractGoogleDriveFileId(urlOrPath: string): string | null {
  if (!urlOrPath) return null;
  try {
    const parsed = new URL(urlOrPath);
    if (parsed.hostname.includes("drive.google.com")) {
      const idParam = parsed.searchParams.get("id");
      if (idParam) return idParam;
      const match = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      if (match?.[1]) return match[1];
    }
    if (parsed.hostname.includes("googleusercontent.com")) {
      const match = parsed.pathname.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (match?.[1]) return match[1];
    }
  } catch {
    return null;
  }
  return null;
}

export class StorageValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageValidationError";
  }
}

export async function saveFile(file: File, prefix = "media"): Promise<string> {
  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    throw new StorageValidationError(
      "Format gambar tidak didukung. Gunakan file JPG, PNG, atau WEBP."
    );
  }

  if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
    throw new StorageValidationError(
      "Ukuran gambar harus lebih dari 0 dan maksimal 3 MB."
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!hasValidImageSignature(buffer, file.type)) {
    throw new StorageValidationError(
      "Isi file tidak sesuai dengan format gambar yang diizinkan (JPG/PNG/WEBP)."
    );
  }

  const safePrefix =
    prefix.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 24) || "media";
  const uniqueId = crypto.randomBytes(8).toString("hex");
  const filename = `${safePrefix}-${Date.now()}-${uniqueId}${ext}`;

  if (isAppsScriptConfigured()) {
    const uploaded = await uploadMediaToDrive({
      fileName: filename,
      mimeType: file.type,
      base64Data: buffer.toString("base64"),
    });
    return uploaded.url;
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const targetPath = path.join(UPLOAD_DIR, filename);
  await fs.writeFile(targetPath, buffer);
  return `/uploads/${filename}`;
}

export async function deleteFile(mediaPathOrUrl: string): Promise<void> {
  if (!mediaPathOrUrl) return;

  const driveFileId = extractGoogleDriveFileId(mediaPathOrUrl);
  if (driveFileId && isAppsScriptConfigured()) {
    try {
      await deleteMediaFromDrive(driveFileId);
    } catch {
      // Abaikan jika gagal menghapus di Drive agar proses hapus record tetap berjalan
    }
    return;
  }

  if (!mediaPathOrUrl.startsWith("/uploads/")) {
    return;
  }

  const fileName = path.basename(mediaPathOrUrl);
  if (!fileName || fileName === ".gitkeep") {
    return;
  }

  const resolvedPath = path.resolve(UPLOAD_DIR, fileName);
  if (!resolvedPath.startsWith(path.resolve(UPLOAD_DIR) + path.sep)) {
    return;
  }

  try {
    await fs.unlink(resolvedPath);
  } catch {
    // Abaikan jika file sudah tidak ada di disk
  }
}
