import type { Metadata } from "next";
import Link from "next/link";
import SkyDecor from "@/components/brand/SkyDecor";
import Wordmark from "@/components/brand/Wordmark";

export const metadata: Metadata = {
  title: "Privacy Policy — Toes Down",
  description: "Privacy policy for the Toes Down party game.",
};

export default function PrivacyPage() {
  return (
    <main className="screen">
      <SkyDecor />

      <header className="hero">
        <span className="chip">Privacy Policy</span>
        <Wordmark as="h1" size="sm" />
        <p className="tagline">Short, clear, and Aggie-friendly.</p>
      </header>

      <section className="glass" style={{ padding: "20px", borderRadius: "24px", display: "flex", flexDirection: "column", gap: "14px", lineHeight: 1.55, fontSize: "0.9375rem" }}>
        <p style={{ margin: 0 }}>
          <strong>We don&apos;t collect personal data.</strong> Toes Down does not require an account or login, does not use ads or third-party tracking, and does not collect or sell your personal information.
        </p>

        <p style={{ margin: 0 }}>
          <strong>Custom word packs stay on your device.</strong> Any custom packs you create or import are stored locally in your browser&apos;s storage (<code>localStorage</code>) and are never uploaded to our servers. If you choose to share a pack via a link or file, you control who receives it.
        </p>

        <p style={{ margin: 0 }}>
          <strong>Built-in packs &amp; hosting.</strong> Built-in word packs are loaded from our web server (hosted on Vercel), which may record standard, anonymous server request logs (such as IP address and request timestamp) for security and reliability.
        </p>

        <p style={{ margin: 0 }}>
          <strong>Children&apos;s privacy.</strong> Because we do not collect personal information from anyone, we do not knowingly collect data from children.
        </p>

        <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.8125rem" }}>
          Questions or feedback? Reach out through the Toes Down GitHub repository.
        </p>
      </section>

      <div className="screen__spacer" />

      <Link href="/" className="btn btn-candy" style={{ textDecoration: "none" }}>
        Back to Toes Down
      </Link>
    </main>
  );
}
