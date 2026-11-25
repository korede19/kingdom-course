import { useId } from "react";

/**
 * Kingdom Culture Academy mark: a heavy, free-standing K, cut flat top and
 * bottom, wearing a three-point crown. Colour comes from `color`.
 */
export function LogoMark({
  size = 32,
  color = "currentColor",
  className,
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  const clipId = `${useId()}-c`;
  return (
    <svg
      width={Math.round(size * 0.88)}
      height={size}
      viewBox="7.5 0.5 36 41"
      className={className}
      role="img"
      aria-label="Kingdom Culture Academy"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="12" width="48" height="28" />
        </clipPath>
      </defs>
      <path d="M13 8.5V3L19 6.2L25 1.5L31 6.2L37 3V8.5Z" fill={color} />
      <g fill="none" stroke={color} clipPath={`url(#${clipId})`}>
        <path d="M16.5 10V42" strokeWidth="8" />
        <path d="M20 26.5L34.5 10" strokeWidth="7.5" />
        <path d="M23.5 24.5L35 42" strokeWidth="7.5" />
      </g>
    </svg>
  );
}

/**
 * "KCA" monogram: three heavy, custom-drawn letters (same weight and flat cuts
 * as the K mark), crowned, and standing on a single baseline rule.
 * Colour comes from `color`.
 */
export function KcaLogo({
  height = 44,
  color = "currentColor",
  className,
}: {
  height?: number;
  color?: string;
  className?: string;
}) {
  const clipId = `${useId()}-kca`;
  return (
    <svg
      width={Math.round((height * 90) / 46)}
      height={height}
      viewBox="0 -12 90 46"
      className={className}
      role="img"
      aria-label="KCA"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="90" height="28" />
        </clipPath>
      </defs>
      <g fill="none" stroke={color} clipPath={`url(#${clipId})`}>
        {/* K */}
        <path d="M4 -2V30" strokeWidth="8" />
        <path d="M7.5 14.5L22 -2" strokeWidth="7.5" />
        <path d="M11 12.5L22.5 30" strokeWidth="7.5" />
        {/* C */}
        <path d="M51.43 7.31A10 10 0 1 0 51.43 20.69" strokeWidth="8" />
        {/* A (legs run past the clip so the feet are cut flat) */}
        <path d="M63.57 32L75 0L86.43 32" strokeWidth="8" strokeMiterlimit="10" />
        <path d="M66 22.5H84" strokeWidth="5" />
      </g>
      {/* Crown, centred over the word */}
      <path d="M34 -3.5V-9L39.5 -6L44.5 -11L49.5 -6L55 -9V-3.5Z" fill={color} />
      {/* Baseline rule */}
      <rect x="0" y="31.5" width="89.5" height="2.2" fill={color} />
    </svg>
  );
}
