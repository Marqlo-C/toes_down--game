"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Close } from "@/components/ui/Icons";
import { LIMITS, sanitizePack } from "@/lib/customPacks";

interface CustomPackEditorProps {
  onSave: (name: string, items: string[]) => void;
  onClose: () => void;
}

function parseItems(text: string): string[] {
  return text
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

/** Bottom sheet for building a pack on the spot: a name plus one prompt per line. */
export default function CustomPackEditor({ onSave, onClose }: CustomPackEditorProps) {
  const [name, setName] = useState("");
  const [itemsText, setItemsText] = useState("");
  const [error, setError] = useState("");
  const [viewportStyle, setViewportStyle] = useState<CSSProperties | undefined>(undefined);
  const cardCount = parseItems(itemsText).length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    // Lock background page scroll while the sheet is open.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Keep the sheet sized to the visible area above the mobile keyboard (iOS + Android).
    const vv = window.visualViewport;
    const syncViewport = () => {
      if (!vv) return;
      setViewportStyle({
        top: vv.offsetTop,
        height: vv.height,
        bottom: "auto",
      });
    };
    syncViewport();
    vv?.addEventListener("resize", syncViewport);
    vv?.addEventListener("scroll", syncViewport);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      vv?.removeEventListener("resize", syncViewport);
      vv?.removeEventListener("scroll", syncViewport);
    };
  }, [onClose]);

  const handleSave = () => {
    if (!name.trim()) {
      setError("Give your pack a name.");
      return;
    }
    // Same rules as imported packs: trims, drops duplicates, caps length.
    const result = sanitizePack(name, parseItems(itemsText));
    if (!result.ok) {
      setError(`Add at least ${LIMITS.minCards} different cards, one per line.`);
      return;
    }
    onSave(result.pack.name, result.pack.items);
  };

  return (
    <div
      className="overlay overlay--bottom"
      style={viewportStyle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // tap outside the sheet
      }}
    >
      <div className="sheet sheet-surface" role="dialog" aria-modal="true" aria-labelledby="pack-editor-title">
        <div className="sheet__grabber" aria-hidden="true" />

        <div className="sheet__head">
          <h2 id="pack-editor-title" className="sheet__title">Make an inside-joke pack</h2>
          <button type="button" onClick={onClose} className="icon-button glass" aria-label="Close" style={{ width: 40, height: 40 }}>
            <Close size={16} strokeWidth={3} />
          </button>
        </div>

        <label className="field">
          <span className="field__label">Pack name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Dorm floor lore"
            className="input"
            maxLength={LIMITS.nameLength}
          />
        </label>

        <label className="field">
          <span className="field__label-row">
            <span className="field__label">Cards, one per line</span>
            <span className="count-pill">
              {cardCount} {cardCount === 1 ? "card" : "cards"}
            </span>
          </span>
          <textarea
            value={itemsText}
            onChange={(e) => setItemsText(e.target.value)}
            placeholder={"Tercero fire alarm\nThe CoHo line\nPicnic Day"}
            rows={5}
            className="input"
          />
          <span className="field__help">At least {LIMITS.minCards} cards. Saved on this device until you delete it.</span>
        </label>

        {error && <p className="field__error" role="alert">{error}</p>}

        <div className="stack stack--tight">
          <button type="button" onClick={handleSave} className="btn btn-candy" style={{ height: 58, fontSize: "1.3rem" }}>
            Save pack
          </button>
          <button type="button" onClick={onClose} className="btn btn-text">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
