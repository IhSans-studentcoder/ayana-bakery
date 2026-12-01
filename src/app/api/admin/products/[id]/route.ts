import { NextResponse } from "next/server";
import {
  deleteRecord,
  getRecordById,
  updateRecord,
} from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import { requireAdminUser } from "@/lib/auth";
import { deleteFile } from "@/lib/storage";
import type { ProductRecord } from "@/lib/types";
import { toBoolean } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdminUser();
    const id = params.id;
    const body = await request.json().catch(() => null);

    const existing = await getRecordById<ProductRecord>("Products", id);
    if (!existing) {
      return NextResponse.json(
        { error: "Produk tidak ditemukan." },
        { status: 404 }
      );
    }

    const updates: Record<string, unknown> = {};

    if (body?.name !== undefined) {
      const name = String(body.name).trim();
      if (name.length < 2 || name.length > 100) {
        return NextResponse.json(
          { error: "Nama produk harus 2 sampai 100 karakter." },
          { status: 400 }
        );
      }
      updates.name = name;
    }

    if (body?.category !== undefined) {
      updates.category = String(body.category).trim() || "Roti Rumahan";
    }

    if (body?.price !== undefined) {
      const price = Number(body.price);
      if (!Number.isFinite(price) || price < 0) {
        return NextResponse.json(
          { error: "Harga produk tidak valid." },
          { status: 400 }
        );
      }
      updates.price = Math.round(price);
    }

    if (body?.description !== undefined) {
      updates.description = String(body.description).trim();
    }

    if (body?.is_available !== undefined) {
      updates.is_available = toBoolean(body.is_available);
    }

    const nextImage =
      body?.image_path !== undefined
        ? String(body.image_path).trim()
        : undefined;
    if (nextImage !== undefined) {
      updates.image_path = nextImage || "/images/hero-showcase.png";
    }

    const updated = await updateRecord<ProductRecord>("Products", id, updates);

    if (
      nextImage !== undefined &&
      existing.image_path &&
      existing.image_path !== nextImage
    ) {
      await deleteFile(existing.image_path);
    }

    return NextResponse.json({
      product: {
        ...updated,
        price: Number(updated.price) || 0,
        is_available: toBoolean(updated.is_available),
      },
    });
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

    const existing = await getRecordById<ProductRecord>("Products", id);
    if (!existing) {
      return NextResponse.json(
        { error: "Produk tidak ditemukan." },
        { status: 404 }
      );
    }

    await deleteRecord("Products", id);
    if (existing.image_path) {
      await deleteFile(existing.image_path);
    }

    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    return handleApiError(err);
  }
}
