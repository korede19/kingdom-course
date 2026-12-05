import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const size = { width: 1200, height: 630 };

const GOLD = "#f2c99b";
const PAPER = "#f4efe3";

/** Share preview for David Dixon's pages (About, Music, Past Events, Contact), at /og/david. */
export async function GET() {
  const font = await readFile(
    join(process.cwd(), "app/fonts/hanken-grotesk-latin-700-normal.woff"),
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0b2622",
        backgroundImage:
          "radial-gradient(70% 90% at 85% 20%, #16463f 0%, #0b2622 70%)",
        padding: "68px 84px",
        color: PAPER,
        fontFamily: "Hanken",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 26,
          letterSpacing: 7,
          textTransform: "uppercase",
          color: GOLD,
        }}
      >
        The SingInspirationalist
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 132,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: -5,
          }}
        >
          David Dixon
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -2,
            color: GOLD,
          }}
        >
          Keynote speaker, singer and author.
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "rgba(244,239,227,0.68)",
          }}
        >
          Keynote Concert · Free Music · Book David
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Hanken", data: font, weight: 700, style: "normal" }],
    },
  );
}
