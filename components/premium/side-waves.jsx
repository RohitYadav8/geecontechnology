import styles from "./premium.module.css";

/* Animated blue, purple and cyan ribbons with floating particles, drawn from
   one side of a hero toward its centre. Used in pairs (left + right). */

const WAVES = [
  { d: "M-20 120 C120 60 220 200 360 140 S560 60 640 110", width: 2.2, dashed: false },
  { d: "M-20 170 C140 110 250 250 390 185 S560 120 640 160", width: 1.6, dashed: true },
  { d: "M-20 225 C110 170 240 300 380 235 S570 170 640 215", width: 1.8, dashed: false },
  { d: "M-20 280 C150 230 260 350 400 290 S560 240 640 270", width: 1.2, dashed: true },
];

/* left %, top %, size px */
const PARTICLES = [
  [8, 30, 4], [18, 52, 3], [27, 38, 5], [35, 62, 3], [12, 70, 3],
  [44, 44, 4], [52, 58, 3], [22, 24, 3], [40, 76, 4], [58, 36, 3],
];

export function SideWaves({ side, id, particleClassName = "" }) {
  const gradientId = `${id}-${side}`;
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 w-[62%] sm:w-[50%] ${side === "left" ? "left-0" : `right-0 ${styles.wavesRight}`}`}
    >
      <div className={`absolute inset-0 ${styles.waves}`}>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 400" preserveAspectRatio="none">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="45%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          {WAVES.map((wave) => (
            <path
              key={wave.d}
              d={wave.d}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth={wave.width}
              strokeLinecap="round"
              className={`${styles.wave} ${wave.dashed ? styles.waveDash : ""}`}
            />
          ))}
        </svg>
        {PARTICLES.map(([left, top, size], index) => (
          <span
            key={index}
            className={`${styles.particle} ${particleClassName}`}
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${-index * 0.7}s` }}
          />
        ))}
      </div>
    </div>
  );
}
