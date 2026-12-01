import content from '../data/content.json'
import songketSwatch from '../assets/generated/songket-navy-gold.webp'
import aboutHibiscus from '../assets/generated/about-hibiscus.png'
import londonSky from '../assets/generated/journey-london-sky.webp'
import img01Bloomsbury from '../assets/generated/journey-01-bloomsbury.webp'
import img02Wau from '../assets/generated/journey-02-wau.webp'
import img03Cities from '../assets/generated/journey-03-cities.webp'
import img04Welfare from '../assets/generated/journey-04-welfare.webp'
import img05Buddy from '../assets/generated/journey-05-buddy.webp'
import img06Online from '../assets/generated/journey-06-online.webp'

function FestivalFieldSvg() {
  return (
    <svg
      className="timeline__art-svg timeline__art-svg--sepia"
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="park-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf0dc" stopOpacity="0" />
          <stop offset="65%" stopColor="#f2e2c2" stopOpacity=".55" />
          <stop offset="100%" stopColor="#e2cba2" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id="tent-roof-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#ead6b2" />
        </linearGradient>
        <linearGradient id="tent-roof-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dec7a0" />
          <stop offset="100%" stopColor="#c5a87c" />
        </linearGradient>
        <linearGradient id="banner-wash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c99352" />
          <stop offset="100%" stopColor="#8d5d2d" />
        </linearGradient>
        <pattern id="sepia-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="#6c4d2d" strokeWidth=".6" opacity=".28" />
        </pattern>
      </defs>

      {/* Sunlit park atmosphere */}
      <rect width="320" height="200" fill="url(#park-sky)" />

      {/* Distant misty park treeline */}
      <path
        d="M12 146c10-22 26-34 44-28 8-18 28-28 46-18 14-14 34-12 46 2 14-20 38-24 54-10 14-16 36-18 52-4 14-16 38-14 54 2 6 6 10 14 12 22v24H12v-12Z"
        fill="#d9c4a1"
        opacity=".52"
      />
      {/* Mid-ground leafy oaks */}
      <path
        d="M34 148c4-18 18-32 34-30 8-14 28-16 38-2 10-8 24-4 30 8v24H34Zm166 0c6-22 22-36 42-34 10-16 32-18 46-2 12-10 26-6 32 8v28H200Z"
        fill="#bfa379"
        opacity=".48"
      />
      <path
        d="M44 124c10-6 22-6 30 2m144-6c12-8 26-8 38 0m-14 10c10-6 24-6 34 2"
        stroke="#755634"
        strokeWidth=".8"
        opacity=".42"
      />

      {/* Sunlit grass field & soft cast shadows */}
      <path d="M0 148h320v52H0Z" fill="#e6d2b0" opacity=".68" />
      <ellipse cx="185" cy="176" rx="125" ry="11" fill="#b99b70" opacity=".32" />

      {/* Back-left festival marquee in 3/4 view */}
      <g stroke="#5a4024" strokeLinejoin="round">
        <polygon points="56,120 96,94 134,120" fill="url(#tent-roof-sun)" strokeWidth="1.15" />
        <polygon points="96,94 134,120 148,116 112,92" fill="url(#tent-roof-shade)" strokeWidth="1.05" />
        <polygon points="96,94 134,120 148,116 112,92" fill="url(#sepia-hatch)" stroke="none" />
        <path d="M62 120v29h68v-29" fill="#f6ead3" strokeWidth="1" />
        <path d="M130 120v29l15-4v-29" fill="#d9c29c" strokeWidth=".95" />
        <rect x="68" y="133" width="54" height="16" fill="#bda077" opacity=".45" stroke="none" />
        <line x1="96" y1="84" x2="96" y2="94" strokeWidth="1.1" />
        <polygon points="96,84 108,88 96,91" fill="#8b5e34" stroke="none" />
      </g>

      {/* Right foreground hero festival marquee + side stall */}
      <g stroke="#52381d" strokeLinejoin="round">
        <polygon points="182,118 228,87 272,118" fill="url(#tent-roof-sun)" strokeWidth="1.25" />
        <polygon points="228,87 272,118 292,113 248,84" fill="url(#tent-roof-shade)" strokeWidth="1.1" />
        <polygon points="228,87 272,118 292,113 248,84" fill="url(#sepia-hatch)" stroke="none" />
        <path d="M188 118v33h78v-33" fill="#faf0dc" strokeWidth="1.05" />
        <path d="M266 118v33l21-5v-33" fill="#d7be96" strokeWidth="1" />
        {/* Awning valance & dark interior stall */}
        <rect x="194" y="129" width="66" height="22" fill="#8b6944" opacity=".28" stroke="none" />
        <path d="M188 118h78v6c-6 2-12 0-16 0s-10 2-16 0-10 2-16 0-10 2-16 0-10 2-14 0v-6Z" fill="#e5cea8" strokeWidth=".85" />
        <line x1="228" y1="75" x2="228" y2="87" strokeWidth="1.2" />
        <polygon points="228,75 243,79 228,83" fill="#8b5e34" stroke="none" />

        {/* Far-right stall tent */}
        <polygon points="274,125 304,104 328,125" fill="url(#tent-roof-sun)" strokeWidth="1.05" />
        <path d="M278 125v26h44v-26" fill="#f3e3c7" strokeWidth=".95" />
      </g>

      {/* Festive bunting garland strung across the field */}
      <path d="M28 74Q154 114 316 64" stroke="#6c4d2d" strokeWidth=".9" opacity=".78" />
      <g fill="#9e6d3b" opacity=".78">
        <polygon points="56,82 66,85 59,94" />
        <polygon points="82,88 92,90 85,99" />
        <polygon points="108,92 118,93 112,102" />
        <polygon points="134,94 144,94 139,103" />
        <polygon points="164,93 174,92 169,101" />
        <polygon points="192,90 202,88 198,97" />
        <polygon points="220,85 230,82 226,91" />
        <polygon points="248,79 258,76 255,85" />
        <polygon points="276,72 286,69 283,78" />
      </g>

      {/* Tall fluttering festival feather banner (panji-panji) */}
      <line x1="154" y1="30" x2="154" y2="152" stroke="#4a3520" strokeWidth="1.6" />
      <path
        d="M154 32c15 3 24 14 22 34-2 18-10 34-22 40V32Z"
        fill="url(#banner-wash)"
        fillOpacity=".68"
        stroke="#4a3520"
        strokeWidth="1.05"
      />
      <path d="M154 44c10 4 16 10 18 18M154 62c11 4 16 10 17 17" stroke="#4a3520" strokeWidth=".7" opacity=".45" />

      {/* Background strolling visitors (lighter sepia atmospheric depth) */}
      <g fill="#8c6d49" opacity=".72">
        <path d="M84 152c0-5 3-8 6-8s6 3 6 8c2 1 3 4 3 10l-1 14h-16l-1-14c0-6 1-9 3-10Z" />
        <path d="M104 154c0-4 3-7 5-7s5 3 5 7c2 1 3 4 3 9l-1 13h-14l-1-13c0-5 1-8 3-9Z" />
        <path d="M168 151c0-5 3-8 6-8s6 3 6 8c3 2 4 5 4 11l-1 14h-18l-1-14c0-6 1-9 4-11Z" />
        <path d="M214 153c0-4 3-7 5-7s5 3 5 7c2 1 3 4 3 9l-1 14h-14l-1-14c0-5 1-8 3-9Z" />
        <path d="M254 152c0-5 3-8 6-8s6 3 6 8c2 1 3 4 3 10l-1 14h-16l-1-14c0-6 1-9 3-10Z" />
      </g>

      {/* Foreground natural festival crowd silhouettes (connected head, neck, shoulders, limbs, bags) */}
      <g fill="#4a3520">
        {/* Woman in tudung walking with friend (left) */}
        <path d="M116 144c0-4.5 3.2-7.5 6.5-7.5s6.5 3 6.5 7.5c0 2.2-.8 4.2-2 5.4 2.8 1.6 4.4 5 4.8 11.6l1 19h-5l-1-10-1 10h-6l-1-10-1.2 10h-4.6l.8-18c.4-6.8 1.6-10 4.4-11.6-1.2-1.2-2.2-3.2-2.2-5.4Z" />
        {/* Tall man beside her */}
        <path d="M135 141c0-4.2 3-7 6-7s6 2.8 6 7c0 2.2-1 3.8-2.2 4.8 3.2 1.2 5.2 4.8 5.6 11.2l1.2 23h-5.2l-1.4-12-1.4 12h-5l-1.2-12-1 12h-4.8l1-22c.4-6.6 2.2-10 5.4-11.2-1.2-1-2-2.6-2-4.8Z" />
        {/* Child holding parent's hand */}
        <path d="M155 154c0-3.2 2.4-5.4 4.8-5.4s4.8 2.2 4.8 5.4c0 1.6-.7 3-1.6 3.8 2.2 1 3.4 3.4 3.8 8l.6 14.2h-4l-.8-7.5-.8 7.5h-4l-.6-7.5-.6 7.5h-3.6l.6-14c.4-4.8 1.6-7.2 3.8-8-.9-.8-1.6-2.2-1.6-3.8Z" />
        {/* Center-right couple chatting by stall */}
        <path d="M185 142c0-4.2 3-7 6-7s6 2.8 6 7c0 2-1 3.8-2.2 4.8 3.4 1.2 5 4.8 5.4 11.4l1.2 21.8h-5l-1.4-11.5-1.2 11.5h-5l-1.2-11.5-1.2 11.5h-4.8l1-21.8c.4-6.6 2-10.2 5.4-11.4-1.2-1-2-2.8-2-4.8Z" />
        <path d="M204 145c0-4 2.8-6.8 5.8-6.8s5.8 2.8 5.8 6.8c0 2-.8 3.6-1.8 4.6 3 1.2 4.6 4.4 5 10.6l1 19.8h-4.8l-1.2-10.5-1.2 10.5h-4.6l-1-10.5-1 10.5h-4.4l.8-19.8c.4-6.2 2-9.4 4.8-10.6-1-1-1.8-2.6-1.8-4.6Z" />
        {/* Right-side visitors browsing food stalls */}
        <path d="M236 143c0-4.2 3-7 6-7s6 2.8 6 7c0 2-1 3.8-2.2 4.8 3.2 1.2 4.8 4.8 5.2 11.2l1 21h-5l-1.2-11-1.2 11h-4.8l-1-11-1 11h-4.6l.8-21c.4-6.4 2-10 5.2-11.2-1.2-1-2-2.8-2-4.8Z" />
        <path d="M276 144c0-4 2.8-6.8 5.8-6.8s5.8 2.8 5.8 6.8c0 2-.8 3.6-1.8 4.6 3 1.2 4.6 4.4 5 10.6l1 19.8h-4.8l-1.2-10.5-1.2 10.5h-4.6l-1-10.5-1 10.5h-4.4l.8-19.8c.4-6.2 2-9.4 4.8-10.6-1-1-1.8-2.6-1.8-4.6Z" />
      </g>
    </svg>
  )
}

