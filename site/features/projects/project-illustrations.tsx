import type { SVGProps } from "react";

export function MovieMoToIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden {...props}>
      <g transform="rotate(-8 80 50)">
        <rect x="18" y="18" width="124" height="30" rx="4" fill="#7f1d1d" fillOpacity="0.85" />
        {[26, 42, 58, 74, 90, 106, 122].map((x) => (
          <g key={x}>
            <rect x={x} y="21" width="8" height="5" rx="1.5" fill="#fee2e2" />
            <rect x={x} y="40" width="8" height="5" rx="1.5" fill="#fee2e2" />
          </g>
        ))}
      </g>
      <path
        d="M38 40h84a6 6 0 0 1 6 6v8a8 8 0 0 0 0 16v8a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6v-8a8 8 0 0 0 0-16v-8a6 6 0 0 1 6-6z"
        fill="#ef4444"
        stroke="#991b1b"
        strokeWidth="3"
      />
      <path d="M98 44v38" stroke="#fee2e2" strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M44 52h40M44 60h30M44 68h36" stroke="#fee2e2" strokeWidth="4" strokeLinecap="round" />
      {[0, 1, 2].map((row) =>
        [0, 1].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={105 + col * 9}
            y={51 + row * 9}
            width="6"
            height="6"
            rx="1.5"
            fill={row === 1 && col === 0 ? "#fde68a" : "#fecaca"}
          />
        )),
      )}
    </svg>
  );
}
