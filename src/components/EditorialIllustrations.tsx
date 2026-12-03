export function HeroArchitecturalIllustration() {
  return (
    <svg
      viewBox="0 0 460 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      aria-hidden="true"
    >
      {/* Soft watercolor-like sage & ochre washes */}
      <ellipse cx="155" cy="185" rx="95" ry="72" fill="#5F7A61" opacity="0.11" />
      <ellipse cx="305" cy="165" rx="88" ry="68" fill="#C28B37" opacity="0.12" />
      <circle cx="230" cy="180" r="118" stroke="#1B2A41" strokeWidth="0.75" strokeDasharray="3 5" opacity="0.35" />

      {/* Architectural baseline & calibration ticks */}
      <line x1="36" y1="286" x2="424" y2="286" stroke="#1B2A41" strokeWidth="1" opacity="0.45" />
      <line x1="90" y1="280" x2="90" y2="292" stroke="#1B2A41" strokeWidth="1" opacity="0.45" />
      <line x1="230" y1="276" x2="230" y2="296" stroke="#C28B37" strokeWidth="1.2" />
      <line x1="370" y1="280" x2="370" y2="292" stroke="#1B2A41" strokeWidth="1" opacity="0.45" />

      {/* Left: Failing CI Branch Pillar */}
      <rect x="64" y="138" width="64" height="148" rx="4" stroke="#1B2A41" strokeWidth="1.25" />
      <line x1="78" y1="164" x2="114" y2="164" stroke="#1B2A41" strokeWidth="1" opacity="0.5" />
      <line x1="78" y1="180" x2="108" y2="180" stroke="#C28B37" strokeWidth="1.3" />
      <line x1="78" y1="196" x2="112" y2="196" stroke="#1B2A41" strokeWidth="1" opacity="0.5" />
      <circle cx="96" cy="116" r="14" stroke="#C28B37" strokeWidth="1.25" fill="#FAF6EE" />
      <path d="M91 111L101 121M101 111L91 121" stroke="#C28B37" strokeWidth="1.3" strokeLinecap="round" />

      {/* Center: Surgical Suture Arch & Isolated Sandbox Vessel */}
      <path
        d="M128 116 C 178 46, 282 46, 332 116"
        stroke="#5F7A61"
        strokeWidth="1.3"
        strokeDasharray="4 4"
      />
      <rect x="184" y="128" width="92" height="110" rx="46" stroke="#1B2A41" strokeWidth="1.25" fill="#FFFDF8" />
      <rect x="200" y="160" width="60" height="44" rx="4" stroke="#5F7A61" strokeWidth="1.15" />
      <line x1="210" y1="176" x2="250" y2="176" stroke="#5F7A61" strokeWidth="1.1" />
      <line x1="210" y1="188" x2="240" y2="188" stroke="#1B2A41" strokeWidth="1" opacity="0.5" />
      <circle cx="230" cy="80" r="4" fill="#C28B37" />

      {/* Right: Verified Draft PR Pillar */}
      <rect x="332" y="138" width="64" height="148" rx="4" stroke="#1B2A41" strokeWidth="1.25" />
      <line x1="346" y1="164" x2="382" y2="164" stroke="#5F7A61" strokeWidth="1.3" />
      <line x1="346" y1="180" x2="378" y2="180" stroke="#5F7A61" strokeWidth="1.3" />
      <line x1="346" y1="196" x2="380" y2="196" stroke="#1B2A41" strokeWidth="1" opacity="0.5" />
      <circle cx="364" cy="116" r="14" stroke="#5F7A61" strokeWidth="1.25" fill="#FAF6EE" />
      <path d="M358 116L362.5 120.5L371 111.5" stroke="#5F7A61" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Delicate botanical sprig */}
      <path d="M230 286 C230 264, 242 252, 254 244" stroke="#5F7A61" strokeWidth="1.1" />
      <path d="M242 258 C236 250, 238 242, 246 244" stroke="#5F7A61" strokeWidth="1" fill="#5F7A61" fillOpacity="0.12" />
    </svg>
  );
}

export function GuardrailCompassArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="22" fill="#5F7A61" opacity="0.1" />
      <circle cx="28" cy="28" r="18" stroke="#1B2A41" strokeWidth="1.2" />
      <circle cx="28" cy="28" r="12" stroke="#5F7A61" strokeWidth="1" strokeDasharray="2 3" />
      <polygon points="28,14 32,28 28,42 24,28" stroke="#C28B37" strokeWidth="1.2" fill="#FAF6EE" />
      <circle cx="28" cy="28" r="2" fill="#1B2A41" />
    </svg>
  );
}

export function SurgeonQuillArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <ellipse cx="28" cy="28" rx="22" ry="18" fill="#C28B37" opacity="0.12" />
      <path d="M14 42 L22 20 L38 12 L34 28 Z" stroke="#1B2A41" strokeWidth="1.2" fill="#FFFDF8" />
      <line x1="14" y1="42" x2="29" y2="27" stroke="#C28B37" strokeWidth="1.1" />
      <line x1="12" y1="45" x2="42" y2="45" stroke="#5F7A61" strokeWidth="1.2" />
    </svg>
  );
}

export function SandboxVesselArt() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="30" r="20" fill="#5F7A61" opacity="0.1" />
      <path d="M16 42 V24 A12 12 0 0 1 40 24 V42 Z" stroke="#1B2A41" strokeWidth="1.2" fill="#FFFDF8" />
      <line x1="12" y1="42" x2="44" y2="42" stroke="#1B2A41" strokeWidth="1.3" />
      <rect x="22" y="25" width="12" height="11" rx="2" stroke="#5F7A61" strokeWidth="1.1" />
      <circle cx="28" cy="10" r="2" stroke="#C28B37" strokeWidth="1.2" />
    </svg>
  );
}
