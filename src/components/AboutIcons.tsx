function SongketRailTile() {
  return (
    <svg className="about__songket-tile" viewBox="0 0 72 100" fill="none">
      <path
        d="M0 0H54L68 12.5L54 25L68 37.5L54 50L68 62.5L54 75L68 87.5L54 100H0Z"
        fill="#0b1535"
      />
      <path
        d="M54 0L68 12.5L54 25L68 37.5L54 50L68 62.5L54 75L68 87.5L54 100"
        fill="none"
        stroke="#d7a43b"
        strokeWidth="1.4"
      />
      <line x1="8" y1="0" x2="8" y2="100" stroke="#d7a43b" strokeWidth="1.2" opacity=".8" />
      <line x1="48" y1="0" x2="48" y2="100" stroke="#d7a43b" strokeWidth="1.2" opacity=".8" />
      <line x1="12" y1="0" x2="12" y2="100" stroke="#d7a43b" strokeWidth=".6" strokeDasharray="3 3" opacity=".6" />
      <line x1="44" y1="0" x2="44" y2="100" stroke="#d7a43b" strokeWidth=".6" strokeDasharray="3 3" opacity=".6" />

      <polygon points="28,10 42,25 28,40 14,25" fill="none" stroke="#d7a43b" strokeWidth="1.2" />
      <polygon points="28,16 36,25 28,34 20,25" fill="#d7a43b" fillOpacity=".25" stroke="#d7a43b" strokeWidth=".8" />
      <circle cx="28" cy="25" r="2.2" fill="#f4d98d" />
      <path d="M28 19v12M22 25h12" stroke="#f4d98d" strokeWidth=".9" />

      <polygon points="28,60 42,75 28,90 14,75" fill="none" stroke="#d7a43b" strokeWidth="1.2" />
      <polygon points="28,66 36,75 28,84 20,75" fill="#d7a43b" fillOpacity=".25" stroke="#d7a43b" strokeWidth=".8" />
      <circle cx="28" cy="75" r="2.2" fill="#f4d98d" />
      <path d="M28 69v12M22 75h12" stroke="#f4d98d" strokeWidth=".9" />

      <circle cx="28" cy="50" r="3" fill="none" stroke="#d7a43b" strokeWidth="1" />
      <circle cx="28" cy="0" r="3" fill="none" stroke="#d7a43b" strokeWidth="1" />
      <circle cx="28" cy="100" r="3" fill="none" stroke="#d7a43b" strokeWidth="1" />

      <circle cx="57" cy="12.5" r="1.4" fill="#d7a43b" />
      <circle cx="57" cy="37.5" r="1.4" fill="#d7a43b" />
      <circle cx="57" cy="62.5" r="1.4" fill="#d7a43b" />
      <circle cx="57" cy="87.5" r="1.4" fill="#d7a43b" />
    </svg>
  )
}

export function SongketRailSvg() {
  return (
    <div className="about__songket-rail" aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => (
        <SongketRailTile key={index} />
      ))}
    </div>
  )
}

export function WauInlineMark() {
  return (
    <svg className="about__wau" viewBox="0 0 120 96" fill="none" aria-hidden="true">
      <g transform="rotate(-14 60 48)" stroke="#b57d26" strokeLinecap="round" strokeLinejoin="round">
        {/* Top pointed crown */}
        <path d="M60 8l5 12h-10l5-12Z" fill="#d7a43b" fillOpacity=".24" strokeWidth="1.4" />
        {/* Upper swept wings */}
        <path
          d="M60 18C42 22 22 30 10 47c15 7 32 5 50-4 18 9 35 11 50 4C98 30 78 22 60 18Z"
          fill="#d7a43b"
          fillOpacity=".15"
          strokeWidth="1.6"
        />
        {/* Lower moon body */}
        <path
          d="M60 18c-13 12-19 27-19 42 0 16 7 29 19 36 12-7 19-20 19-36 0-15-6-30-19-42Z"
          fill="#d7a43b"
          fillOpacity=".18"
          strokeWidth="1.6"
        />
        {/* Decorative internal filigree */}
        <path d="M60 18v78" strokeWidth="1.2" />
        <path d="M18 46c13 5 27 6 42 2 15 4 29 3 42-2" strokeWidth="1" opacity=".85" />
        <path d="M32 33c8 8 17 13 28 15 11-2 20-7 28-15" strokeWidth=".95" opacity=".75" />
        <path d="M46 61c5-5 10-7 14-7s9 2 14 7c-5 5-10 7-14 7s-9-2-14-7Z" strokeWidth=".95" opacity=".8" />
        <circle cx="60" cy="37" r="4" fill="#d7a43b" fillOpacity=".25" strokeWidth="1.1" />
        {/* Wingtip & tail tassels */}
        <path d="M12 48l-4 11m4-11l-1 12m97-12l4 11m-4-11l1 12" strokeWidth="1" opacity=".85" />
        <path d="M60 96c-6 4-13 6-19 6m19-6c6 4 13 6 19 6m-19-6c-2 5-5 8-9 10m9-10c2 5 5 8 9 10" strokeWidth="1.15" />
      </g>
    </svg>
  )
}

