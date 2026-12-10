// Client-side helpers for custom packs: saving to this browser, pack files, and share links.
// Anything imported (file or link) comes from someone else, so it is validated and capped here.
import type { CustomPack } from "@/types/game";

const STORAGE_KEY = "toes-down:custom-packs:v1";
const FILE_FORMAT = "toes-down-pack";

export const LIMITS = {
  nameLength: 40,
  cardLength: 80,
  cards: 300,
  minCards: 3,
  fileBytes: 256 * 1024,
  /** Longer links get cut off by some messaging apps; send a file instead. */
  linkChars: 6000,
} as const;

/** What a shared pack contains: just the name and the cards. */
export interface PackData {
  name: string;
  items: string[];
}

export type ParseResult = { ok: true; pack: PackData } | { ok: false; error: string };

// ── Validation ────────────────────────────────────────────────────────────

/** Trims, de-duplicates and caps a pack. Rejects anything that isn't a usable pack. */
export function sanitizePack(name: unknown, items: unknown): ParseResult {
  if (typeof name !== "string" || !name.trim()) return { ok: false, error: "This pack has no name." };
  if (!Array.isArray(items)) return { ok: false, error: "This pack has no cards." };

  const seen = new Set<string>();
  const cleanItems: string[] = [];
  for (const item of items) {
    if (typeof item !== "string") continue;
    const text = item.trim().slice(0, LIMITS.cardLength);
    const key = text.toLowerCase();
    if (!text || seen.has(key)) continue;
    seen.add(key);
    cleanItems.push(text);
    if (cleanItems.length === LIMITS.cards) break;
  }

  if (cleanItems.length < LIMITS.minCards) {
    return { ok: false, error: `A pack needs at least ${LIMITS.minCards} cards.` };
  }
  return { ok: true, pack: { name: name.trim().slice(0, LIMITS.nameLength), items: cleanItems } };
}

// ── Saving to this browser ────────────────────────────────────────────────

export function loadSavedPacks(): CustomPack[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((entry: { id?: unknown; name?: unknown; items?: unknown }) => {
      const result = sanitizePack(entry?.name, entry?.items);
      if (!result.ok || typeof entry.id !== "string") return [];
      return [{ id: entry.id, ...result.pack }];
    });
  } catch {
    return []; // Storage blocked (private mode) or corrupted: start empty.
  }
}

export function savePacks(packs: CustomPack[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(packs));
  } catch {
    // Storage full or blocked: packs still work for this visit.
  }
}

export function newPackId(): string {
  return `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/** "Dorm Lore" → "Dorm Lore (2)" if that name is already taken. */
export function uniqueName(name: string, existing: CustomPack[]): string {
  const taken = new Set(existing.map((pack) => pack.name.toLowerCase()));
  if (!taken.has(name.toLowerCase())) return name;
  let n = 2;
  while (taken.has(`${name} (${n})`.toLowerCase())) n++;
  return `${name} (${n})`;
}

// ── Pack files (download / upload) ────────────────────────────────────────

function fileSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "pack";
}

/** First line of a pack file: `Toes Down pack: <name>`. */
const FILE_HEADER = /^\s*Toes Down pack:\s*(.+?)\s*$/i;

/**
 * A plain-text pack file: a header line with the name, then one card per line.
 * Plain text (not JSON) because Android's share sheet only accepts certain file
 * types, and text/plain is one of them.
 */
export function packToFile(pack: PackData): File {
  const body = [`Toes Down pack: ${pack.name}`, ...pack.items].join("\n") + "\n";
  return new File([body], `${fileSlug(pack.name)}.toes-down.txt`, { type: "text/plain" });
}

/**
 * Accepts a Toes Down pack file (.txt with a header line, or the older .json
 * format), or any plain list with one card per line, named after the file.
 */
export async function readPackFile(file: File): Promise<ParseResult> {
  if (file.size > LIMITS.fileBytes) return { ok: false, error: "That file is too big to be a pack." };
  const text = await file.text();

  if (text.trimStart().startsWith("{")) {
    try {
      const data = JSON.parse(text) as { format?: unknown; name?: unknown; cards?: unknown };
      if (data && data.format === FILE_FORMAT) return sanitizePack(data.name, data.cards);
    } catch {
      // fall through
    }
    return { ok: false, error: "That file isn't a Toes Down pack." };
  }

  const lines = text.split(/\r?\n/);
  const header = FILE_HEADER.exec(lines[0] ?? "");
  if (header) return sanitizePack(header[1], lines.slice(1));

  const name = file.name.replace(/\.(toes-down\.)?(json|txt)$/i, "").replace(/[-_]+/g, " ");
  return sanitizePack(name, lines);
}

// ── Share links (#pack=…) ─────────────────────────────────────────────────

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(code: string): string {
  const base64 = code.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
}

/** Link that opens the game with this pack ready to add. Lives in the #hash, so it never reaches the server. */
export function shareLinkFor(pack: PackData): string | null {
  const code = toBase64Url(JSON.stringify({ n: pack.name, c: pack.items }));
  const url = `${window.location.origin}${window.location.pathname}#pack=${code}`;
  return url.length <= LIMITS.linkChars ? url : null;
}

/** Reads a pack from the current URL's #pack=… hash, if there is one. */
export function packFromLocationHash(hash: string): ParseResult | null {
  const match = /^#pack=([A-Za-z0-9_-]+)$/.exec(hash);
  if (!match) return null;
  try {
    const data = JSON.parse(fromBase64Url(match[1])) as { n?: unknown; c?: unknown };
    return sanitizePack(data?.n, data?.c);
  } catch {
    return { ok: false, error: "That pack link is broken or incomplete." };
  }
}

// ── Sending ───────────────────────────────────────────────────────────────

export type SendResult = "shared" | "copied" | "downloaded" | "cancelled" | "failed";

/** True where the phone's share sheet can send files (most phones); false means we can only save. */
export function canSendFiles(): boolean {
  try {
    const probe = new File(["x"], "probe.txt", { type: "text/plain" });
    return Boolean(navigator.canShare?.({ files: [probe] }));
  } catch {
    return false;
  }
}

/** Opens the phone's share sheet with the link; falls back to copying it. */
export async function sendPackLink(pack: PackData, url: string): Promise<SendResult> {
  const text = `Play my "${pack.name}" pack in Toes Down 🐄`;
  if (navigator.share) {
    try {
      await navigator.share({ title: `Toes Down: ${pack.name}`, text, url });
      return "shared";
    } catch (error) {
      if ((error as DOMException)?.name === "AbortError") return "cancelled";
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}

/** Shares the pack file where the phone supports it (AirDrop, Messages…); otherwise downloads it. */
export async function sendPackFile(pack: PackData): Promise<SendResult> {
  const file = packToFile(pack);
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: `Toes Down: ${pack.name}` });
      return "shared";
    } catch (error) {
      if ((error as DOMException)?.name === "AbortError") return "cancelled";
    }
  }
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return "downloaded";
}
