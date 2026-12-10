import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { LIMITS, sanitizePack, uniqueName } from "@/lib/customPacks";
import { isKnownPackId, listPacks, readPackCards } from "@/lib/packs";
import { RANKS, rankFor } from "@/lib/ranks";
import { shuffle } from "@/lib/shuffle";
import { toTitleCase } from "@/lib/text";

test("built-in word packs load cleanly and each has at least 3 cards", () => {
  const packs = listPacks();
  assert.ok(packs.length > 0, "expected at least one built-in pack");

  for (const pack of packs) {
    assert.match(pack.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(pack.name.length > 0);
    assert.equal(isKnownPackId(pack.id), true);

    const cards = readPackCards(pack.id);
    assert.ok(cards.length >= 3, `pack "${pack.id}" should have at least 3 cards`);
    assert.ok(cards.every((c) => c.text.length > 0 && c.pack === pack.name));
  }
});

test("isKnownPackId rejects invalid and path-traversal inputs", () => {
  assert.equal(isKnownPackId("../package.json"), false);
  assert.equal(isKnownPackId("packs.json"), false);
  assert.equal(isKnownPackId(""), false);
  assert.equal(isKnownPackId("does-not-exist"), false);
  assert.equal(isKnownPackId(null), false);
});

test("rank ladder is sorted ascending and rankFor maps boundaries accurately", () => {
  assert.equal(RANKS[0].min, 0);
  for (let i = 1; i < RANKS.length; i++) {
    assert.ok(RANKS[i].min > RANKS[i - 1].min, "RANKS must be strictly ascending");
  }

  assert.equal(rankFor(0).rank.name, "Lost on the Quad");
  assert.equal(rankFor(0).level, 1);
  assert.equal(rankFor(3).rank.name, "Bike Circle Survivor");
  assert.equal(rankFor(5).rank.name, "Unitrans Regular");
  assert.equal(rankFor(7).rank.name, "Egghead");

  const top = rankFor(10);
  assert.equal(top.rank.name, "Gunrock");
  assert.equal(top.level, 5);
  assert.equal(top.next, null);
  assert.equal(rankFor(99).rank.name, "Gunrock");
});

test("sanitizePack trims, deduplicates, caps, and rejects invalid packs", () => {
  assert.equal(sanitizePack("", ["a", "b", "c"]).ok, false);
  assert.equal(sanitizePack("Too Few", ["one", "two"]).ok, false);

  const valid = sanitizePack("  Dorm Lore  ", [" CoHo ", "coho", "Silo", "", "Quad", "MU"]);
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.pack.name, "Dorm Lore");
    assert.deepEqual(valid.pack.items, ["CoHo", "Silo", "Quad", "MU"]);
  }

  const longName = "x".repeat(LIMITS.nameLength + 10);
  const capped = sanitizePack(longName, ["one", "two", "three"]);
  assert.equal(capped.ok, true);
  if (capped.ok) {
    assert.equal(capped.pack.name.length, LIMITS.nameLength);
  }
});

test("uniqueName avoids case-insensitive collisions", () => {
  const existing = [
    { id: "1", name: "Dorm Lore", items: ["a", "b", "c"] },
    { id: "2", name: "Dorm Lore (2)", items: ["a", "b", "c"] },
  ];
  assert.equal(uniqueName("Fresh Pack", existing), "Fresh Pack");
  assert.equal(uniqueName("dorm lore", existing), "dorm lore (3)");
});

test("toTitleCase preserves UC acronym and minor words", () => {
  assert.equal(toTitleCase("uc davis trivia"), "UC Davis Trivia");
  assert.equal(toTitleCase("only in davis"), "Only in Davis");
  assert.equal(toTitleCase("the quad"), "The Quad");
});

test("shuffle preserves all elements without mutating the input", () => {
  const input = [1, 2, 3, 4, 5, 6, 7, 8];
  const copy = [...input];
  const out = shuffle(input);

  assert.deepEqual(input, copy);
  assert.notEqual(out, input);
  assert.deepEqual([...out].sort((a, b) => a - b), input);
});

test("PWA and Android TWA static assets are present and valid", () => {
  const root = process.cwd();
  for (const rel of [
    "public/sw.js",
    "public/offline.html",
    "public/icons/icon-192.png",
    "public/icons/icon-512.png",
    "public/icons/icon-maskable-512.png",
    "public/icons/apple-touch-icon.png",
    "public/.well-known/assetlinks.json",
  ]) {
    assert.equal(fs.existsSync(path.join(root, rel)), true, `missing required asset: ${rel}`);
  }

  const assetLinks = JSON.parse(
    fs.readFileSync(path.join(root, "public/.well-known/assetlinks.json"), "utf8")
  ) as Array<{ target?: { package_name?: string; sha256_cert_fingerprints?: string[] } }>;

  assert.ok(Array.isArray(assetLinks) && assetLinks.length > 0);
  assert.ok(assetLinks[0].target?.package_name);
  assert.ok((assetLinks[0].target?.sha256_cert_fingerprints?.length ?? 0) > 0);
});
