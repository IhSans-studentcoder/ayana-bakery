import { NextResponse } from "next/server";
import { handleApiError } from "@/lib/api-response";
import { requireAdminUser } from "@/lib/auth";
import { saveFile } from "@/lib/storage";

export async function POST(request: Request) {
  try {
    await requireAdminUser();

    const formData = await request.formData();
    const file = formData.get("file");
    const prefix = String(formData.get("prefix") || "media");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File gambar tidak ditemukan." },
        { status: 400 }
      );
    }

    const savedPath = await saveFile(file, prefix);
    return NextResponse.json({ path: savedPath }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
