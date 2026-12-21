/* Shared pieces for the contact-page globe: office data, flags, static fallback */

export type Office = {
  id: "uk" | "in";
  lat: number;
  lon: number;
  color: string;
  name: string;
};

/* Actual office coordinates */
export const OFFICES: Office[] = [
  { id: "uk", lat: 50.9097, lon: -1.4044, color: "#22d3ee", name: "Southampton, United Kingdom" },
  { id: "in", lat: 19.3017, lon: 72.854, color: "#a78bfa", name: "Bhayandar East, Thane, Maharashtra, India" },
];

export const GLOBE_LABEL =
  "Animated globe connecting the Geecon offices in Southampton, United Kingdom and Bhayandar East, Thane, Maharashtra, India";

export function UkFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true">
      <clipPath id="gx-uk-clip">
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <path d="M0 0v30h60V0z" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#gx-uk-clip)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

export function IndiaFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden="true">
      <rect width="60" height="40" fill="#fff" />
      <rect width="60" height="13.33" fill="#FF9933" />
      <rect y="26.67" width="60" height="13.33" fill="#138808" />
      <circle cx="30" cy="20" r="5" fill="none" stroke="#000080" strokeWidth="1.2" />
      <circle cx="30" cy="20" r="1" fill="#000080" />
    </svg>
  );
}

export function FlagChip({ id }: { id: Office["id"] }) {
  return (
    <span className="flex h-7 items-center rounded-full border border-white/40 bg-white/90 px-1.5 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.55)] backdrop-blur dark:border-white/20 dark:bg-[#0b1236]/85">
      {id === "uk" ? (
        <UkFlag className="h-3.5 w-[26px] rounded-[2px]" />
      ) : (
        <IndiaFlag className="h-3.5 w-[21px] rounded-[2px]" />
      )}
    </span>
  );
}

/**
 * Lightweight static globe: shown while the animated globe loads and on
 * devices without canvas support. Same box size, so no layout shift.
 */
export function GlobeFallback() {
  return (
    <div className="relative aspect-square w-full" role="img" aria-label={GLOBE_LABEL}>
      <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="gx-fb-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.7" stopColor="#3b82f6" stopOpacity="0.35" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gx-fb-sphere" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#1e3a8a" />
            <stop offset="0.6" stopColor="#0b1446" />
            <stop offset="1" stopColor="#060b24" />
          </radialGradient>
          <linearGradient id="gx-fb-arc" x1="0" x2="1">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="0.5" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="198" fill="url(#gx-fb-halo)" />
        <circle cx="200" cy="200" r="160" fill="url(#gx-fb-sphere)" stroke="#67e8f9" strokeOpacity="0.4" />
        <g fill="none" stroke="#7dd3fc" strokeOpacity="0.14">
          <ellipse cx="200" cy="200" rx="160" ry="55" />
          <ellipse cx="200" cy="200" rx="160" ry="110" />
          <ellipse cx="200" cy="200" rx="60" ry="160" />
          <ellipse cx="200" cy="200" rx="115" ry="160" />
        </g>
        <path d="M150 140 Q 205 70 262 225" fill="none" stroke="url(#gx-fb-arc)" strokeWidth="2.5" strokeDasharray="6 6" />
        <circle cx="150" cy="140" r="5" fill="#fff" stroke="#22d3ee" strokeWidth="3" />
        <circle cx="262" cy="225" r="5" fill="#fff" stroke="#a78bfa" strokeWidth="3" />
      </svg>
    </div>
  );
}