function CommunityCrowdSvg() {
  return (
    <svg
      className="timeline__art-svg timeline__art-svg--gold"
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="crowd-stage-glow" cx="56%" cy="58%" r="58%">
          <stop offset="0%" stopColor="#fff4d1" stopOpacity=".82" />
          <stop offset="28%" stopColor="#f4d98d" stopOpacity=".58" />
          <stop offset="56%" stopColor="#c97e38" stopOpacity=".32" />
          <stop offset="85%" stopColor="#142352" stopOpacity=".08" />
          <stop offset="100%" stopColor="#0d193d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="crowd-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff4cf" />
          <stop offset="55%" stopColor="#d7a43b" />
          <stop offset="100%" stopColor="#6a4920" stopOpacity=".35" />
        </linearGradient>
        <linearGradient id="flag-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4d98d" stopOpacity=".9" />
          <stop offset="50%" stopColor="#d7a43b" stopOpacity=".72" />
          <stop offset="100%" stopColor="#ae573a" stopOpacity=".6" />
        </linearGradient>
        <filter id="gold-bloom" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Warm golden stage/dusk bloom behind crowd */}
      <rect width="320" height="200" fill="url(#crowd-stage-glow)" />

      {/* Crossing festoon string lights with glowing bokeh */}
      <path d="M18 40Q172 102 318 28" stroke="#d7a43b" strokeWidth="1.15" opacity=".82" />
      <path d="M48 64Q186 116 318 62" stroke="#f4d98d" strokeWidth=".95" opacity=".68" />
      <g className="timeline__bulbs" filter="url(#gold-bloom)">
        <circle cx="56" cy="54" r="3.4" fill="#fff3ca" />
        <circle cx="92" cy="66" r="3.8" fill="#f4d98d" />
        <circle cx="132" cy="73" r="3.5" fill="#fff3ca" />
        <circle cx="174" cy="74" r="4" fill="#fff3ca" />
        <circle cx="216" cy="70" r="3.6" fill="#f4d98d" />
        <circle cx="258" cy="58" r="4" fill="#fff3ca" />
        <circle cx="294" cy="42" r="3.6" fill="#f4d98d" />
        <circle cx="96" cy="81" r="2.8" fill="#f4d98d" />
        <circle cx="146" cy="91" r="3.1" fill="#fff3ca" />
        <circle cx="198" cy="93" r="3.1" fill="#f4d98d" />
        <circle cx="248" cy="84" r="2.8" fill="#fff3ca" />
      </g>
      <g fill="#d7a43b" opacity=".56">
        <polygon points="70,58 82,62 74,72" />
        <polygon points="108,69 120,71 113,81" />
        <polygon points="148,74 160,74 154,84" />
        <polygon points="190,72 202,71 196,81" />
        <polygon points="232,64 244,61 239,71" />
        <polygon points="272,51 284,46 280,57" />
      </g>

      {/* Waving Jalur-inspired diaspora banner held aloft */}
      <g>
        <path d="M126 154L96 86" stroke="#f4d98d" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M96 86c16-4 32 4 46-2l8 22c-14 6-30-2-46 2L96 86Z"
          fill="url(#flag-glow)"
          stroke="#fff2c9"
          strokeWidth=".95"
        />
        <path d="M98 92c15-3 30 3 44-1M100 98c15-3 30 3 44-1M102 104c15-3 30 3 44-1" stroke="#0d193d" strokeWidth="1.2" opacity=".42" />
        <rect x="96" y="86" width="16" height="11" fill="#0d193d" opacity=".68" />
        <circle cx="104" cy="91.5" r="2.6" fill="#fff3ca" />
      </g>

      {/* Right small festival pennant */}
      <path d="M242 152l14-56" stroke="#f4d98d" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M256 96l24 7-5 15-22-6 3-16Z" fill="#d7a43b" fillOpacity=".76" stroke="#fff2c9" strokeWidth=".85" />

      {/* Back row crowd silhouettes (soft dusky depth) */}
      <g fill="#12214b" stroke="#d7a43b" strokeWidth=".85" strokeOpacity=".55">
        <path d="M74 198l2-28c.4-8 4-13 9-14-1.5-1.5-2.4-3.8-2.4-6.2 0-4.8 3.6-8.4 8-8.4s8 3.6 8 8.4c0 2.4-.9 4.7-2.4 6.2 5 1 8.6 6 9 14l2 28H74Z" />
        <path d="M112 198l2-34c.5-9 4.5-14 10-15-1.8-1.6-2.8-4-2.8-6.6 0-5 3.8-8.8 8.5-8.8s8.5 3.8 8.5 8.8c0 2.6-1 5-2.8 6.6 5.5 1 9.5 6 10 15l2 34h-35.4Z" />
        <path d="M158 198l2-38c.6-9 4.8-14.5 10.5-15.5-1.8-1.6-2.8-4-2.8-6.8 0-5.2 4-9 8.8-9s8.8 3.8 8.8 9c0 2.8-1 5.2-2.8 6.8 5.7 1 9.9 6.5 10.5 15.5l2 38h-37Z" />
        <path d="M204 198l2-34c.5-9 4.5-14 10-15-1.8-1.6-2.8-4-2.8-6.6 0-5 3.8-8.8 8.5-8.8s8.5 3.8 8.5 8.8c0 2.6-1 5-2.8 6.6 5.5 1 9.5 6 10 15l2 34h-35.4Z" />
        <path d="M248 198l2-30c.4-8 4-13 9.2-14-1.6-1.5-2.5-3.8-2.5-6.2 0-4.8 3.6-8.4 8-8.4s8 3.6 8 8.4c0 2.4-.9 4.7-2.5 6.2 5.2 1 8.8 6 9.2 14l2 30H248Z" />
      </g>

      {/* Foreground hero cheering crowd silhouettes (continuous heads, shoulders, raised arms & hands with crisp gold rim-light) */}
      <g fill="#070d25" stroke="url(#crowd-rim)" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
        {/* Left friend raising right arm holding flag */}
        <path d="M88 200l3-36c.6-8 4.4-12.5 10-13.5l-9-18c-1.2-2.2 2.4-4 3.8-1.6l10.6 18.8c2-.4 3.4-.6 5-.6-1.8-1.8-2.8-4.2-2.8-7 0-5.4 4.2-9.6 9.4-9.6s9.4 4.2 9.4 9.6c0 2.8-1.2 5.2-3 7 6.4 1.2 10.8 6.6 11.4 15.8l2.2 35.1H88Z" />
        {/* Center cheering person raising BOTH arms joyfully */}
        <path d="M138 200l3-34-12-26c-1.4-2.8 2.4-4.8 4-2l12.4 22.8c2.2-.8 4.6-1.2 7-1.4-2-2-3.2-4.8-3.2-7.8 0-5.8 4.6-10.2 10.2-10.2s10.2 4.4 10.2 10.2c0 3-1.2 5.8-3.2 7.8 2.6.2 5 .6 7.2 1.4l13-24c1.6-2.8 5.4-.8 4 2l-12.6 27 3 34.6H138Z" />
        {/* Woman in hijab/tudung cheering & waving */}
        <path d="M186 200l2.6-35c.6-8.4 4.4-13.6 10.4-14.8-1.8-2.2-2.6-5.2-2.2-8.4.7-5.6 5-9.6 10.4-9.6s9.8 4 10.4 9.6c.4 3.2-.4 6.2-2.2 8.4 5.8 1.2 9.6 6.4 10.2 14.8l1.6-3.2 8.6-22.2c1.2-3 5.2-1.4 4 1.6l-10 26.8 2 32H186Z" />
        {/* Right-most person raising arm */}
        <path d="M234 200l2.5-34c.6-8.2 4.4-13 10.2-14.2-1.8-1.8-2.8-4.4-2.8-7.2 0-5.4 4.2-9.6 9.4-9.6s9.4 4.2 9.4 9.6c0 2.8-1 5.4-2.8 7.2 4.8 1 8.4 4.8 9.6 11.2l7-18.8c1-2.8 4.8-1.4 3.8 1.4l-8.4 23.6 2.1 30.8H234Z" />
      </g>
    </svg>
  )
}

