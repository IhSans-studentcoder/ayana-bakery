import type { TableName } from "./types";

export class AppsScriptError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = "AppsScriptError";
    this.statusCode = statusCode;
  }
}

interface AppsScriptResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export function isAppsScriptConfigured(): boolean {
  const url = process.env.APPS_SCRIPT_URL?.trim() || "";
  const secret = process.env.APPS_SCRIPT_SECRET?.trim() || "";
  if (!url || !secret) return false;
  if (url.includes("YOUR_DEPLOYMENT_ID")) return false;
  return true;
}

async function callAppsScript<T>(payload: Record<string, unknown>): Promise<T> {
  const url = process.env.APPS_SCRIPT_URL?.trim();
  const secret = process.env.APPS_SCRIPT_SECRET?.trim();

  if (!url || !secret || url.includes("YOUR_DEPLOYMENT_ID")) {
    throw new AppsScriptError(
      "Koneksi Google Spreadsheet belum dikonfigurasi. Lengkapi APPS_SCRIPT_URL dan APPS_SCRIPT_SECRET di .env.local sesuai panduan documentation/SETUP.md.",
      503
    );
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        secret,
      }),
      cache: "no-store",
      redirect: "follow",
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Network error";
    throw new AppsScriptError(
      `Gagal menghubungi Google Apps Script: ${msg}`,
      502
    );
  }

  const rawText = await response.text();
  let parsed: AppsScriptResponse<T>;
  try {
    parsed = JSON.parse(rawText) as AppsScriptResponse<T>;
  } catch {
    throw new AppsScriptError(
      "Respons Google Apps Script bukan JSON yang valid. Pastikan deployment Web App mengizinkan akses 'Anyone' dan kode code.gs terbaru sudah di-deploy.",
      502
    );
  }

  if (!parsed.ok) {
    throw new AppsScriptError(
      parsed.error || "Permintaan ke Google Apps Script gagal.",
      parsed.error === "Unauthorized" ? 401 : 400
    );
  }

  return parsed.data as T;
}

export async function listRecords<T>(
  table: TableName,
  filter?: Record<string, string | boolean | number>
): Promise<T[]> {
  return callAppsScript<T[]>({
    action: "list",
    table,
    ...(filter ? { filter } : {}),
  });
}

export async function getRecordById<T>(
  table: TableName,
  id: string
): Promise<T | null> {
  return callAppsScript<T | null>({
    action: "getById",
    table,
    id,
  });
}

export async function findOneRecord<T>(
  table: TableName,
  field: string,
  value: string,
  caseInsensitive = false
): Promise<T | null> {
  return callAppsScript<T | null>({
    action: "findOne",
    table,
    field,
    value,
    caseInsensitive,
  });
}

export async function createRecord<T>(
  table: TableName,
  data: Record<string, unknown>
): Promise<T> {
  return callAppsScript<T>({
    action: "create",
    table,
    data,
  });
}

export async function updateRecord<T>(
  table: TableName,
  id: string,
  data: Record<string, unknown>
): Promise<T> {
  return callAppsScript<T>({
    action: "update",
    table,
    id,
    data,
  });
}

export async function deleteRecord(
  table: TableName,
  id: string
): Promise<{ deleted: boolean; id: string }> {
  return callAppsScript<{ deleted: boolean; id: string }>({
    action: "delete",
    table,
    id,
  });
}
