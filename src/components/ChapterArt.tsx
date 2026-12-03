export type ChapterTheme = 'breakage' | 'guardrails' | 'surgeon' | 'sandbox' | 'dawn';

interface ChapterArtProps {
  theme: ChapterTheme;
  offsetPx: number;
}

const PALETTES: Record<
  ChapterTheme,
  {
    skyTop: string;
    skyMid: string;
    skyHorizon: string;
    sun: string;
    distantHill: string;
    midHill: string;
    foreground: string;
    accent: string;
  }
> = {
  // Chapter I: Dusk amber & crimson alert on the horizon
  breakage: {
    skyTop: '#0b0e1d',
    skyMid: '#3b1d36',
    skyHorizon: '#b4533c',
    sun: '#fb923c',
    distantHill: '#251731',
    midHill: '#171124',
    foreground: '#080912',
    accent: '#f87171',
  },
  // Chapter II: Deep indigo & radar violet twilight
  guardrails: {
    skyTop: '#070b1a',
    skyMid: '#1e1b4b',
    skyHorizon: '#4338ca',
    sun: '#818cf8',
    distantHill: '#17163b',
    midHill: '#10102b',
    foreground: '#060714',
    accent: '#a5b4fc',
  },
  // Chapter III: Aurora teal & emerald reasoning sky
  surgeon: {
    skyTop: '#051018',
    skyMid: '#0f343a',
    skyHorizon: '#0d9488',
    sun: '#5eead4',
    distantHill: '#0b252c',
    midHill: '#081a21',
    foreground: '#040a10',
    accent: '#2dd4bf',
  },
  // Chapter IV: Steel slate & container amber fortress
  sandbox: {
    skyTop: '#080c14',
    skyMid: '#1e293b',
    skyHorizon: '#475569',
    sun: '#fbbf24',
    distantHill: '#162032',
    midHill: '#0f172a',
    foreground: '#050810',
    accent: '#fbbf24',
  },
  // Chapter V: Dawn gold & crisp teal horizon
  dawn: {
    skyTop: '#091521',
    skyMid: '#114b5f',
    skyHorizon: '#d97706',
    sun: '#fde68a',
    distantHill: '#0f303f',
    midHill: '#0a202c',
    foreground: '#040a11',
    accent: '#34d399',
  },
};

