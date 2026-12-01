import { NextResponse } from "next/server";
import { createRecord, listRecords } from "@/lib/apps-script";
import { handleApiError } from "@/lib/api-response";
import { requireAdminUser } from "@/lib/auth";
import type { ProductRecord } from "@/lib/types";
import { slugify, toBoolean } from "@/lib/validation";

export async function GET() {
  try {
    await requireAdminUser();
    const products = await listRecords<ProductRecord>("Products");
    const normalized = products.map((p) => ({
      ...p,
      price: Number(p.price) || 0,
      is_available: toBoolean(p.is_available),
    }));
    return NextResponse.json({ products: normalized });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdminUser();
    const body = await request.json().catch(() => null);

    const name = String(body?.name || "").trim();
    const category = String(body?.category || "").trim() || "Roti Rumahan";
    const price = Number(body?.price ?? 0);
    const description = String(body?.description || "").trim();
    const imagePath = String(body?.image_path || "").trim();
    const isAvailable =
      body?.is_available !== undefined ? toBoolean(body.is_available) : true;

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Nama produk harus 2 sampai 100 karakter." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(price) || price < 0) {
      return NextResponse.json(
        { error: "Harga produk tidak valid." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(name) || `produk-${Date.now()}`;
    const existing = await listRecords<ProductRecord>("Products");
    let finalSlug = baseSlug;
    let counter = 2;
    while (existing.some((item) => item.slug === finalSlug)) {
      finalSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const created = await createRecord<ProductRecord>("Products", {
      name,
      slug: finalSlug,
      category,
      price: Math.round(price),
      description:
        description ||
        "Roti homemade dipanggang segar setiap hari tanpa pengawet.",
      image_path: imagePath || "/images/hero-showcase.png",
      is_available: isAvailable,
    });

    return NextResponse.json(
      {
        product: {
          ...created,
          price: Number(created.price) || 0,
          is_available: toBoolean(created.is_available),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return handleApiError(err);
  }
}
