"use client";

import { useEffect, useState } from "react";
import { Close, Download, LinkIcon, Trash } from "@/components/ui/Icons";
import { canSendFiles, sendPackFile, sendPackLink, shareLinkFor, type SendResult } from "@/lib/customPacks";
import type { CustomPack } from "@/types/game";

interface PackActionsSheetProps {
  pack: CustomPack;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const STATUS: Record<SendResult, string> = {
  shared: "Sent!",
  copied: "Link copied. Paste it anywhere.",
  downloaded: "Pack file saved to your Downloads. Send it from there.",
  cancelled: "",
  failed: "Couldn't share from this browser. Try Send file.",
};

/** Options for one custom pack: send it as a link or file, or delete it. */
export default function PackActionsSheet({ pack, onDelete, onClose }: PackActionsSheetProps) {
  const [status, setStatus] = useState("");
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const link = shareLinkFor(pack);
  // Phones that can share files get "Send file"; elsewhere it can only be saved.
  const [fileVerb, setFileVerb] = useState<"Send" | "Save">("Save");
  useEffect(() => setFileVerb(canSendFiles() ? "Send" : "Save"), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="overlay overlay--bottom"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet sheet-surface" role="dialog" aria-modal="true" aria-labelledby="pack-actions-title">
        <div className="sheet__grabber" aria-hidden="true" />
        <div className="sheet__head">
          <h2 id="pack-actions-title" className="sheet__title">{pack.name}</h2>
          <button type="button" onClick={onClose} className="icon-button glass" aria-label="Close" style={{ width: 40, height: 40 }}>
            <Close size={16} strokeWidth={3} />
          </button>
        </div>
        <p className="sheet__subtitle">
          {pack.items.length} cards · saved on this device
        </p>

        {confirmingDelete ? (
          <div className="stack stack--tight">
            <p className="tagline" style={{ textAlign: "center" }}>
              Delete this pack for good? Send it to yourself first if you might want it back.
            </p>
            <button type="button" onClick={() => onDelete(pack.id)} className="btn btn-danger--solid">
              <Trash size={18} />
              Delete pack
            </button>
            <button type="button" onClick={() => setConfirmingDelete(false)} className="btn btn-text" autoFocus>
              Keep it
            </button>
          </div>
        ) : (
          <div className="stack stack--tight">
            <button
              type="button"
              onClick={async () => link && setStatus(STATUS[await sendPackLink(pack, link)])}
              disabled={!link}
              className="btn btn-candy"
              style={{ height: 58, fontSize: "1.3rem" }}
            >
              <LinkIcon size={20} />
              Send a link
            </button>
            {!link && <p className="field__help" style={{ textAlign: "center" }}>Too many cards for a link. Send the file instead.</p>}
            <button
              type="button"
              onClick={async () => setStatus(STATUS[await sendPackFile(pack)])}
              className="btn btn-glass"
              style={{ height: 52 }}
            >
              <Download size={18} />
              {fileVerb} file
            </button>
            <p className="status-note" role="status">{status}</p>
            <button type="button" onClick={() => setConfirmingDelete(true)} className="btn btn-danger">
              <Trash size={16} />
              Delete pack
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
