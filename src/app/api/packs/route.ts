import { NextResponse } from "next/server";
import { listPacks } from "@/lib/packs";

/** GET /api/packs → `Pack[]` */
export async function GET() {
  try {
    return NextResponse.json(listPacks());
  } catch (error) {
    console.error("Error listing packs:", error);
    return NextResponse.json({ error: "Failed to fetch packs" }, { status: 500 });
  }
}