export function SongketCorner({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <g stroke="#d7a43b" strokeWidth="1" opacity=".38">
        <path d="M120 0L0 120M120 22L22 120M120 44L44 120M120 66L66 120" />
        <polygon points="88,16 104,32 88,48 72,32" fill="#d7a43b" fillOpacity=".16" />
        <polygon points="56,48 72,64 56,80 40,64" fill="#d7a43b" fillOpacity=".16" />
        <polygon points="24,80 40,96 24,112 8,96" fill="#d7a43b" fillOpacity=".16" />
        <polygon points="94,64 110,80 94,96 78,80" />
        <polygon points="64,94 80,110 64,126 48,110" />
        <circle cx="88" cy="32" r="2.2" fill="#d7a43b" />
        <circle cx="56" cy="64" r="2.2" fill="#d7a43b" />
        <circle cx="24" cy="96" r="2.2" fill="#d7a43b" />
      </g>
    </svg>
  )
}

export function HibiscusCrest() {
  return (
    <svg className="about__crest" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <g stroke="#d7a43b" strokeWidth="1.3">
        <path d="M12 2.5c2 2.5 2 5 0 7-2-2-2-4.5 0-7ZM12 14.5c2 2 2 4.5 0 7-2-2.5-2-5 0-7ZM2.5 12c2.5-2 5-2 7 0-2 2-4.5 2-7 0ZM14.5 12c2-2 4.5-2 7 0-2.5 2-5 2-7 0Z" fill="#d7a43b" fillOpacity=".28" />
        <path d="M5.3 5.3c2.5.4 4.2 2.1 4.6 4.6-2.5-.4-4.2-2.1-4.6-4.6ZM14.1 14.1c2.5.4 4.2 2.1 4.6 4.6-2.5-.4-4.2-2.1-4.6-4.6ZM18.7 5.3c-.4 2.5-2.1 4.2-4.6 4.6.4-2.5 2.1-4.2 4.6-4.6ZM9.9 14.1c-.4 2.5-2.1 4.2-4.6 4.6.4-2.5 2.1-4.2 4.6-4.6Z" fill="#d7a43b" fillOpacity=".2" />
      </g>
      <circle cx="12" cy="12" r="2" fill="#f4d98d" />
    </svg>
  )
}

export function MapPinIcon() {
  return (
    <svg className="about__pin" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 18s5.5-5.1 5.5-9.5a5.5 5.5 0 1 0-11 0C4.5 12.9 10 18 10 18Z"
        stroke="#d7a43b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="8.5" r="2" fill="#d7a43b" />
    </svg>
  )
}

