import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Kingdom Culture Academy: the tools to live the culture of heaven on earth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GOLD = "#f2c99b";
const PAPER = "#f4efe3";

export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "app/fonts/hanken-grotesk-latin-700-normal.woff"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b2622",
          backgroundImage: "radial-gradient(70% 90% at 85% 20%, #16463f 0%, #0b2622 70%)",
          padding: "68px 84px",
          color: PAPER,
          fontFamily: "Hanken",
        }}
      >
        {/* KCA monogram */}
        <svg width="220" height="112" viewBox="0 -12 90 46">
          <defs>
            <clipPath id="clip">
              <rect x="0" y="0" width="90" height="28" />
            </clipPath>
          </defs>
          <g fill="none" stroke={GOLD} clipPath="url(#clip)">
            <path d="M4 -2V30" strokeWidth="8" />
            <path d="M7.5 14.5L22 -2" strokeWidth="7.5" />
            <path d="M11 12.5L22.5 30" strokeWidth="7.5" />
            <path d="M51.43 7.31A10 10 0 1 0 51.43 20.69" strokeWidth="8" />
            <path d="M63.57 32L75 0L86.43 32" strokeWidth="8" strokeMiterlimit="10" />
            <path d="M66 22.5H84" strokeWidth="5" />
          </g>
          <path d="M34 -3.5V-9L39.5 -6L44.5 -11L49.5 -6L55 -9V-3.5Z" fill={GOLD} />
          <rect x="0" y="31.5" width="89.5" height="2.2" fill={GOLD} />
        </svg>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>The tools to live</div>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3, color: GOLD }}>
            the culture of heaven
          </div>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3, color: GOLD }}>
            on earth.
          </div>
          <div
            style={{
              marginTop: 40,
              fontSize: 28,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "rgba(244,239,227,0.68)",
            }}
          >
            Kingdom Culture Academy · The Kingdom Course
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Hanken", data: font, weight: 700, style: "normal" }] },
  );
}
