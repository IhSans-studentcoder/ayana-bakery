import crypto from "node:crypto";
import dns from "node:dns";
import http from "node:http";
import https from "node:https";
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

const CONNECT_TIMEOUT_MS = 3500;
const ATTEMPT_TIMEOUT_MS = 12000;
const BAD_IP_TTL_MS = 60000;
const GOOD_IP_TTL_MS = 120000;

const TLS_SECURE_OPTIONS =
  crypto.constants.SSL_OP_LEGACY_SERVER_CONNECT |
  crypto.constants.SSL_OP_ALLOW_UNSAFE_LEGACY_RENEGOTIATION;

const badIpUntil = new Map<string, number>();
const lastGoodIp = new Map<string, { ip: string; expiresAt: number }>();

export function isAppsScriptConfigured(): boolean {
  const url = process.env.APPS_SCRIPT_URL?.trim() || "";
  const secret = process.env.APPS_SCRIPT_SECRET?.trim() || "";
  if (!url || !secret) return false;
  if (url.includes("YOUR_DEPLOYMENT_ID")) return false;
  return true;
}

function resolveIpv4Candidates(hostname: string): Promise<string[]> {
  return new Promise((resolve, reject) => {
    dns.lookup(hostname, { all: true, family: 4 }, (err, addresses) => {
      if (err || !addresses || addresses.length === 0) {
        reject(err || new Error(`Gagal menyelesaikan DNS untuk ${hostname}`));
        return;
      }

      const now = Date.now();
      const allIps = addresses.map((a) => a.address);
      const healthy = allIps.filter((ip) => (badIpUntil.get(ip) || 0) <= now);
      const pool = healthy.length > 0 ? healthy : allIps;

      const cached = lastGoodIp.get(hostname);
      if (cached && cached.expiresAt > now && pool.includes(cached.ip)) {
        resolve([cached.ip, ...pool.filter((ip) => ip !== cached.ip)]);
        return;
      }

      resolve(pool);
    });
  });
}

function sendHttp1Once(
  parsed: URL,
  method: "GET" | "POST",
  bodyString: string | null
): Promise<{ statusCode: number; location: string; text: string }> {
  return new Promise((resolve, reject) => {
    const headers: Record<string, string | number> = {
      Accept: "application/json",
      Connection: "close",
    };
    if (method === "POST" && bodyString !== null) {
      headers["Content-Type"] = "application/json";
      headers["Content-Length"] = Buffer.byteLength(bodyString);
    }

    const req = http.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 80,
        path: `${parsed.pathname}${parsed.search}`,
        method,
        timeout: ATTEMPT_TIMEOUT_MS,
        headers,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode || 0,
            location: res.headers.location || "",
            text: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error(`Timeout menghubungi ${parsed.hostname}`));
    });
    req.on("error", reject);

    if (method === "POST" && bodyString !== null) {
      req.write(bodyString);
    }
    req.end();
  });
}

