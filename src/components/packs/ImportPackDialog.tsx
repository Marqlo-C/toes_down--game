"use client";

import { useEffect } from "react";
import type { ParseResult } from "@/lib/customPacks";

/** How many cards to preview before "+N more". */
const PREVIEW_COUNT = 6;

interface ImportPackDialogProps {
  /** A pack read from a shared link or an uploaded file, or why it couldn't be read. */
  result: ParseResult;
  onAdd: () => void;
  onClose: () => void;
}

/** Preview of an incoming pack, so nothing gets added without the player saying so. */
export default function ImportPackDialog({ result, onAdd, onClose }: ImportPackDialogProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="overlay overlay--center">
      <div className="dialog sheet-surface" role="dialog" aria-modal="true" aria-labelledby="import-title">
        {result.ok ? (
          <>
            <span className="chip">Pack incoming</span>
            <h2 id="import-title" className="headline-3d" style={{ fontSize: "2rem" }}>{result.pack.name}</h2>
            <p className="sheet__subtitle" style={{ margin: 0 }}>{result.pack.items.length} cards</p>
            <ul className="card-preview" aria-label="Some of the cards">
              {result.pack.items.slice(0, PREVIEW_COUNT).map((item) => (
                <li key={item}>{item}</li>
              ))}
              {result.pack.items.length > PREVIEW_COUNT && (
                <li className="card-preview__more">+{result.pack.items.length - PREVIEW_COUNT} more</li>
              )}
            </ul>
            <div className="dialog__actions">
              <button type="button" onClick={onClose} className="btn btn-glass">Not now</button>
              <button type="button" onClick={onAdd} className="btn btn-candy" style={{ fontSize: "1.3rem" }} autoFocus>
                Add pack
              </button>
            </div>
            <p className="dialog__note">It&apos;ll be saved on this device.</p>
          </>
        ) : (
          <>
            <h2 id="import-title" className="headline-3d" style={{ fontSize: "2rem" }}>Hmm, no pack.</h2>
            <p className="tagline">{result.error}</p>
            <button type="button" onClick={onClose} className="btn btn-candy" style={{ height: 56, fontSize: "1.3rem" }} autoFocus>
              OK
            </button>
          </>
        )}
      </div>
    </div>
  );
}
