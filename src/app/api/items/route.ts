import { NextRequest, NextResponse } from "next/server";
import { isKnownPackId, readPackItems } from "@/lib/packs";

/** POST /api/items  body: `{ packs: string[] }` (pack ids) → `string[]` of prompts */
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const packs = (body as { packs?: unknown } | null)?.packs;
  if (!Array.isArray(packs) || packs.length === 0 || !packs.every(isKnownPackId)) {
    return NextResponse.json(
      { error: "Provide `packs` as a non-empty array of known pack ids." },
      { status: 400 }
    );
  }

  try {
    return NextResponse.json(packs.flatMap(readPackItems));
  } catch (error) {
    console.error("Error reading pack items:", error);
    return NextResponse.json({ error: "Failed to fetch items" }, { status: 500 });
  }
}