export function ChapterArt({ theme, offsetPx }: ChapterArtProps) {
  const p = PALETTES[theme];

  // Different parallax depths per layer
  const skyY = offsetPx * 0.08;
  const distantY = offsetPx * 0.2;
  const midY = offsetPx * 0.36;
  const fgY = offsetPx * 0.55;

  return (
    <div className="parallax-stage" aria-hidden="true">
      {/* Layer 1: Distant Sky, Sun/Moon & Stars */}
      <div className="parallax-layer" style={{ transform: `translate3d(0, ${skyY}px, 0)` }}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id={`sky-${theme}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={p.skyTop} />
              <stop offset="56%" stopColor={p.skyMid} />
              <stop offset="100%" stopColor={p.skyHorizon} />
            </linearGradient>
            <radialGradient id={`glow-${theme}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={p.sun} stopOpacity="0.65" />
              <stop offset="60%" stopColor={p.sun} stopOpacity="0.14" />
              <stop offset="100%" stopColor={p.sun} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill={`url(#sky-${theme})`} />
          <circle cx="720" cy="430" r="280" fill={`url(#glow-${theme})`} />
          <circle cx="720" cy="430" r="78" fill={p.sun} opacity="0.28" />
          {/* Subtle stars */}
          <circle cx="190" cy="140" r="1.5" fill="#ffffff" opacity="0.45" />
          <circle cx="340" cy="95" r="1.2" fill="#ffffff" opacity="0.35" />
          <circle cx="520" cy="175" r="1.8" fill="#ffffff" opacity="0.4" />
          <circle cx="960" cy="120" r="1.5" fill="#ffffff" opacity="0.45" />
          <circle cx="1180" cy="165" r="1.3" fill="#ffffff" opacity="0.35" />
          <circle cx="1310" cy="90" r="1.7" fill="#ffffff" opacity="0.4" />
        </svg>
      </div>

      {/* Layer 2: Distant Mountain Ridge */}
      <div className="parallax-layer" style={{ transform: `translate3d(0, ${distantY}px, 0)` }}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path
            d="M0,620 L160,520 L310,575 L490,470 L660,555 L840,460 L1020,545 L1210,480 L1440,585 L1440,900 L0,900 Z"
            fill={p.distantHill}
            opacity="0.92"
          />
        </svg>
      </div>

      {/* Layer 3: Mid-ground Monuments & Chapter-Specific Architecture */}
      <div className="parallax-layer" style={{ transform: `translate3d(0, ${midY}px, 0)` }}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path
            d="M0,685 Q240,610 470,670 T950,650 T1440,680 L1440,900 L0,900 Z"
            fill={p.midHill}
          />
          {theme === 'breakage' && (
            <g opacity="0.85">
              {/* CI Pipeline Towers & Red Alert Beacon */}
              <rect x="260" y="545" width="38" height="140" rx="4" fill={p.midHill} />
              <rect x="315" y="510" width="46" height="175" rx="4" fill={p.midHill} />
              <circle cx="338" cy="500" r="6" fill={p.accent} />
              <circle cx="338" cy="500" r="18" fill={p.accent} opacity="0.22" />
              <rect x="1080" y="530" width="44" height="155" rx="4" fill={p.midHill} />
              <rect x="1140" y="560" width="36" height="125" rx="4" fill={p.midHill} />
            </g>
          )}
          {theme === 'guardrails' && (
            <g opacity="0.7">
              {/* Radar / Webhook Signal Arcs */}
              <circle cx="720" cy="640" r="150" fill="none" stroke={p.accent} strokeWidth="1.2" strokeDasharray="6 8" />
              <circle cx="720" cy="640" r="230" fill="none" stroke={p.accent} strokeWidth="1" strokeDasharray="4 10" opacity="0.6" />
              <polygon points="720,560 760,655 680,655" fill={p.midHill} />
            </g>
          )}
          {theme === 'surgeon' && (
            <g opacity="0.75">
              {/* Neural / Code Monoliths */}
              <rect x="210" y="515" width="52" height="160" rx="6" fill={p.midHill} stroke={p.accent} strokeOpacity="0.28" />
              <rect x="1170" y="505" width="58" height="170" rx="6" fill={p.midHill} stroke={p.accent} strokeOpacity="0.28" />
              <path d="M262,560 C480,500 960,610 1170,545" fill="none" stroke={p.accent} strokeWidth="1.5" strokeDasharray="5 7" opacity="0.55" />
            </g>
          )}
          {theme === 'sandbox' && (
            <g opacity="0.88">
              {/* Isolated Container Fortress Blocks */}
              <rect x="220" y="555" width="110" height="120" rx="6" fill={p.midHill} stroke={p.accent} strokeOpacity="0.35" />
              <rect x="1110" y="545" width="120" height="130" rx="6" fill={p.midHill} stroke={p.accent} strokeOpacity="0.35" />
              <line x1="240" y1="590" x2="310" y2="590" stroke={p.accent} strokeWidth="2" opacity="0.45" />
              <line x1="1130" y1="585" x2="1210" y2="585" stroke={p.accent} strokeWidth="2" opacity="0.45" />
            </g>
          )}
          {theme === 'dawn' && (
            <g opacity="0.85">
              {/* Merged PR Arch / Horizon Bridge */}
              <path d="M420,665 Q720,540 1020,665" fill="none" stroke={p.accent} strokeWidth="3" opacity="0.5" />
              <circle cx="720" cy="602" r="7" fill={p.accent} />
            </g>
          )}
        </svg>
      </div>

      {/* Layer 4: Dark Foreground Silhouettes */}
      <div className="parallax-layer" style={{ transform: `translate3d(0, ${fgY}px, 0)` }}>
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path
            d="M0,770 C210,725 380,795 620,760 C870,720 1140,785 1440,745 L1440,900 L0,900 Z"
            fill={p.foreground}
          />
          {/* Left & Right Silhouette Trees / Peaks */}
          <polygon points="55,785 92,665 130,785" fill={p.foreground} />
          <polygon points="115,790 148,690 182,790" fill={p.foreground} />
          <polygon points="1260,780 1295,675 1330,780" fill={p.foreground} />
          <polygon points="1315,785 1358,655 1400,785" fill={p.foreground} />
        </svg>
      </div>

      <div className="chapter-vignette" />
    </div>
  );
}
