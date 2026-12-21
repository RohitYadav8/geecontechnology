/* Custom animated SVG illustrations for the IT Services page (one per service).
   Animations are CSS classes in globals.css (gx-sv-*): transform/opacity only,
   paused off-screen and disabled for prefers-reduced-motion. */

type Props = { id: string };

/* Shared gradients + glowing platform with a rotating gradient orbit */
function Defs({ id }: Props) {
  return (
    <defs>
      <linearGradient id={`${id}-brand`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#2563EB" />
        <stop offset="0.5" stopColor="#7C3AED" />
        <stop offset="1" stopColor="#06B6D4" />
      </linearGradient>
      <linearGradient id={`${id}-dev`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#3b4fd8" />
        <stop offset="1" stopColor="#1e1b6e" />
      </linearGradient>
      <linearGradient id={`${id}-screen`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#0f1a5c" />
        <stop offset="1" stopColor="#1c1466" />
      </linearGradient>
      <linearGradient id={`${id}-cyan`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#67e8f9" />
        <stop offset="1" stopColor="#0891b2" />
      </linearGradient>
      <radialGradient id={`${id}-pad`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#22d3ee" stopOpacity="0.55" />
        <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Platform({ id, cy = 300 }: Props & { cy?: number }) {
  return (
    <g>
      <ellipse cx="240" cy={cy} rx="190" ry="38" fill={`url(#${id}-pad)`} />
      <ellipse cx="240" cy={cy} rx="160" ry="28" fill="none" stroke={`url(#${id}-brand)`} strokeWidth="3" opacity="0.9" />
      <ellipse className="gx-sv-dash" cx="240" cy={cy} rx="185" ry="34" fill="none" stroke={`url(#${id}-brand)`} strokeWidth="1.5" strokeDasharray="40 22" opacity="0.7" />
    </g>
  );
}

function Particles({ points }: { points: [number, number][] }) {
  return (
    <g fill="#67e8f9">
      {points.map(([x, y], i) => (
        <circle key={i} className="gx-sv-twinkle" style={{ animationDelay: `${i * 0.45}s` }} cx={x} cy={y} r={i % 2 ? 2.5 : 3.5} />
      ))}
    </g>
  );
}

/* ---------- Website Development ---------- */
export function WebsiteDevelopmentArt({ id }: Props) {
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <Defs id={id} />
      <Platform id={id} />
      <g className="gx-sv-float">
        <path d="M120 272 H360 L376 292 H104Z" fill={`url(#${id}-dev)`} />
        <rect x="136" y="110" width="208" height="164" rx="12" fill={`url(#${id}-dev)`} />
        <rect x="146" y="120" width="188" height="144" rx="6" fill={`url(#${id}-screen)`} />
        <rect x="146" y="120" width="188" height="16" rx="6" fill="#ffffff" opacity="0.12" />
        <rect className="gx-sv-grow" x="158" y="146" width="96" height="10" rx="5" fill="#a5b4fc" />
        <rect className="gx-sv-grow" style={{ animationDelay: "0.4s" }} x="158" y="162" width="70" height="7" rx="3.5" fill="#67e8f9" />
        <rect x="158" y="180" width="76" height="70" rx="8" fill={`url(#${id}-brand)`} opacity="0.85" />
        <rect className="gx-sv-blink" x="244" y="180" width="78" height="32" rx="6" fill="#ffffff" opacity="0.18" />
        <rect className="gx-sv-blink" style={{ animationDelay: "0.8s" }} x="244" y="218" width="78" height="32" rx="6" fill="#ffffff" opacity="0.18" />
      </g>
      <g className="gx-sv-float-alt">
        <rect x="52" y="150" width="62" height="112" rx="12" fill={`url(#${id}-dev)`} stroke="#93c5fd" strokeOpacity="0.5" />
        <rect x="58" y="160" width="50" height="92" rx="6" fill={`url(#${id}-screen)`} />
        <rect className="gx-sv-blink" x="64" y="170" width="38" height="24" rx="4" fill={`url(#${id}-brand)`} />
        <rect x="64" y="202" width="38" height="5" rx="2.5" fill="#a5b4fc" />
        <rect x="64" y="212" width="28" height="5" rx="2.5" fill="#a5b4fc" />
      </g>
      <g className="gx-sv-float" style={{ animationDelay: "-2s" }}>
        <rect x="364" y="140" width="92" height="124" rx="12" fill={`url(#${id}-dev)`} stroke="#c4b5fd" strokeOpacity="0.5" />
        <rect x="371" y="148" width="78" height="108" rx="6" fill={`url(#${id}-screen)`} />
        <rect className="gx-sv-grow" x="379" y="158" width="62" height="34" rx="5" fill={`url(#${id}-cyan)`} />
        <rect x="379" y="200" width="28" height="22" rx="4" fill="#818cf8" />
        <rect x="413" y="200" width="28" height="22" rx="4" fill="#a855f7" />
      </g>
      <g className="gx-sv-bob">
        <rect x="206" y="40" width="68" height="48" rx="14" fill={`url(#${id}-brand)`} />
        <text x="240" y="72" textAnchor="middle" fontFamily="monospace" fontSize="20" fontWeight="700" fill="#fff">&lt;/&gt;</text>
      </g>
      <Particles points={[[90, 90], [400, 80], [440, 300], [40, 300]]} />
    </svg>
  );
}

/* ---------- Customised Software Development ---------- */
export function CustomSoftwareArt({ id }: Props) {
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <Defs id={id} />
      <Platform id={id} />
      <g fill="none" stroke={`url(#${id}-brand)`} strokeWidth="2.5" strokeDasharray="6 8" className="gx-sv-flow">
        <path d="M110 120 C150 120 150 170 180 170" />
        <path d="M370 110 C330 110 330 160 300 160" />
        <path d="M100 250 C140 250 150 220 176 220" />
      </g>
      <g className="gx-sv-float">
        <path d="M130 272 H350 L366 292 H114Z" fill={`url(#${id}-dev)`} />
        <rect x="146" y="120" width="188" height="154" rx="12" fill={`url(#${id}-dev)`} />
        <rect x="156" y="130" width="168" height="134" rx="6" fill="#0a0f3a" />
        <g>
          {[
            [168, 146, 70, "#a5b4fc"],
            [180, 160, 96, "#67e8f9"],
            [180, 174, 60, "#c084fc"],
            [192, 188, 84, "#a5b4fc"],
            [192, 202, 50, "#67e8f9"],
            [180, 216, 72, "#c084fc"],
            [168, 230, 40, "#a5b4fc"],
          ].map(([x, y, w, c], i) => (
            <rect key={i} className="gx-sv-type" style={{ animationDelay: `${i * 0.35}s` }} x={x as number} y={y as number} width={w as number} height="6" rx="3" fill={c as string} />
          ))}
        </g>
        <rect className="gx-sv-caret" x="250" y="228" width="3" height="10" fill="#fff" />
      </g>
      <g className="gx-sv-spin-wrap" transform="translate(388 74)">
        <path className="gx-sv-spin" fill={`url(#${id}-cyan)`} d="M-6 -30h12l2 8 7 3 7-5 9 9-5 7 3 7 8 2v12l-8 2-3 7 5 7-9 9-7-5-7 3-2 8h-12l-2-8-7-3-7 5-9-9 5-7-3-7-8-2v-12l8-2 3-7-5-7 9-9 7 5 7-3zM0 -10a10 10 0 1 0 0.1 0z" />
      </g>
      <g className="gx-sv-float-alt">
        <rect x="58" y="96" width="54" height="48" rx="10" fill={`url(#${id}-brand)`} />
        <path d="M74 112 l-7 8 7 8 M96 112 l7 8 -7 8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      <g className="gx-sv-float" style={{ animationDelay: "-1.5s" }}>
        <rect x="48" y="226" width="54" height="48" rx="10" fill="#4338ca" stroke="#a5b4fc" strokeOpacity="0.6" />
        <text x="75" y="257" textAnchor="middle" fontFamily="monospace" fontSize="18" fontWeight="700" fill="#a5f3fc">{"{}"}</text>
      </g>
      <g className="gx-sv-float-alt" style={{ animationDelay: "-3s" }}>
        <rect x="370" y="140" width="62" height="52" rx="10" fill="#5b21b6" stroke="#c4b5fd" strokeOpacity="0.6" />
        <rect x="382" y="154" width="38" height="6" rx="3" fill="#e0e7ff" />
        <rect x="382" y="166" width="26" height="6" rx="3" fill="#67e8f9" />
      </g>
      <Particles points={[[150, 80], [330, 60], [420, 260], [60, 180]]} />
    </svg>
  );
}

/* ---------- VPS / Dedicated Servers ---------- */
export function ServersArt({ id }: Props) {
  const rack = (x: number, delay: number) => (
    <g transform={`translate(${x} 92)`}>
      <rect width="84" height="190" rx="10" fill={`url(#${id}-dev)`} stroke="#93c5fd" strokeOpacity="0.35" />
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r} transform={`translate(8 ${10 + r * 36})`}>
          <rect width="68" height="28" rx="5" fill="#0d1450" />
          <rect x="8" y="11" width="30" height="5" rx="2.5" fill="#3b4fd8" />
          <circle className="gx-sv-led" style={{ animationDelay: `${delay + r * 0.3}s` }} cx="50" cy="14" r="3.5" fill="#22d3ee" />
          <circle className="gx-sv-led" style={{ animationDelay: `${delay + r * 0.3 + 0.6}s` }} cx="60" cy="14" r="3.5" fill="#60a5fa" />
        </g>
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <Defs id={id} />
      <Platform id={id} />
      <g stroke="#3b4fd8" strokeOpacity="0.25">
        {[60, 100, 140].map((y) => (
          <path key={y} d={`M20 ${y} H460`} />
        ))}
      </g>
      {rack(96, 0)}
      {rack(198, 0.5)}
      {rack(300, 1)}
      <g fill="none" stroke={`url(#${id}-brand)`} strokeWidth="2.5" strokeDasharray="5 9" className="gx-sv-flow">
        <path d="M180 120 H198" />
        <path d="M282 160 H300" />
        <path d="M138 70 C200 40 280 40 342 70" />
      </g>
      <g className="gx-sv-pulse" transform="translate(400 230)">
        <path d="M0 -40 L32 -28 V0 C32 22 16 36 0 44 C-16 36 -32 22 -32 0 V-28Z" fill={`url(#${id}-brand)`} stroke="#e0e7ff" strokeOpacity="0.6" strokeWidth="2" />
        <path d="M-12 2 l8 8 16 -18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Particles points={[[60, 200], [440, 110], [250, 40], [80, 90]]} />
    </svg>
  );
}

/* ---------- Cloud Services ---------- */
export function CloudArt({ id }: Props) {
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <Defs id={id} />
      <Platform id={id} cy={310} />
      <g className="gx-sv-float">
        <path d="M150 140 a44 44 0 0 1 18 -84 a64 64 0 0 1 122 -10 a52 52 0 0 1 72 48 a40 40 0 0 1 -12 46z" fill={`url(#${id}-cyan)`} />
        <path d="M150 140 a44 44 0 0 1 18 -84 a64 64 0 0 1 122 -10 a52 52 0 0 1 72 48 a40 40 0 0 1 -12 46z" fill={`url(#${id}-brand)`} opacity="0.45" />
      </g>
      <g fill="none" stroke={`url(#${id}-brand)`} strokeWidth="2.5" strokeDasharray="6 8" className="gx-sv-flow">
        <path d="M170 150 V226" />
        <path d="M240 150 V226" />
        <path d="M310 150 V226" />
      </g>
      <g className="gx-sv-up">
        <path d="M170 210 l-8 10 h16z" fill="#a5f3fc" />
      </g>
      <g className="gx-sv-down">
        <path d="M240 168 l-8 -10 h16z" fill="#c4b5fd" />
      </g>
      <g className="gx-sv-up" style={{ animationDelay: "-1s" }}>
        <path d="M310 210 l-8 10 h16z" fill="#a5f3fc" />
      </g>
      {[130, 205, 280].map((x, i) => (
        <g key={x} transform={`translate(${x} 228)`}>
          <rect width="80" height="58" rx="10" fill={`url(#${id}-dev)`} stroke="#93c5fd" strokeOpacity="0.4" />
          <rect x="10" y="12" width="60" height="12" rx="4" fill="#0d1450" />
          <rect x="10" y="32" width="60" height="12" rx="4" fill="#0d1450" />
          <circle className="gx-sv-led" style={{ animationDelay: `${i * 0.4}s` }} cx="60" cy="18" r="3" fill="#22d3ee" />
          <circle className="gx-sv-led" style={{ animationDelay: `${i * 0.4 + 0.5}s` }} cx="60" cy="38" r="3" fill="#60a5fa" />
          <circle className="gx-sv-pulse" cx="40" cy="-2" r="5" fill="#fff" />
        </g>
      ))}
      <Particles points={[[80, 100], [410, 170], [430, 60], [60, 250]]} />
    </svg>
  );
}

/* ---------- Search Engine Optimisation ---------- */
export function SeoArt({ id }: Props) {
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <Defs id={id} />
      <Platform id={id} />
      <g className="gx-sv-float">
        <rect x="96" y="70" width="288" height="190" rx="16" fill={`url(#${id}-dev)`} />
        <rect x="108" y="82" width="264" height="166" rx="10" fill={`url(#${id}-screen)`} />
        <rect x="128" y="100" width="224" height="30" rx="15" fill="#ffffff" opacity="0.92" />
        <rect className="gx-sv-type" x="146" y="112" width="110" height="7" rx="3.5" fill="#6366f1" />
        <rect className="gx-sv-caret" x="262" y="109" width="2.5" height="13" fill="#7c3aed" />
        <rect className="gx-sv-blink" x="128" y="146" width="150" height="8" rx="4" fill="#67e8f9" />
        <rect x="128" y="160" width="120" height="6" rx="3" fill="#a5b4fc" />
        <rect className="gx-sv-blink" style={{ animationDelay: "0.7s" }} x="128" y="180" width="150" height="8" rx="4" fill="#c084fc" />
        <rect x="128" y="194" width="100" height="6" rx="3" fill="#a5b4fc" />
        <g>
          {[
            [296, 52, "#60a5fa"],
            [314, 72, "#818cf8"],
            [332, 94, "#a855f7"],
            [350, 112, "#22d3ee"],
          ].map(([x, h, c], i) => (
            <rect key={i} className="gx-sv-rise" style={{ animationDelay: `${i * 0.25}s` }} x={x as number} y={236 - (h as number)} width="12" height={h as number} rx="3" fill={c as string} />
          ))}
        </g>
      </g>
      <g className="gx-sv-search">
        <circle cx="356" cy="236" r="30" fill="#ffffff" fillOpacity="0.12" stroke={`url(#${id}-cyan)`} strokeWidth="8" />
        <path d="M378 258 L410 290" stroke={`url(#${id}-cyan)`} strokeWidth="12" strokeLinecap="round" />
      </g>
      <g transform="translate(78 230)">
        <circle className="gx-sv-ring" r="30" fill="none" stroke="#a78bfa" strokeWidth="3" />
        <circle r="20" fill="none" stroke="#67e8f9" strokeWidth="3" />
        <circle r="10" fill="none" stroke="#a78bfa" strokeWidth="3" />
        <circle r="4" fill="#fff" />
      </g>
      <Particles points={[[60, 80], [420, 70], [250, 40], [450, 200]]} />
    </svg>
  );
}

/* ---------- Social Media Marketing ---------- */
const socialIcons = [
  { bg: "#E1306C", glyph: <><rect x="-9" y="-9" width="18" height="18" rx="5" fill="none" stroke="#fff" strokeWidth="2.4" /><circle r="4.2" fill="none" stroke="#fff" strokeWidth="2.4" /><circle cx="5" cy="-5" r="1.4" fill="#fff" /></> },
  { bg: "#1877F2", glyph: <path d="M3 -11 h-3 a5 5 0 0 0 -5 5 v3 h-3 v5 h3 v10 h5 v-10 h3.5 l1 -5 h-4.5 v-2.5 a1.5 1.5 0 0 1 1.5 -1.5 h2.5z" fill="#fff" /> },
  { bg: "#0A66C2", glyph: <><rect x="-9" y="-3" width="4" height="12" fill="#fff" /><circle cx="-7" cy="-8" r="2.4" fill="#fff" /><path d="M-2 -3 h4 v2 a4 4 0 0 1 7 2 v8 h-4 v-7 a2 2 0 0 0 -3 -1.5 v8.5 h-4z" fill="#fff" /></> },
  { bg: "#FF0000", glyph: <path d="M-4 -7 L8 0 L-4 7Z" fill="#fff" /> },
  { bg: "#111827", glyph: <path d="M-8 -9 h4.5 l4 5.5 4.5 -5.5 h3 l-6 7.3 6.6 9.7 h-4.5 l-4.4 -6 -5 6 h-3 l6.6 -7.9z" fill="#fff" /> },
];

export function SocialMediaArt({ id }: Props) {
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <Defs id={id} />
      <Platform id={id} cy={292} />
      <ellipse cx="240" cy="190" rx="170" ry="70" fill="none" stroke={`url(#${id}-brand)`} strokeWidth="1.5" opacity="0.5" />
      <ellipse className="gx-sv-dash" cx="240" cy="190" rx="130" ry="52" fill="none" stroke={`url(#${id}-brand)`} strokeWidth="2" strokeDasharray="30 18" opacity="0.8" />
      {/* central platform */}
      <g className="gx-sv-float">
        <circle cx="240" cy="190" r="56" fill={`url(#${id}-brand)`} opacity="0.25" />
        <circle cx="240" cy="190" r="40" fill={`url(#${id}-brand)`} />
        <path d="M222 178 h24 l14 -10 v44 l-14 -10 h-24z" fill="#fff" />
        <path d="M228 202 l4 14 h8 l-3 -14" fill="#e0e7ff" />
      </g>
      {/* icons orbiting the platform */}
      <g className="gx-sv-orbit">
        {socialIcons.map((icon, i) => {
          const a = (i / socialIcons.length) * Math.PI * 2;
          const x = 240 + Math.cos(a) * 150;
          const y = 190 + Math.sin(a) * 92;
          return (
            <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <g className="gx-sv-orbit-rev">
                <rect x="-22" y="-22" width="44" height="44" rx="13" fill={icon.bg} stroke="#ffffff" strokeOpacity="0.6" strokeWidth="2" />
                {icon.glyph}
              </g>
            </g>
          );
        })}
      </g>
      <Particles points={[[50, 70], [430, 70], [60, 300], [420, 300], [240, 40]]} />
    </svg>
  );
}

/* ---------- Software Support & Maintenance ---------- */
export function SupportArt({ id }: Props) {
  return (
    <svg viewBox="0 0 480 360" className="h-full w-full" aria-hidden="true">
      <Defs id={id} />
      <Platform id={id} />
      <g className="gx-sv-float">
        <rect x="130" y="96" width="220" height="176" rx="16" fill={`url(#${id}-dev)`} />
        <rect x="142" y="108" width="196" height="152" rx="10" fill={`url(#${id}-screen)`} />
        <path className="gx-sv-flow" d="M156 200 H196 L210 170 L226 226 L242 186 L256 200 H324" fill="none" stroke="#67e8f9" strokeWidth="3" strokeDasharray="8 6" strokeLinejoin="round" />
        <rect x="156" y="124" width="90" height="8" rx="4" fill="#a5b4fc" />
        <circle className="gx-sv-led" cx="318" cy="128" r="6" fill="#22c55e" />
      </g>
      <g className="gx-sv-spin-wrap" transform="translate(388 100)">
        <path className="gx-sv-spin" fill={`url(#${id}-cyan)`} d="M-6 -30h12l2 8 7 3 7-5 9 9-5 7 3 7 8 2v12l-8 2-3 7 5 7-9 9-7-5-7 3-2 8h-12l-2-8-7-3-7 5-9-9 5-7-3-7-8-2v-12l8-2 3-7-5-7 9-9 7 5 7-3zM0 -10a10 10 0 1 0 0.1 0z" />
      </g>
      <g className="gx-sv-bob" transform="translate(84 120)">
        <path d="M-26 10 a26 26 0 0 1 52 0" fill="none" stroke={`url(#${id}-brand)`} strokeWidth="7" strokeLinecap="round" />
        <rect x="-32" y="6" width="14" height="26" rx="6" fill={`url(#${id}-brand)`} />
        <rect x="18" y="6" width="14" height="26" rx="6" fill={`url(#${id}-brand)`} />
      </g>
      <g className="gx-sv-float-alt" transform="translate(396 236) rotate(-35)">
        <rect x="-6" y="-8" width="12" height="54" rx="6" fill="#c4b5fd" />
        <path d="M-16 -26 a16 16 0 1 0 32 0 l-8 0 l0 8 l-16 0 l0 -8z" fill="#c4b5fd" />
      </g>
      <Particles points={[[70, 250], [430, 60], [250, 50], [450, 300]]} />
    </svg>
  );
}

/* slug → illustration */
export const serviceArt: Record<string, (p: Props) => React.ReactElement> = {
  "website-development": WebsiteDevelopmentArt,
  "customised-software-development": CustomSoftwareArt,
  "vps-dedicated-servers": ServersArt,
  "cloud-services": CloudArt,
  "search-engine-optimization": SeoArt,
  "social-media-marketing-services": SocialMediaArt,
  "software-support-maintenance": SupportArt,
};