function sendHttpsSingleIp(
  parsed: URL,
  method: "GET" | "POST",
  bodyString: string | null,
  targetIp: string,
  timeoutMs = ATTEMPT_TIMEOUT_MS
): Promise<{
  statusCode: number;
  location: string;
  text: string;
  sentRequest: boolean;
}> {
  return new Promise((resolve, reject) => {
    let connected = false;
    let settled = false;

    const headers: Record<string, string | number> = {
      Accept: "application/json",
      Connection: "close",
    };
    if (method === "POST" && bodyString !== null) {
      headers["Content-Type"] = "application/json";
      headers["Content-Length"] = Buffer.byteLength(bodyString);
    }

    const req = https.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 443,
        path: `${parsed.pathname}${parsed.search}`,
        method,
        family: 4,
        timeout: timeoutMs,
        // Google Apps Script melakukan TLS renegotiation saat POST; paksa TLS 1.2 + legacy renegotiation
        maxVersion: "TLSv1.2",
        secureOptions: TLS_SECURE_OPTIONS,
        lookup: (_hostname, options, callback) => {
          if ("all" in options && options.all) {
            (
              callback as (
                err: NodeJS.ErrnoException | null,
                addresses: dns.LookupAddress[]
              ) => void
            )(null, [{ address: targetIp, family: 4 }]);
          } else {
            (
              callback as (
                err: NodeJS.ErrnoException | null,
                address: string,
                family: number
              ) => void
            )(null, targetIp, 4);
          }
        },
        headers,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          if (settled) return;
          settled = true;
          clearTimeout(connectTimer);
          clearTimeout(hardTimer);
          badIpUntil.delete(targetIp);
          lastGoodIp.set(parsed.hostname, {
            ip: targetIp,
            expiresAt: Date.now() + GOOD_IP_TTL_MS,
          });
          resolve({
            statusCode: res.statusCode || 0,
            location: res.headers.location || "",
            text: Buffer.concat(chunks).toString("utf8"),
            sentRequest: true,
          });
        });
      }
    );

    const fail = (err: Error) => {
      if (settled) return;
      settled = true;
      clearTimeout(connectTimer);
      clearTimeout(hardTimer);
      badIpUntil.set(targetIp, Date.now() + BAD_IP_TTL_MS);
      const wrapped = err as Error & { sentRequest?: boolean };
      wrapped.sentRequest = connected;
      reject(wrapped);
    };

    const connectTimer = setTimeout(() => {
      if (!connected) {
        req.destroy(
          new Error(
            `Gagal menyambung (TCP/TLS timeout) ke ${parsed.hostname} (${targetIp})`
          )
        );
      }
    }, CONNECT_TIMEOUT_MS);

    const hardTimer = setTimeout(() => {
      req.destroy(
        new Error(
          `Timeout menunggu respons dari ${parsed.hostname} (${targetIp})`
        )
      );
    }, timeoutMs);

    req.on("socket", (socket) => {
      socket.on("secureConnect", () => {
        connected = true;
        clearTimeout(connectTimer);
      });
    });

    req.on("timeout", () => {
      req.destroy(
        new Error(
          `Timeout koneksi ke ${parsed.hostname} (${targetIp})`
        )
      );
    });
    req.on("error", (err) => fail(err));

    if (method === "POST" && bodyString !== null) {
      req.write(bodyString);
    }
    req.end();
  });
}

async function sendHttpRequest(
  targetUrl: string,
  method: "GET" | "POST",
  bodyString: string | null,
  allowRetryAfterSend: boolean,
  redirectsLeft = 5,
  timeoutMs = ATTEMPT_TIMEOUT_MS
): Promise<{ statusCode: number; text: string }> {
  let parsed: URL;
  try {
    parsed = new URL(targetUrl);
  } catch {
    throw new Error("URL Google Apps Script tidak valid.");
  }

  let response: { statusCode: number; location: string; text: string };

  if (parsed.protocol !== "https:") {
    response = await sendHttp1Once(parsed, method, bodyString);
  } else {
    const ips = await resolveIpv4Candidates(parsed.hostname);
    const candidates = ips.slice(0, 4);
    let lastError: unknown;
    let resolvedResponse:
      | { statusCode: number; location: string; text: string }
      | undefined;

    for (const ip of candidates) {
      try {
        resolvedResponse = await sendHttpsSingleIp(
          parsed,
          method,
          bodyString,
          ip,
          timeoutMs
        );
        break;
      } catch (err) {
        lastError = err;
        const sentRequest =
          typeof err === "object" &&
          err !== null &&
          "sentRequest" in err &&
          Boolean((err as { sentRequest?: boolean }).sentRequest);

        // Jika TCP belum pernah tersambung (misal ETIMEDOUT), aman berpindah ke IP berikutnya.
        // Jika request sudah terkirim untuk operasi tulis, hentikan retry langsung agar idempotensi bisa dicek dulu.
        if (sentRequest && !allowRetryAfterSend) {
          throw err;
        }
      }
    }

    if (!resolvedResponse) {
      throw lastError instanceof Error
        ? lastError
        : new Error("Gagal terhubung ke Google Apps Script.");
    }
    response = resolvedResponse;
  }

  if (
    response.statusCode >= 300 &&
    response.statusCode < 400 &&
    response.location &&
    redirectsLeft > 0
  ) {
    const nextUrl = new URL(response.location, parsed).toString();
    const nextMethod: "GET" | "POST" =
      response.statusCode === 307 || response.statusCode === 308
        ? method
        : "GET";
    const nextBody = nextMethod === "POST" ? bodyString : null;
    // Tahap GET setelah redirect 302 Google Apps Script selalu aman di-retry lintas IP
    return sendHttpRequest(
      nextUrl,
      nextMethod,
      nextBody,
      true,
      redirectsLeft - 1,
      timeoutMs
    );
  }

  return { statusCode: response.statusCode, text: response.text };
}