export function FactIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg className="fact__icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="20" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 11.5h20M9.5 3.5v4M18.5 3.5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="9.5" cy="16" r="1.2" fill="currentColor" />
          <circle cx="14" cy="16" r="1.2" fill="currentColor" />
          <circle cx="18.5" cy="16" r="1.2" fill="currentColor" />
          <circle cx="9.5" cy="19.5" r="1.2" fill="currentColor" />
          <circle cx="14" cy="19.5" r="1.2" fill="currentColor" />
        </svg>
      )
    case 1:
      return (
        <svg className="fact__icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="9.5" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 21.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="7" cy="11.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M3 20.5c0-2.2 1.7-3.8 4-3.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="21" cy="11.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M25 20.5c0-2.2-1.7-3.8-4-3.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 2:
      return (
        <svg className="fact__icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M14 5 24 10l-10 5L4 10l10-5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="m4 14.5 10 5 10-5M4 19l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 3:
      return (
        <svg className="fact__icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="10.5" cy="9.5" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 21.5c0-3.2 2.7-5.3 6-5.3s6 2.1 6 5.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="18.5" cy="10.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18 16.5c2.8.3 5 2.1 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg className="fact__icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 23.2s-8.2-5-8.2-11.2A4.8 4.8 0 0 1 14 8.6a4.8 4.8 0 0 1 8.2 3.4c0 6.2-8.2 11.2-8.2 11.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )
  }
}

export function KlLondonSkyline() {
  return (
    <svg className="about__skyline" viewBox="0 0 1440 120" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
      {/* Subtle ground horizon */}
      <path d="M0 120V108l60-4 45 2 35-3 95 4 70 6h220l180-5 210 5h155l85-6 95 3 190 4V120Z" fill="#ede2cf" opacity=".65" />

      {/* KL Skyline (Left): Petronas Twin Towers & KL Tower */}
      <g fill="#dfd0b8" opacity=".88">
        <rect x="38" y="88" width="20" height="32" />
        <rect x="64" y="76" width="24" height="44" />
        {/* Petronas Towers */}
        <path d="M104 120V52l3-4V32l4-10 4 10v16l3 4v68h-14Z" />
        <path d="M132 120V52l3-4V32l4-10 4 10v16l3 4v68h-14Z" />
        {/* Skybridge */}
        <rect x="117" y="64" width="16" height="4" />
        {/* KL Tower */}
        <path d="M180 120v-44h-5l3-10h10l3 10h-5v44h-6Zm2-54V45h2v21h-2Z" />
        <rect x="206" y="82" width="22" height="38" />
        <rect x="234" y="92" width="28" height="28" />
      </g>

      {/* London Skyline (Right): Westminster, Big Ben & London Eye */}
      <g fill="#dfd0b8" opacity=".88">
        <rect x="1080" y="94" width="32" height="26" />
        {/* Palace of Westminster & Victoria Tower */}
        <path d="M1120 120V74l4-8 4 8v10h42V60l3-12 3 12v24h10v36h-66Z" />
        {/* Big Ben */}
        <path d="M1196 120V60l5-16 5 16v60h-10Z" />
        <circle cx="1201" cy="64" r="3" fill="#fffdf8" />
        {/* London Eye */}
        <circle cx="1272" cy="76" r="24" stroke="#dfd0b8" strokeWidth="2.5" fill="none" />
        <circle cx="1272" cy="76" r="19" stroke="#dfd0b8" strokeWidth="1" strokeDasharray="3 3" fill="none" />
        <path d="M1272 76l-14 44m14-44 14 44m-14-44V52m0 24v24m-24-24h48" stroke="#dfd0b8" strokeWidth="1.2" />
        <rect x="1312" y="84" width="26" height="36" />
        <path d="M1356 120V82c8-10 20-10 28 0v38h-28Z" />
        <rect x="1394" y="90" width="24" height="30" />
      </g>

      {/* Gold flight path connecting KL and London */}
      <path
        d="M205 92C440 48 610 82 720 64c125-20 260 28 455 10"
        stroke="#c9973b"
        strokeWidth="1.6"
        strokeDasharray="6 6"
        opacity=".62"
      />
      {/* Gold Airplane */}
      <g transform="translate(708 51) rotate(-8)">
        <path
          d="M22 10c0-.9-.8-1.5-1.7-1.5h-5.6L9.1 1H6.9l3 7.5H5.1L3.2 6H1.7l1 4-1 4h1.5l1.9-2.5h4.8l-3 7.5h2.2l5.6-7.5h5.6c.9 0 1.7-.6 1.7-1.5Z"
          fill="#c9973b"
        />
      </g>
    </svg>
  )
}
