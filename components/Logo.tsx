// Sigla: un vârf de munte stilizat (creștere, perspectivă).
export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <defs>
        <linearGradient id="lg-a" x1="0" y1="48" x2="48" y2="0">
          <stop offset="0" stopColor="#5a45f0" />
          <stop offset="1" stopColor="#b9adff" />
        </linearGradient>
      </defs>
      <path d="M4 40 L19 14 L26 26 L31 19 L44 40 Z" fill="url(#lg-a)" />
      <path d="M19 14 L23 21 L20 20 L17 23 Z" fill="#fff" opacity="0.9" />
      <path d="M31 19 L34 24 L31.5 23.5 L29 25.5 Z" fill="#fff" opacity="0.75" />
    </svg>
  );
}

// Silueta de munți pentru hero, desenată în SVG (fără imagini externe).
export function Mountains({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="mt-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2f8f" stopOpacity="0.8" />
          <stop offset="1" stopColor="#14153a" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="mt-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262567" />
          <stop offset="1" stopColor="#090a1c" />
        </linearGradient>
      </defs>
      <g className="parallax" style={{ transform: "translate(calc(var(--px, 0) * -14px), calc(var(--py, 0) * -5px))" }}>
      <path d="M0 210 L120 150 L200 180 L330 90 L420 150 L520 110 L640 170 L760 60 L860 140 L960 100 L1080 160 L1200 120 L1200 300 L0 300 Z" fill="url(#mt-far)" />
      <path d="M760 60 L790 95 L775 92 L760 104 L748 90 Z M330 90 L352 118 L338 114 L325 124 L315 110 Z" fill="#cfc8ff" opacity="0.35" />
      </g>
      <g className="parallax" style={{ transform: "translate(calc(var(--px, 0) * -30px), calc(var(--py, 0) * -9px)) scale(1.04)", transformOrigin: "50% 100%" }}>
      <path d="M0 260 L160 200 L260 235 L400 170 L520 230 L650 185 L780 240 L900 190 L1040 235 L1200 200 L1200 300 L0 300 Z" fill="url(#mt-near)" />
      </g>
    </svg>
  );
}
