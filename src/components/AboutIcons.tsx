import songketSwatch from '../assets/generated/songket-navy-gold.webp'
import aboutSkylineKl from '../assets/generated/about-skyline-kl.webp'
import aboutSkylineLondon from '../assets/generated/about-skyline-london.webp'

function SongketRailTile({ index }: { index: number }) {
  const patternId = `songket-rail-tex-${index}`

  return (
    <svg className="about__songket-tile" viewBox="0 0 72 100" fill="none">
      <defs>
        <pattern id={patternId} width="100" height="100" patternUnits="userSpaceOnUse">
          <image href={songketSwatch} x="-14" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice" />
        </pattern>
      </defs>

      {/* Woven navy-and-gold songket fill inside serrated pucuk rebung rail */}
      <path
        d="M0 0H54L68 12.5L54 25L68 37.5L54 50L68 62.5L54 75L68 87.5L54 100H0Z"
        fill={`url(#${patternId})`}
      />
      {/* Subtle deep-navy edge vignette & crisp gold border trim */}
      <path
        d="M0 0H54L68 12.5L54 25L68 37.5L54 50L68 62.5L54 75L68 87.5L54 100H0Z"
        fill="#0b1535"
        fillOpacity=".16"
      />
      <line x1="6" y1="0" x2="6" y2="100" stroke="#d7a43b" strokeWidth="1.2" opacity=".88" />
      <line x1="49" y1="0" x2="49" y2="100" stroke="#d7a43b" strokeWidth="1.2" opacity=".88" />
      <path
        d="M54 0L68 12.5L54 25L68 37.5L54 50L68 62.5L54 75L68 87.5L54 100"
        fill="none"
        stroke="#d7a43b"
        strokeWidth="1.45"
      />
      <circle cx="58" cy="12.5" r="1.4" fill="#f4d98d" />
      <circle cx="58" cy="37.5" r="1.4" fill="#f4d98d" />
      <circle cx="58" cy="62.5" r="1.4" fill="#f4d98d" />
      <circle cx="58" cy="87.5" r="1.4" fill="#f4d98d" />
    </svg>
  )
}

export function SongketRailSvg() {
  return (
    <div className="about__songket-rail" aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => (
        <SongketRailTile key={index} index={index} />
      ))}
    </div>
  )
}

export function SongketCorner({ className = '' }: { className?: string }) {
  return (
    <div className={`songket-corner ${className}`} aria-hidden="true">
      <div
        className="songket-corner__weave"
        style={{ backgroundImage: `url(${songketSwatch})` }}
      />
      <svg className="songket-corner__trim" viewBox="0 0 120 120" fill="none">
        <path d="M12 0L120 108" stroke="#d7a43b" strokeWidth="1.4" opacity=".82" />
        <path d="M18 0L120 102" stroke="#f4d98d" strokeWidth=".85" strokeDasharray="3 3" opacity=".62" />
        <path
          d="M12 0l2 7 7 2 2 7 7 2 2 7 7 2 2 7 7 2 2 7 7 2 2 7 7 2 2 7 7 2 2 7 7 2 2 7 7 2 2 7 7 2 2 7 7 2 2 7 7 2"
          stroke="#d7a43b"
          strokeWidth="1.05"
          opacity=".75"
        />
      </svg>
    </div>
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
    <div className="about__skyline" aria-hidden="true">
      <svg className="about__skyline-mist" viewBox="0 0 1440 160" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="skyline-mist-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#efe3ce" stopOpacity="0" />
            <stop offset="55%" stopColor="#efe3ce" stopOpacity=".45" />
            <stop offset="100%" stopColor="#eadcc4" stopOpacity=".75" />
          </linearGradient>
        </defs>
        <path d="M0 160V98c240-18 480 28 720 16 250-12 490-36 720-10v56H0Z" fill="url(#skyline-mist-grad)" />
      </svg>

      <img className="about__skyline-kl" src={aboutSkylineKl} alt="" />
      <img className="about__skyline-london" src={aboutSkylineLondon} alt="" />

      <svg className="about__skyline-flight" viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" fill="none">
        <path
          d="M 220 212 Q 720 126 1195 200"
          stroke="#c9973b"
          strokeWidth="1.75"
          strokeDasharray="6 6"
          opacity=".78"
        />
        <g transform="translate(708 158) rotate(-2)">
          <path
            d="M24 11c0-1-.8-1.6-1.8-1.6h-6L10.1 1.2H7.7l3.2 8.2H5.6L3.6 6.7H1.9l1.1 4.3-1.1 4.3h1.7l2-2.7h5.3l-3.2 8.2h2.4l6.1-8.2h6c1 0 1.8-.6 1.8-1.6Z"
            fill="#c9973b"
          />
        </g>
      </svg>
    </div>
  )
}
