// Server-only: reads word packs from disk. Import from API routes, never from client components.
import fs from "node:fs";
import path from "node:path";
import type { Pack } from "@/types/game";
import { toTitleCase } from "@/lib/text";

const PACKS_DIR = path.join(process.cwd(), "src", "data", "packs");

/** Packs listed here appear first, in this order. Any other pack follows alphabetically. */
const FEATURED_ORDER = ["animals", "movies-and-shows", "uc-davis-trivia", "sports"];

/** Pack ids are kebab-case file names. Anything else is ignored, which also blocks path tricks like `../`. */
const PACK_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function orderOf(id: string): number {
  const index = FEATURED_ORDER.indexOf(id);
  return index === -1 ? FEATURED_ORDER.length : index;
}

export function listPacks(): Pack[] {
  return fs
    .readdirSync(PACKS_DIR)
    .filter((fileName) => fileName.endsWith(".txt"))
    .map((fileName) => fileName.slice(0, -".txt".length))
    .filter((id) => PACK_ID_PATTERN.test(id))
    .sort((a, b) => orderOf(a) - orderOf(b) || a.localeCompare(b))
    .map((id) => ({ id, name: toTitleCase(id.replace(/-/g, " ")) }));
}

/** True only for ids of packs that actually exist on disk. */
export function isKnownPackId(value: unknown): value is string {
  return typeof value === "string" && listPacks().some((pack) => pack.id === value);
}

/** One prompt per non-empty line. Call `isKnownPackId` first. */
export function readPackItems(id: string): string[] {
  const content = fs.readFileSync(path.join(PACKS_DIR, `${id}.txt`), "utf8");
  return content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}