const milestoneImages: Record<number, { src: string; mode: 'sepia' | 'gold' }> = {
  0: { src: img01Bloomsbury, mode: 'sepia' },
  1: { src: img02Wau, mode: 'gold' },
  2: { src: img03Cities, mode: 'sepia' },
  3: { src: img04Welfare, mode: 'gold' },
  4: { src: img05Buddy, mode: 'sepia' },
  5: { src: img06Online, mode: 'gold' },
}

export function JourneySection() {
  return (
    <section className="history section section--ink" id="journey" aria-labelledby="history-title">
      {/* Top-left songket drape */}
      <div className="history__drape history__drape--tl" aria-hidden="true">
        <div className="history__drape-weave" style={{ backgroundImage: `url(${songketSwatch})` }} />
      </div>

      {/* Top-right cinematic London twilight skyline + flight arc */}
      <div className="history__sky" data-reveal="fade" aria-hidden="true">
        <img className="history__london" src={londonSky} alt="" />
        <svg className="history__flight" viewBox="0 0 920 340" fill="none">
          <path
            d="M 160 250 C 280 210, 390 112, 575 82"
            stroke="#f4d98d"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity=".76"
          />
          <g transform="translate(570 68) rotate(10)">
            <path
              d="M22 10c0-.9-.8-1.5-1.7-1.5h-5.6L9.1 1H6.9l3 7.5H5.1L3.2 6H1.7l1 4-1 4h1.5l1.9-2.5h4.8l-3 7.5h2.2l5.6-7.5h5.6c.9 0 1.7-.6 1.7-1.5Z"
              fill="#f4d98d"
            />
          </g>
        </svg>
      </div>

      {/* Bottom-left crimson hibiscus & gold botanical foliage */}
      <div className="history__botanical" aria-hidden="true">
        <svg className="history__foliage" viewBox="0 0 180 240" fill="none">
          <g stroke="#d7a43b" strokeWidth="1.2" strokeLinecap="round" opacity=".82">
            <path d="M24 228C28 164 42 102 68 38" />
            <path d="M36 164c-16-8-26-22-24-38 16 4 28 16 24 38Z" fill="#d7a43b" fillOpacity=".24" />
            <path d="M44 134c18-10 34-8 44 6-14 10-30 10-44-6Z" fill="#d7a43b" fillOpacity=".24" />
            <path d="M54 96c-14-12-18-28-10-42 14 8 20 24 10 42Z" fill="#d7a43b" fillOpacity=".22" />
            <path d="M62 66c16-12 32-12 42-2-12 12-28 14-42 2Z" fill="#d7a43b" fillOpacity=".2" />
            <circle cx="96" cy="112" r="5" fill="#f4d98d" stroke="none" opacity=".9" />
            <circle cx="88" cy="100" r="3" fill="#d7a43b" stroke="none" opacity=".8" />
            <circle cx="110" cy="122" r="3.5" fill="#f4d98d" stroke="none" opacity=".85" />
          </g>
        </svg>
        <img className="history__hibiscus" src={aboutHibiscus} alt="" />
      </div>

      {/* Bottom-right songket drape */}
      <div className="history__drape history__drape--br" aria-hidden="true">
        <div className="history__drape-weave" style={{ backgroundImage: `url(${songketSwatch})` }} />
      </div>

      <div className="section-wrap history__wrap">
        <div className="history__intro" data-reveal="fade-up">
          <p className="eyebrow eyebrow--gold">02 — Our journey</p>
          <h2 id="history-title">
            From a kitchen table to a <em>nationwide network.</em>
          </h2>
          <p className="history__sub">{content.history.intro}</p>
          <span className="history__rule" aria-hidden="true" />
        </div>

        <ol className="timeline" data-reveal="spine">
          {content.history.milestones.map((milestone, index) => {
            const isEven = index % 2 === 1
            const art = milestoneImages[index]

            return (
              <li
                className={`timeline__item ${isEven ? 'timeline__item--navy' : 'timeline__item--cream'}`}
                data-reveal={isEven ? 'timeline-right' : 'timeline-left'}
                key={milestone.year}
              >
                <div className="timeline__year">
                  <span>{milestone.year}</span>
                </div>

                <article className="timeline__card">
                  {!isEven && (
                    <div
                      className="timeline__songket-strip"
                      style={{ backgroundImage: `url(${songketSwatch})` }}
                      aria-hidden="true"
                    />
                  )}

                  {isEven && (
                    <div
                      className="timeline__songket-corner"
                      style={{ backgroundImage: `url(${songketSwatch})` }}
                      aria-hidden="true"
                    />
                  )}

                  <div className="timeline__copy">
                    <span className="timeline__index">0{index + 1}</span>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.body}</p>
                  </div>

                  <div className="timeline__art" aria-hidden="true">
                    {art ? (
                      <img
                        className={`timeline__art-img timeline__art-img--${art.mode}`}
                        src={art.src}
                        alt=""
                      />
                    ) : index === 6 ? (
                      <FestivalFieldSvg />
                    ) : (
                      <CommunityCrowdSvg />
                    )}
                  </div>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
