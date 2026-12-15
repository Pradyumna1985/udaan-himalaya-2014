export function MountainFallback() {
  const pines = Array.from({ length: 32 }, (_, index) => ({ x: index * 47 - 15, h: 62 + ((index * 23) % 58) }));
  return (
    <svg className="hero-mountain" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#263c57" /><stop offset=".56" stopColor="#b17663" /><stop offset="1" stopColor="#e0b57b" /></linearGradient>
        <linearGradient id="ridge-back" x1="0" x2="1"><stop stopColor="#8fa0a2" /><stop offset="1" stopColor="#607786" /></linearGradient>
        <linearGradient id="ridge-mid" x1="0" x2="1"><stop stopColor="#526a76" /><stop offset="1" stopColor="#314b60" /></linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#sky)" />
      <circle cx="1120" cy="206" r="56" fill="#eac58b" opacity=".86" />
      <path d="M0 540 138 360 248 480 395 286 525 475 701 205 835 426 987 244 1110 453 1254 318 1440 520V900H0Z" fill="url(#ridge-back)" />
      <path d="m630 294 71-89 58 97-58-28-30 32-22-23-21 11zm307 16 50-66 52 85-47-26-26 23-18-22-11 6z" fill="#e8edf0" opacity=".88" />
      <path d="m0 616 161-159 127 126 171-214 142 195 170-173 166 210 157-190 134 185 135-145 177 184v181H0Z" fill="url(#ridge-mid)" />
      <path d="M0 692 132 580l104 124 174-149 134 166 144-120 162 140 141-138 142 151 138-115 169 160v101H0Z" fill="#20384d" />
      <path d="M0 760q115-76 229-19t239 5q113-93 255-26t246 5q133-88 245-26t226-10v211H0Z" fill="#192d3d" />
      <g fill="#102332" opacity=".94">
        {pines.map((pine, index) => <path key={index} transform={`translate(${pine.x} ${805 - pine.h}) scale(${pine.h / 60})`} d="M0 60 14 34H6L19 12l13 22h-8l15 26H0Zm16 0v18h7V60Z" />)}
      </g>
      <path d="M0 847q240-26 432 6t401-11q291-22 607 0v58H0Z" fill="#132737" />
    </svg>
  );
}
