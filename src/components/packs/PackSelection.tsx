"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import SkyDecor from "@/components/brand/SkyDecor";
import Wordmark from "@/components/brand/Wordmark";
import CompactTopBar from "@/components/packs/CompactTopBar";
import CustomPackEditor from "@/components/packs/CustomPackEditor";
import ImportPackDialog from "@/components/packs/ImportPackDialog";
import InstallButton from "@/components/packs/InstallButton";
import PackActionsSheet from "@/components/packs/PackActionsSheet";
import { ArrowsHorizontal, ArrowsVertical, CheckBadge, More, Plus, Upload } from "@/components/ui/Icons";
import {
  newPackId,
  packFromLocationHash,
  readPackFile,
  uniqueName,
  type PackData,
  type ParseResult,
} from "@/lib/customPacks";
import type { Card, CustomPack, Pack, PackColor } from "@/types/game";

/** Picks and custom packs live in the parent so they survive between rounds. */
export interface PackSelectionState {
  selectedKeys: string[];
  customPacks: CustomPack[];
}

interface PackSelectionProps {
  value: PackSelectionState;
  onChange: (update: (prev: PackSelectionState) => PackSelectionState) => void;
  onStartGame: (cards: Card[]) => void;
}

/** Candy tile colors. Built-in packs pick one in `src/data/packs/packs.json`. */
const PACK_COLORS: Record<PackColor, { top: string; bottom: string; base: string }> = {
  gold: { top: "#FFDA6B", bottom: "#FFB300", base: "#B37A00" },
  cream: { top: "#FFFBEF", bottom: "#F3E4BC", base: "#B8A26C" },
  blue: { top: "#D7F3FB", bottom: "#93D9EE", base: "#3F8AA3" },
  slate: { top: "#E3EAF5", bottom: "#B5C4DC", base: "#5E7396" },
};
const COLOR_CYCLE: PackColor[] = ["gold", "cream", "blue", "slate"];

function tileStyle(color: PackColor | undefined, fallbackIndex: number): CSSProperties {
  const palette = PACK_COLORS[color ?? COLOR_CYCLE[fallbackIndex % COLOR_CYCLE.length]];
  return {
    "--tile-top": palette.top,
    "--tile-bottom": palette.bottom,
    "--tile-base": palette.base,
  } as CSSProperties;
}

// Selection keys are namespaced so built-in and custom ids can't collide.
const builtInKey = (id: string) => `builtin:${id}`;
const customKey = (id: string) => `custom:${id}`;

function idsWithPrefix(keys: string[], prefix: string): string[] {
  return keys.filter((key) => key.startsWith(prefix)).map((key) => key.slice(prefix.length));
}