async function callAppsScript<T>(
  payload: Record<string, unknown>,
  allowRetryAfterSend: boolean,
  timeoutMs = ATTEMPT_TIMEOUT_MS
): Promise<T> {
  const url = process.env.APPS_SCRIPT_URL?.trim();
  const secret = process.env.APPS_SCRIPT_SECRET?.trim();

  if (!url || !secret || url.includes("YOUR_DEPLOYMENT_ID")) {
    throw new AppsScriptError(
      "Koneksi Google Spreadsheet belum dikonfigurasi. Lengkapi APPS_SCRIPT_URL dan APPS_SCRIPT_SECRET di .env.local sesuai panduan documentation/SETUP.md.",
      503
    );
  }

  let rawText = "";
  try {
    const bodyString = JSON.stringify({
      ...payload,
      secret,
    });
    const result = await sendHttpRequest(
      url,
      "POST",
      bodyString,
      allowRetryAfterSend,
      5,
      timeoutMs
    );
    rawText = result.text;
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Network error";
    throw new AppsScriptError(
      `Gagal menghubungi Google Apps Script: ${msg}`,
      502
    );
  }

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
  return callAppsScript<T[]>(
    {
      action: "list",
      table,
      ...(filter ? { filter } : {}),
    },
    true
  );
}

export async function getRecordById<T>(
  table: TableName,
  id: string
): Promise<T | null> {
  return callAppsScript<T | null>(
    {
      action: "getById",
      table,
      id,
    },
    true
  );
}

export async function findOneRecord<T>(
  table: TableName,
  field: string,
  value: string,
  caseInsensitive = false
): Promise<T | null> {
  return callAppsScript<T | null>(
    {
      action: "findOne",
      table,
      field,
      value,
      caseInsensitive,
    },
    true
  );
}

export async function createRecord<T>(
  table: TableName,
  data: Record<string, unknown>
): Promise<T> {
  const recordId =
    typeof data.id === "string" && data.id ? data.id : crypto.randomUUID();
  const payloadData = { ...data, id: recordId };

  try {
    return await callAppsScript<T>(
      {
        action: "create",
        table,
        data: payloadData,
      },
      false
    );
  } catch (err) {
    if (err instanceof AppsScriptError && err.statusCode === 502) {
      const alreadyCreated = await getRecordById<T>(table, recordId).catch(
        () => null
      );
      if (alreadyCreated) {
        return alreadyCreated;
      }
      return callAppsScript<T>(
        {
          action: "create",
          table,
          data: payloadData,
        },
        false
      );
    }
    throw err;
  }
}

export async function updateRecord<T>(
  table: TableName,
  id: string,
  data: Record<string, unknown>
): Promise<T> {
  try {
    return await callAppsScript<T>(
      {
        action: "update",
        table,
        id,
        data,
      },
      true
    );
  } catch (err) {
    if (err instanceof AppsScriptError && err.statusCode === 502) {
      return callAppsScript<T>(
        {
          action: "update",
          table,
          id,
          data,
        },
        true
      );
    }
    throw err;
  }
}

export async function deleteRecord(
  table: TableName,
  id: string
): Promise<{ deleted: boolean; id: string }> {
  return callAppsScript<{ deleted: boolean; id: string }>(
    {
      action: "delete",
      table,
      id,
    },
    true
  );
}

export async function uploadMediaToDrive(params: {
  fileName: string;
  mimeType: string;
  base64Data: string;
}): Promise<{ id: string; url: string; viewUrl?: string }> {
  return callAppsScript<{ id: string; url: string; viewUrl?: string }>(
    {
      action: "uploadMedia",
      fileName: params.fileName,
      mimeType: params.mimeType,
      base64Data: params.base64Data,
    },
    false,
    30000
  );
}

export async function deleteMediaFromDrive(fileId: string): Promise<void> {
  if (!fileId) return;
  await callAppsScript<{ deleted: boolean }>(
    {
      action: "deleteMedia",
      fileId,
    },
    true
  );
}
