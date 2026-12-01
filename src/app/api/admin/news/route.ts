import { NextResponse } from "next/server";
import { createRecord, listRecords } from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import { requireAdminUser } from "@/lib/auth";
import type { NewsRecord } from "@/lib/types";
import { slugify } from "@/lib/validation";

export async function GET() {
  try {
    await requireAdminUser();
    const news = await listRecords<NewsRecord>("News");
    const sorted = [...news].sort((a, b) =>
      String(b.created_at).localeCompare(String(a.created_at))
    );
    return NextResponse.json({ news: sorted });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  try {
    const admin = await requireAdminUser();
    const body = await request.json().catch(() => null);

    const title = String(body?.title || "").trim();
    const excerpt = String(body?.excerpt || "").trim();
    const content = String(body?.content || "").trim();
    const thumbnailPath = String(body?.thumbnail_path || "").trim();
    const status = body?.status === "published" ? "published" : "draft";

    if (title.length < 3 || title.length > 160) {
      return NextResponse.json(
        { error: "Judul berita harus 3 sampai 160 karakter." },
        { status: 400 }
      );
    }

    if (!content || content.length < 10) {
      return NextResponse.json(
        { error: "Isi berita minimal 10 karakter." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(String(body?.slug || title)) || `berita-${Date.now()}`;
    const existing = await listRecords<NewsRecord>("News");
    let finalSlug = baseSlug;
    let counter = 2;
    while (existing.some((item) => item.slug === finalSlug)) {
      finalSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const created = await createRecord<NewsRecord>("News", {
      title,
      slug: finalSlug,
      excerpt: excerpt || content.slice(0, 140),
      content,
      thumbnail_path: thumbnailPath || "/images/hero-showcase.png",
      status,
      author_id: admin.id,
    });

    return NextResponse.json({ news: created }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