/** Home screen: branding, pack picker, custom packs and the start button. */
export default function PackSelection({ value, onChange, onStartGame }: PackSelectionProps) {
  const { selectedKeys, customPacks } = value;
  const [packs, setPacks] = useState<Pack[]>([]);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  /** Custom pack whose options sheet is open. */
  const [actionsPackId, setActionsPackId] = useState<string | null>(null);
  /** Pack waiting for the player to confirm an import (from a link or a file). */
  const [pendingImport, setPendingImport] = useState<ParseResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  /** True once the big header has scrolled off screen. */
  const [heroHidden, setHeroHidden] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setHeroHidden(!entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Opened from a share link (…/#pack=…)? Offer to add it, then tidy the URL.
  useEffect(() => {
    const incoming = packFromLocationHash(window.location.hash);
    if (!incoming) return;
    setPendingImport(incoming);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, []);

  useEffect(() => {
    async function loadPacks() {
      try {
        const response = await fetch("/api/packs");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        setPacks(await response.json());
      } catch (error) {
        console.error("Failed to load packs:", error);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    }
    loadPacks();
  }, []);

  const toggleKey = (key: string) => {
    onChange((prev) => ({
      ...prev,
      selectedKeys: prev.selectedKeys.includes(key)
        ? prev.selectedKeys.filter((k) => k !== key)
        : [...prev.selectedKeys, key],
    }));
  };

  /** Saves a new custom pack (made here or imported) and picks it. */
  const addCustomPack = ({ name, items }: PackData) => {
    const id = newPackId();
    onChange((prev) => ({
      customPacks: [...prev.customPacks, { id, name: uniqueName(name, prev.customPacks), items }],
      selectedKeys: [...prev.selectedKeys, customKey(id)],
    }));
  };

  const handleSaveCustomPack = (name: string, items: string[]) => {
    addCustomPack({ name, items });
    setIsEditorOpen(false);
  };

  const handleDeleteCustomPack = (id: string) => {
    onChange((prev) => ({
      customPacks: prev.customPacks.filter((pack) => pack.id !== id),
      selectedKeys: prev.selectedKeys.filter((key) => key !== customKey(id)),
    }));
    setActionsPackId(null);
  };

  const handleFileChosen = async (file: File | undefined) => {
    if (!file) return;
    setPendingImport(await readPackFile(file));
    if (fileInputRef.current) fileInputRef.current.value = ""; // allow picking the same file again
  };

  const actionsPack = customPacks.find((pack) => pack.id === actionsPackId) ?? null;

  // Built-in packs grouped into home-screen sections, keeping the API's order.
  const packGroups: { name: string; packs: Pack[] }[] = [];
  for (const pack of packs) {
    const name = pack.group ?? "More packs";
    const group = packGroups.find((g) => g.name === name);
    if (group) group.packs.push(pack);
    else packGroups.push({ name, packs: [pack] });
  }

  const handleStartGame = async () => {
    if (selectedKeys.length === 0) return;

    try {
      const builtInIds = idsWithPrefix(selectedKeys, "builtin:");
      const customCards: Card[] = idsWithPrefix(selectedKeys, "custom:").flatMap((id) => {
        const pack = customPacks.find((p) => p.id === id);
        return pack ? pack.items.map((text) => ({ text, pack: pack.name })) : [];
      });

      let builtInCards: Card[] = [];
      if (builtInIds.length > 0) {
        const response = await fetch("/api/items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ packs: builtInIds }),
        });
        if (!response.ok) throw new Error("Failed to fetch built-in pack items");
        builtInCards = await response.json();
      }

      onStartGame([...builtInCards, ...customCards].filter((card) => card.text));
    } catch (error) {
      console.error("Failed to load game items:", error);
    }
  };

  const pickedCount = selectedKeys.length;

  return (
    <div className="screen">
      <SkyDecor />

      <CompactTopBar shown={heroHidden} pickedCount={pickedCount} />

      <header className="hero" ref={heroRef}>
        <div className="hero__chips">
          <span className="chip">A UC Davis party game</span>
          <InstallButton />
        </div>
        <Wordmark as="h1" />
        <p className="tagline">
          Hold it to your forehead.
          <br />
          Moo-ve fast, guess faster.
        </p>
      </header>

      <div className="hint-grid">
        <div className="hint glass">
          <span className="icon-tile icon-tile--gold"><ArrowsVertical size={18} strokeWidth={2.8} /></span>
          <div><b>Swipe up/down</b><br /><span>Got it</span></div>
        </div>
        <div className="hint glass">
          <span className="icon-tile icon-tile--blue"><ArrowsHorizontal size={18} strokeWidth={2.8} /></span>
          <div><b>Swipe sideways</b><br /><span>Skip it</span></div>
        </div>
      </div>

      <section className="stack" aria-labelledby="packs-heading">
        <div className="section-head">
          <h2 id="packs-heading" className="section-title">Pick your packs</h2>
          <span className="count-pill" aria-live="polite">{pickedCount} picked</span>
        </div>

        {loading && <p className="tagline">Loading packs…</p>}
        {loadError && <p className="tagline">Couldn&apos;t load the packs. Refresh to try again.</p>}

        {packGroups.map((group) => (
          <div key={group.name} className="pack-section">
            <h3 className="pack-section__title">{group.name}</h3>
            <div className="pack-grid">
              {group.packs.map((pack, index) => {
                const key = builtInKey(pack.id);
                return (
                  <button
                    type="button"
                    key={pack.id}
                    onClick={() => toggleKey(key)}
                    aria-pressed={selectedKeys.includes(key)}
                    className="pack-tile"
                    style={tileStyle(pack.color, index)}
                  >
                    <span className="pack-tile__top">
                      {pack.tag ? <span className="pack-tile__tag">{pack.tag}</span> : <span />}
                      <span className="pack-tile__check"><CheckBadge /></span>
                    </span>
                    <span className="pack-tile__name">{pack.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="pack-section">
          <h3 className="pack-section__title">Your packs</h3>
          {customPacks.length > 0 && (
            <div className="pack-grid">
              {customPacks.map((pack, index) => {
                const key = customKey(pack.id);
                return (
                  <div key={pack.id} className="custom-pack-row">
                    <button
                      type="button"
                      onClick={() => toggleKey(key)}
                      aria-pressed={selectedKeys.includes(key)}
                      className="pack-tile"
                      style={{ ...tileStyle(undefined, index), width: "100%" }}
                    >
                      <span className="pack-tile__top">
                        <span className="pack-tile__tag">Yours</span>
                        <span className="pack-tile__check"><CheckBadge /></span>
                      </span>
                      <span>
                        <span className="pack-tile__name">{pack.name}</span>
                        <br />
                        <span className="pack-tile__meta">{pack.items.length} cards</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActionsPackId(pack.id)}
                      className="custom-pack-row__options"
                      aria-label={`Options for ${pack.name}: send or delete`}
                      aria-haspopup="dialog"
                    >
                      <More size={16} strokeWidth={3} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsEditorOpen(true)}
            aria-haspopup="dialog"
            className="btn btn-dashed"
          >
            <Plus size={18} strokeWidth={3} />
            Make an inside-joke pack
          </button>

          <button type="button" onClick={() => fileInputRef.current?.click()} className="text-link">
            <Upload size={16} />
            Got a pack file from a friend? Upload it
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,.txt,application/json,text/plain"
            className="visually-hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => handleFileChosen(e.target.files?.[0])}
          />
        </div>
      </section>

      {isEditorOpen && (
        <CustomPackEditor onSave={handleSaveCustomPack} onClose={() => setIsEditorOpen(false)} />
      )}

      {actionsPack && (
        <PackActionsSheet pack={actionsPack} onDelete={handleDeleteCustomPack} onClose={() => setActionsPackId(null)} />
      )}

      {pendingImport && (
        <ImportPackDialog
          result={pendingImport}
          onAdd={() => {
            if (pendingImport.ok) addCustomPack(pendingImport.pack);
            setPendingImport(null);
          }}
          onClose={() => setPendingImport(null)}
        />
      )}

      <p className="footer-note">Made on the Quad, best played at the Silo</p>

      {/* Pinned to the bottom so it stays reachable while scrolling through packs. */}
      <div className="start-dock">
        <button type="button" onClick={handleStartGame} disabled={pickedCount === 0} className="btn btn-candy">
          {pickedCount === 0 ? "Pick a pack to start" : "Let\u2019s go, Ags!"}
        </button>
      </div>
    </div>
  );
}
