import { NextResponse } from "next/server";
import {
  deleteRecord,
  getRecordById,
  listRecords,
  updateRecord,
} from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import { requireAdminUser } from "@/lib/auth";
import { deleteFile } from "@/lib/storage";
import type { NewsRecord } from "@/lib/types";
import { slugify } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdminUser();
    const id = params.id;
    const body = await request.json().catch(() => null);

    const existing = await getRecordById<NewsRecord>("News", id);
    if (!existing) {
      return NextResponse.json(
        { error: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    const updates: Record<string, unknown> = {};

    if (body?.title !== undefined) {
      const title = String(body.title).trim();
      if (title.length < 3 || title.length > 160) {
        return NextResponse.json(
          { error: "Judul berita harus 3 sampai 160 karakter." },
          { status: 400 }
        );
      }
      updates.title = title;
    }

    if (body?.slug !== undefined) {
      const candidate = slugify(String(body.slug));
      if (!candidate) {
        return NextResponse.json(
          { error: "Slug tidak valid." },
          { status: 400 }
        );
      }
      const allNews = await listRecords<NewsRecord>("News");
      if (allNews.some((n) => n.id !== id && n.slug === candidate)) {
        return NextResponse.json(
          { error: "Slug sudah digunakan berita lain." },
          { status: 409 }
        );
      }
      updates.slug = candidate;
    }

    if (body?.excerpt !== undefined) {
      updates.excerpt = String(body.excerpt).trim();
    }

    if (body?.content !== undefined) {
      const content = String(body.content).trim();
      if (content.length < 10) {
        return NextResponse.json(
          { error: "Isi berita minimal 10 karakter." },
          { status: 400 }
        );
      }
      updates.content = content;
    }

    if (body?.status !== undefined) {
      updates.status = body.status === "published" ? "published" : "draft";
    }

    const nextThumb =
      body?.thumbnail_path !== undefined
        ? String(body.thumbnail_path).trim()
        : undefined;
    if (nextThumb !== undefined) {
      updates.thumbnail_path = nextThumb || "/images/hero-showcase.png";
    }

    const updated = await updateRecord<NewsRecord>("News", id, updates);

    if (
      nextThumb !== undefined &&
      existing.thumbnail_path &&
      existing.thumbnail_path !== nextThumb
    ) {
      await deleteFile(existing.thumbnail_path);
    }

    return NextResponse.json({ news: updated });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdminUser();
    const id = params.id;

    const existing = await getRecordById<NewsRecord>("News", id);
    if (!existing) {
      return NextResponse.json(
        { error: "Berita tidak ditemukan." },
        { status: 404 }
      );
    }

    await deleteRecord("News", id);
    if (existing.thumbnail_path) {
      await deleteFile(existing.thumbnail_path);
    }

    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    return handleApiError(err);
  }
}
