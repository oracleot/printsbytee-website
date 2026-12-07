import { NextResponse } from "next/server";
import { legacyProducts } from "@/lib/product-catalog";

export async function GET() {
  try {
    return NextResponse.json({ products: legacyProducts }, { status: 200 });
  } catch (error) {
    console.error("Failed to load products:", error);
    return NextResponse.json(
      { error: "Failed to load products" },
      { status: 500 }
    );
  }
}
