import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmForm } from "../confirm/ConfirmForm";

export const metadata: Metadata = {
  title: "Unsubscribe · David Dixon",
  robots: { index: false, follow: false },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; t?: string }> }) {
  const { id = "", t = "" } = await searchParams;
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#f4efe3", color: "#0b2622" }}>
      <div style={{ maxWidth: 440, textAlign: "center" }}>
        <h1 style={{ fontSize: 28, margin: "0 0 12px" }}>Unsubscribe</h1>
        <p style={{ margin: "0 0 24px", lineHeight: 1.6 }}>
          Press the button below to stop receiving emails from David Dixon&apos;s list.
        </p>
        <ConfirmForm id={id} token={t} mode="unsubscribe" />
        <p style={{ marginTop: 28 }}>
          <Link href="/music" style={{ color: "#8c4b12" }}>Back to the music</Link>
        </p>
      </div>
    </main>
  );
}
