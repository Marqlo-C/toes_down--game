"use client";

import { useState } from "react";

/** A custom pack needs at least this many prompts to be worth a round. */
const MIN_CUSTOM_ITEMS = 3;

interface CustomPackEditorProps {
  onSave: (name: string, items: string[]) => void;
}

/** Name + one-prompt-per-line form for building a pack on the spot. */
export default function CustomPackEditor({ onSave }: CustomPackEditorProps) {
  const [name, setName] = useState("");
  const [itemsText, setItemsText] = useState("");
  const [error, setError] = useState("");

  const handleSave = () => {
    const trimmedName = name.trim();
    const items = itemsText
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    if (!trimmedName) {
      setError("Give your custom pack a name.");
      return;
    }
    if (items.length < MIN_CUSTOM_ITEMS) {
      setError(`Add at least ${MIN_CUSTOM_ITEMS} lines for a custom pack.`);
      return;
    }

    onSave(trimmedName, items);
    setName("");
    setItemsText("");
    setError("");
  };

  return (
    <div className="mb-4">
      <h3 className="start-poster-section-title mt-2">Custom Pack Editor</h3>
      <div className="mb-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Pack name (e.g. Inside Jokes)"
          aria-label="Pack name"
          className="w-full rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm md:text-base text-white placeholder-white/45 outline-none focus:border-cyan-300"
        />
      </div>
      <div className="mb-3">
        <textarea
          value={itemsText}
          onChange={(e) => setItemsText(e.target.value)}
          placeholder={"One word or phrase per line\nLike this\nAnd this"}
          aria-label="Pack prompts, one per line"
          rows={4}
          className="w-full rounded-lg border border-white/20 bg-black/20 px-3 py-2 text-sm md:text-base text-white placeholder-white/45 outline-none focus:border-cyan-300"
        />
      </div>
      {error && <p className="text-xs text-rose-300 mb-3">{error}</p>}
      <button type="button" onClick={handleSave} className="button w-full">
        Save Custom Pack
      </button>
    </div>
  );
}
