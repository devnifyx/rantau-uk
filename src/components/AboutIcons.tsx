import { useId } from 'react'
import songketSwatch from '../assets/generated/songket-navy-gold.webp'
import aboutSkylineKl from '../assets/generated/about-skyline-kl.webp'
import aboutSkylineLondon from '../assets/generated/about-skyline-london.webp'

const RAIL_TOOTH_STEP = 24
const RAIL_MAX_Y = 4800

function buildSerratedRailPaths() {
  const teeth: string[] = []
  for (let y = 0; y < RAIL_MAX_Y; y += RAIL_TOOTH_STEP) {
    const mid = y + RAIL_TOOTH_STEP / 2
    const next = y + RAIL_TOOTH_STEP
    teeth.push(`L67 ${mid} L54 ${next}`)
  }
  const edge = `M54 0 ${teeth.join(' ')}`
  const fill = `M0 0 H54 ${teeth.join(' ')} H0 Z`
  return { edge, fill }
}

const RAIL_PATHS = buildSerratedRailPaths()

export function ArrowUpRightIcon() {
  return (
    <svg
      className="icon-arrow-ur"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SongketRailSvg() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const weaveId = `${uid}-weave`
  const beadsId = `${uid}-beads`
  const shadeId = `${uid}-shade`

  return (
    <div className="about__songket-rail" aria-hidden="true">
      <svg
        className="about__songket-rail-svg"
        viewBox={`0 0 72 ${RAIL_MAX_Y}`}
        preserveAspectRatio="xMinYMin slice"
        fill="none"
      >
        <defs>
          <pattern id={weaveId} x="6" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill="#0c1538" />
            <path
              d="M12 0V24M0 12H24"
              stroke="#d7a43b"
              strokeWidth=".35"
              opacity=".08"
            />
            <path
              d="M12 0L24 12L12 24L0 12Z"
              stroke="#c99436"
              strokeWidth="1"
              opacity=".78"
            />
            <path
              d="M9.4 0L24 14.6M0 9.4L14.6 24M14.6 0L0 14.6M24 9.4L9.4 24"
              stroke="#9e7226"
              strokeWidth=".45"
              opacity=".56"
            />
            <path
              d="M12 6.8L13.3 10.7L17.2 12L13.3 13.3L12 17.2L10.7 13.3L6.8 12L10.7 10.7Z"
              fill="#d9ad54"
              opacity=".9"
            />
            <path
              d="M8.5 8.5L11.4 10.9L15.5 8.5L13.1 11.4L15.5 15.5L12.6 13.1L8.5 15.5L10.9 12.6Z"
              fill="#be8b32"
              opacity=".72"
            />
            <circle cx="12" cy="12" r="1.25" fill="#f4d98d" />
            <circle cx="0" cy="0" r="1.15" fill="#d7a43b" opacity=".82" />
            <circle cx="24" cy="0" r="1.15" fill="#d7a43b" opacity=".82" />
            <circle cx="0" cy="24" r="1.15" fill="#d7a43b" opacity=".82" />
            <circle cx="24" cy="24" r="1.15" fill="#d7a43b" opacity=".82" />
          </pattern>
          <pattern id={beadsId} width="72" height="24" patternUnits="userSpaceOnUse">
            <circle cx="58.5" cy="12" r="1.35" fill="#f4d98d" />
          </pattern>
          <linearGradient id={shadeId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#070e28" stopOpacity=".24" />
            <stop offset="55%" stopColor="#070e28" stopOpacity=".04" />
            <stop offset="100%" stopColor="#070e28" stopOpacity=".2" />
          </linearGradient>
        </defs>

        <path d={RAIL_PATHS.fill} fill="#0c1538" />
        <path d={RAIL_PATHS.fill} fill={`url(#${weaveId})`} />
        <path d={RAIL_PATHS.fill} fill={`url(#${shadeId})`} />
        <path d={RAIL_PATHS.fill} fill={`url(#${beadsId})`} />

        <line x1="6" y1="0" x2="6" y2={RAIL_MAX_Y} stroke="#d7a43b" strokeWidth="1.25" opacity=".92" />
        <line x1="49.5" y1="0" x2="49.5" y2={RAIL_MAX_Y} stroke="#d7a43b" strokeWidth="1.25" opacity=".92" />
        <path d={RAIL_PATHS.edge} stroke="#d7a43b" strokeWidth="1.45" strokeLinejoin="miter" />
      </svg>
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
