import { NextResponse } from "next/server";
import { AppsScriptError } from "./apps-script";
import { AuthError } from "./auth";
import { StorageValidationError } from "./storage";

export function handleApiError(err: unknown) {
  if (
    typeof err === "object" &&
    err !== null &&
    "digest" in err &&
    (err as { digest?: string }).digest === "DYNAMIC_SERVER_USAGE"
  ) {
    throw err;
  }
  if (err instanceof AuthError) {
    return NextResponse.json({ error: err.message }, { status: err.statusCode });
  }
  if (err instanceof AppsScriptError) {
    return NextResponse.json({ error: err.message }, { status: err.statusCode });
  }
  if (err instanceof StorageValidationError) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
  console.error("Unexpected API error:", err);
  return NextResponse.json(
    { error: "Terjadi kesalahan pada server. Silakan coba lagi." },
    { status: 500 }
  );
}
