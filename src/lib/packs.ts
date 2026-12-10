// Server-only: reads word packs from disk. Import from API routes, never from client components.
import fs from "node:fs";
import path from "node:path";
import type { Card, Pack, PackColor } from "@/types/game";
import { toTitleCase } from "@/lib/text";

const PACKS_DIR = path.join(process.cwd(), "src", "data", "packs");

/**
 * Optional per-pack settings: tile tag, color and home-screen section. Packs listed here also appear
 * first, in this file's order; any other pack follows alphabetically.
 */
const SETTINGS_FILE = path.join(PACKS_DIR, "packs.json");

/** Pack ids are kebab-case file names. Anything else is ignored, which also blocks path tricks like `../`. */
const PACK_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const PACK_COLORS: readonly PackColor[] = ["gold", "cream", "blue", "slate"];

interface PackSettings {
  tag?: string;
  color?: PackColor;
  group?: string;
}

function readSettings(): Record<string, PackSettings> {
  try {
    const raw: unknown = JSON.parse(fs.readFileSync(SETTINGS_FILE, "utf8"));
    if (!raw || typeof raw !== "object") return {};
    const settings: Record<string, PackSettings> = {};
    for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
      const entry = (value ?? {}) as { tag?: unknown; color?: unknown; group?: unknown };
      settings[id] = {
        tag: typeof entry.tag === "string" ? entry.tag : undefined,
        group: typeof entry.group === "string" ? entry.group : undefined,
        color: PACK_COLORS.includes(entry.color as PackColor) ? (entry.color as PackColor) : undefined,
      };
    }
    return settings;
  } catch {
    return {}; // Missing or malformed settings just means plain tiles.
  }
}

export function listPacks(): Pack[] {
  const settings = readSettings();
  const featured = Object.keys(settings);
  const orderOf = (id: string) => {
    const index = featured.indexOf(id);
    return index === -1 ? featured.length : index;
  };

  return fs
    .readdirSync(PACKS_DIR)
    .filter((fileName) => fileName.endsWith(".txt"))
    .map((fileName) => fileName.slice(0, -".txt".length))
    .filter((id) => PACK_ID_PATTERN.test(id))
    .sort((a, b) => orderOf(a) - orderOf(b) || a.localeCompare(b))
    .map((id) => ({
      id,
      name: toTitleCase(id.replace(/-/g, " ")),
      ...settings[id],
    }));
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

/** The pack's prompts as cards labelled with its display name. */
export function readPackCards(id: string): Card[] {
  const name = toTitleCase(id.replace(/-/g, " "));
  return readPackItems(id).map((text) => ({ text, pack: name }));
}
