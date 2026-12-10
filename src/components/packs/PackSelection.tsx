"use client";

import { useEffect, useState } from "react";
import Wordmark from "@/components/brand/Wordmark";
import CustomPackEditor from "@/components/packs/CustomPackEditor";
import type { CustomPack, Pack } from "@/types/game";

interface PackSelectionProps {
  onStartGame: (items: string[]) => void;
}

// Selection keys are namespaced so built-in and custom ids can't collide.
const builtInKey = (id: string) => `builtin:${id}`;
const customKey = (id: string) => `custom:${id}`;

function idsWithPrefix(keys: string[], prefix: string): string[] {
  return keys.filter((key) => key.startsWith(prefix)).map((key) => key.slice(prefix.length));
}

/** Home screen: branding, pack picker, custom packs and the start button. */
export default function PackSelection({ onStartGame }: PackSelectionProps) {
  const [packs, setPacks] = useState<Pack[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [customPacks, setCustomPacks] = useState<CustomPack[]>([]);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPacks() {
      try {
        const response = await fetch("/api/packs");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        setPacks(await response.json());
      } catch (error) {
        console.error("Failed to load packs:", error);
      } finally {
        setLoading(false);
      }
    }
    loadPacks();
  }, []);

  const toggleKey = (key: string) => {
    setSelectedKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const handleSaveCustomPack = (name: string, items: string[]) => {
    const id = `custom-${Date.now()}`;
    setCustomPacks((prev) => [...prev, { id, name, items }]);
    setSelectedKeys((prev) => [...prev, customKey(id)]);
    setIsEditorOpen(false);
  };

  const handleRemoveCustomPack = (id: string) => {
    setCustomPacks((prev) => prev.filter((pack) => pack.id !== id));
    setSelectedKeys((prev) => prev.filter((key) => key !== customKey(id)));
  };

  const handleStartGame = async () => {
    if (selectedKeys.length === 0) return;

    try {
      const builtInIds = idsWithPrefix(selectedKeys, "builtin:");
      const customItems = idsWithPrefix(selectedKeys, "custom:").flatMap(
        (id) => customPacks.find((pack) => pack.id === id)?.items ?? []
      );

      let builtInItems: string[] = [];
      if (builtInIds.length > 0) {
        const response = await fetch("/api/items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ packs: builtInIds }),
        });
        if (!response.ok) throw new Error("Failed to fetch built-in pack items");
        builtInItems = await response.json();
      }

      onStartGame([...builtInItems, ...customItems].filter(Boolean));
    } catch (error) {
      console.error("Failed to load game items:", error);
    }
  };

  if (loading) {
    return (
      <div className="container flex items-center justify-center min-h-[300px]">
        <div className="text-center opacity-60">
          <p className="text-lg">Loading packs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container home-screen">
      <div className="start-poster card home-screen-poster my-6">
        <div className="start-poster-pin start-poster-pin-left" aria-hidden="true" />
        <div className="start-poster-pin start-poster-pin-right" aria-hidden="true" />

        <div className="text-center">
          <div className="start-poster-kicker">The Great Aggie Card-off</div>
          <Wordmark as="h1" className="start-poster-title" />
          <p className="start-poster-subtitle">
            your phone, one word, and a herd of terrible guesses.
          </p>
          <div className="start-poster-ribbon">Tap Start to enter fullscreen</div>
        </div>

        <div className="start-poster-cards">
          <div className="start-poster-card start-poster-card--left">
            <div className="start-poster-card-icon">↕</div>
            <div className="start-poster-card-label">Up / Down = Correct</div>
          </div>
          <div className="start-poster-card start-poster-card--right">
            <div className="start-poster-card-icon">↔</div>
            <div className="start-poster-card-label">Left / Right = Skip</div>
          </div>
        </div>

        <div className="start-poster-pack-section">
          <h2 className="start-poster-section-title">Choose Packs</h2>

          <div className="space-y-2 mb-6">
            {packs.map((pack) => {
              const key = builtInKey(pack.id);
              const selected = selectedKeys.includes(key);
              return (
                <button
                  type="button"
                  key={pack.id}
                  onClick={() => toggleKey(key)}
                  aria-pressed={selected}
                  className={`pack-tile${selected ? " selected" : ""}`}
                >
                  <span className="font-medium">{pack.name}</span>
                  {selected && <span className="float-right text-xs opacity-70 mt-0.5">✓ selected</span>}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsEditorOpen((prev) => !prev)}
            aria-expanded={isEditorOpen}
            className={`pack-tile w-full text-left mb-4 ${isEditorOpen ? "selected" : ""}`}
          >
            <span className="font-medium">Create Custom Pack</span>
            <span className="float-right text-xs opacity-70 mt-0.5">
              {isEditorOpen ? "▴ open" : "▾ add your own"}
            </span>
          </button>

          {isEditorOpen && <CustomPackEditor onSave={handleSaveCustomPack} />}

          {customPacks.length > 0 && (
            <div className="space-y-2 mb-6">
              {customPacks.map((pack) => {
                const key = customKey(pack.id);
                const selected = selectedKeys.includes(key);
                return (
                  <div key={pack.id} className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggleKey(key)}
                      aria-pressed={selected}
                      className={`pack-tile flex-1${selected ? " selected" : ""}`}
                    >
                      <span className="font-medium">{pack.name}</span>
                      <span className="float-right text-xs opacity-70 mt-0.5">{pack.items.length} items</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveCustomPack(pack.id)}
                      className="button px-3"
                      aria-label={`Remove ${pack.name}`}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={handleStartGame}
            disabled={selectedKeys.length === 0}
            className={`button button-primary w-full py-3 text-base font-semibold ${
              selectedKeys.length === 0 ? "opacity-40 cursor-not-allowed" : ""
            }`}
          >
            {selectedKeys.length === 0 ? "Select a pack to start" : "Start Game →"}
          </button>
        </div>
      </div>
    </div>
  );
}
