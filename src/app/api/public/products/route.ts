import { NextResponse } from "next/server";
import { getPublicAvailableProducts } from "@/lib/public-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const products = await getPublicAvailableProducts();
  return NextResponse.json({ products });
}
