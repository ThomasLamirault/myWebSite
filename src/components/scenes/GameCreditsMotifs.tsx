import type { GameCreditMotifId } from '@/content';

export interface GameCreditMotifProps {
  motifId: GameCreditMotifId;
  ariaLabel: string;
}

export function GameCreditMotif({ motifId, ariaLabel }: GameCreditMotifProps) {
  if (motifId === 'shadows') {
    return (
      <svg
        role="img"
        aria-label={ariaLabel}
        viewBox="0 0 420 210"
        className="block h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="shadows-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1b0d2e" />
            <stop offset="55%" stopColor="#2c0c24" />
            <stop offset="100%" stopColor="#0f0a21" />
          </linearGradient>
          <radialGradient id="shadows-moon" cx="50%" cy="48%" r="42%">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#be123c" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#1b0d2e" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="420" height="210" fill="url(#shadows-bg)" />

        {/* Subtle geometric HUD grid */}
        <g stroke="#f43f5e" strokeOpacity="0.14" strokeWidth="1">
          <line x1="0" y1="52" x2="420" y2="52" />
          <line x1="0" y1="105" x2="420" y2="105" />
          <line x1="0" y1="158" x2="420" y2="158" />
          <line x1="105" y1="0" x2="105" y2="210" />
          <line x1="210" y1="0" x2="210" y2="210" />
          <line x1="315" y1="0" x2="315" y2="210" />
        </g>

        {/* Crimson eclipse moon */}
        <circle cx="210" cy="105" r="76" fill="url(#shadows-moon)" />
        <circle cx="210" cy="105" r="52" fill="#e11d48" fillOpacity="0.88" />
        <circle cx="226" cy="96" r="44" fill="#170b28" />

        {/* Stylized geometric torii / architectural frame */}
        <path
          d="M116 164 L132 164 L144 82 L130 82 Z M288 164 L304 164 L290 82 L276 82 Z"
          fill="#0b0718"
          stroke="#fb7185"
          strokeOpacity="0.55"
        />
        <path
          d="M104 72 Q210 56 316 72 L308 84 Q210 70 112 84 Z"
          fill="#0b0718"
          stroke="#fbbf24"
          strokeWidth="1.5"
        />

        {/* Original geometric twin-blade stealth crest */}
        <g className="arcade-float">
          <polygon
            points="210,36 236,120 210,104 184,120"
            fill="#f8fafc"
            stroke="#fbbf24"
            strokeWidth="2"
          />
          <polygon
            points="210,174 176,112 210,128 244,112"
            fill="#fbbf24"
            fillOpacity="0.22"
            stroke="#fbbf24"
            strokeWidth="1.5"
          />
          <polygon points="210,60 220,106 210,98 200,106" fill="#e11d48" />
        </g>

        {/* Floating pixel sparks */}
        <rect x="76" y="42" width="6" height="6" fill="#fbbf24" className="arcade-twinkle" />
        <rect
          x="336"
          y="142"
          width="6"
          height="6"
          fill="#22d3ee"
          className="arcade-twinkle-delayed"
        />
        <rect
          x="92"
          y="148"
          width="4"
          height="4"
          fill="#fb7185"
          className="arcade-twinkle-delayed"
        />
        <rect x="328" y="48" width="5" height="5" fill="#fbbf24" className="arcade-twinkle" />
      </svg>
    );
  }

  return (
    <svg
      role="img"
      aria-label={ariaLabel}
      viewBox="0 0 420 210"
      className="block h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="skull-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#081a33" />
          <stop offset="55%" stopColor="#0e2942" />
          <stop offset="100%" stopColor="#0c0a24" />
        </linearGradient>
        <radialGradient id="skull-glow" cx="50%" cy="48%" r="44%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#0284c7" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#081a33" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="420" height="210" fill="url(#skull-bg)" />

      {/* Nautical latitude / longitude HUD lines */}
      <g stroke="#22d3ee" strokeOpacity="0.16" strokeWidth="1">
        <circle cx="210" cy="102" r="88" fill="none" strokeDasharray="4 6" />
        <circle cx="210" cy="102" r="62" fill="none" />
        <line x1="40" y1="102" x2="380" y2="102" />
        <line x1="210" y1="14" x2="210" y2="190" />
      </g>

      <circle cx="210" cy="102" r="78" fill="url(#skull-glow)" />

      {/* Original geometric maritime compass rose */}
      <g className="arcade-float">
        {/* Diagonal points */}
        <polygon
          points="210,102 252,60 222,102"
          fill="#38bdf8"
          fillOpacity="0.7"
          stroke="#bae6fd"
          strokeWidth="1"
        />
        <polygon
          points="210,102 168,144 198,102"
          fill="#38bdf8"
          fillOpacity="0.7"
          stroke="#bae6fd"
          strokeWidth="1"
        />
        <polygon
          points="210,102 168,60 210,90"
          fill="#fbbf24"
          fillOpacity="0.65"
          stroke="#fde68a"
          strokeWidth="1"
        />
        <polygon
          points="210,102 252,144 210,114"
          fill="#fbbf24"
          fillOpacity="0.65"
          stroke="#fde68a"
          strokeWidth="1"
        />

        {/* Cardinal compass star */}
        <polygon
          points="210,28 224,88 284,102 224,116 210,176 196,116 136,102 196,88"
          fill="#0f172a"
          stroke="#fbbf24"
          strokeWidth="2.2"
        />
        <polygon points="210,44 218,94 210,102 202,94" fill="#fbbf24" />
        <polygon points="210,160 218,110 210,102 202,110" fill="#22d3ee" />
        <circle cx="210" cy="102" r="10" fill="#fef3c7" stroke="#0f172a" strokeWidth="2.5" />
      </g>

      {/* Stylized geometric ocean wave ribbons */}
      <path
        d="M 24 176 Q 74 158 124 176 T 224 176 T 324 176 T 396 176"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2.5"
        strokeOpacity="0.65"
      />
      <path
        d="M 48 188 Q 98 172 148 188 T 248 188 T 348 188"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="1.8"
        strokeOpacity="0.55"
      />

      {/* Pixel star markers */}
      <rect x="70" y="42" width="5" height="5" fill="#22d3ee" className="arcade-twinkle" />
      <rect x="342" y="54" width="6" height="6" fill="#fbbf24" className="arcade-twinkle-delayed" />
      <rect x="330" y="144" width="5" height="5" fill="#e879f9" className="arcade-twinkle" />
    </svg>
  );
}

export function ArcadeTrophyIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 text-amber-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M7 6H4v2a3 3 0 0 0 3 3" />
      <path d="M17 6h3v2a3 3 0 0 1-3 3" />
    </svg>
  );
}
