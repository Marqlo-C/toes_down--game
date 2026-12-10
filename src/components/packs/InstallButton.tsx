"use client";

import { useEffect, useState } from "react";
import { Plus, Share } from "@/components/ui/Icons";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function isStandalone(): boolean {
  if (typeof window === "undefined") return true;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    nav.standalone === true ||
    document.referrer.startsWith("android-app://")
  );
}

function isIosBrowser(): boolean {
  if (typeof window === "undefined") return false;
  const ua = window.navigator.userAgent;
  const isTouchMac = window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1;
  return /iPhone|iPad|iPod/i.test(ua) || isTouchMac;
}

/**
 * Quiet "+ Install" pill shown next to the top chip when running in a mobile browser
 * (never shown once installed as a Home Screen PWA or Android TWA).
 * - Android Chrome: triggers the native 1-tap install prompt.
 * - iOS browsers: opens a 2-step "Add to Home Screen" bottom sheet.
 */
export default function InstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [iosAvailable, setIosAvailable] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    if (isStandalone()) return;

    if (isIosBrowser()) {
      setIosAvailable(true);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setDeferredPrompt(null);
      setIosAvailable(false);
      setSheetOpen(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  if (!deferredPrompt && !iosAvailable) return null;

  const handleClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
      }
      return;
    }
    setSheetOpen(true);
  };

  return (
    <>
      <button type="button" onClick={handleClick} className="chip chip--install">
        <Plus size={14} strokeWidth={3} />
        Install
      </button>

      {sheetOpen && (
        <div
          className="overlay overlay--bottom"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-sheet-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSheetOpen(false);
          }}
        >
          <div className="sheet sheet-surface">
            <div className="sheet__grabber" aria-hidden="true" />
            <div className="sheet__head">
              <h2 id="install-sheet-title" className="sheet__title">
                Install Toes Down
              </h2>
            </div>
            <p className="sheet__subtitle">Play fullscreen right from your Home Screen.</p>

            <ol className="steps">
              <li className="step glass">
                <span className="step__number">1</span>
                <div>
                  <b>Tap the Share icon</b>{" "}
                  <Share size={15} strokeWidth={2.6} className="inline align-[-2px]" />
                  <br />
                  <span>In your Safari or Chrome toolbar</span>
                </div>
              </li>
              <li className="step glass">
                <span className="step__number">2</span>
                <div>
                  <b>Tap &ldquo;Add to Home Screen&rdquo;</b>
                  <br />
                  <span>Then tap Add in the top right</span>
                </div>
              </li>
            </ol>

            <button type="button" onClick={() => setSheetOpen(false)} className="btn btn-candy">
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
