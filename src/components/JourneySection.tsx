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
    <svg className="timeline__art-svg timeline__art-svg--sepia" viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {/* Distant park treeline */}
      <path
        d="M18 148c14-18 28-24 44-16 12-16 32-18 46-4 14-12 34-8 44 6 16-14 36-10 48 4 14-18 36-20 52-4 14-12 30-10 44 4v26H18v-16Z"
        fill="#d5c09e"
        opacity=".45"
      />
      {/* Bunting string across park */}
      <path d="M22 62Q156 102 308 54" stroke="#7d5d38" strokeWidth="1" opacity=".7" />
      <g fill="#9b6e3e" opacity=".72">
        <polygon points="48,69 58,72 52,82" />
        <polygon points="74,75 84,77 78,87" />
        <polygon points="100,80 110,81 105,91" />
        <polygon points="128,83 138,83 133,93" />
        <polygon points="156,84 166,83 161,93" />
        <polygon points="184,82 194,80 190,90" />
        <polygon points="212,77 222,74 218,84" />
        <polygon points="240,71 250,68 247,78" />
        <polygon points="268,64 278,61 276,71" />
      </g>

      {/* Tall festival pennant banner */}
      <line x1="158" y1="36" x2="158" y2="152" stroke="#5a4024" strokeWidth="1.8" />
      <path d="M158 39c14 2 22 10 20 28-2 18-10 30-20 34V39Z" fill="#b68345" fillOpacity=".45" stroke="#5a4024" strokeWidth="1.2" />

      {/* Left marquee tent */}
      <path d="M44 128l42-28 42 28H44Z" fill="#efe0c2" stroke="#5a4024" strokeWidth="1.3" />
      <path d="M86 100v28M64 114l22-14 22 14" stroke="#7d5d38" strokeWidth=".9" opacity=".6" />
      <path d="M48 128v24h76v-24" fill="#f7ebd4" stroke="#5a4024" strokeWidth="1.1" />
      <line x1="86" y1="90" x2="86" y2="100" stroke="#5a4024" strokeWidth="1.2" />
      <polygon points="86,90 98,94 86,98" fill="#8b6337" />

      {/* Right main food marquee tents */}
      <path d="M188 126l46-32 46 32h-92Z" fill="#efe0c2" stroke="#5a4024" strokeWidth="1.3" />
      <path d="M234 94v32M210 110l24-16 24 16" stroke="#7d5d38" strokeWidth=".9" opacity=".6" />
      <path d="M194 126v26h80v-26" fill="#f7ebd4" stroke="#5a4024" strokeWidth="1.1" />
      <line x1="234" y1="84" x2="234" y2="94" stroke="#5a4024" strokeWidth="1.2" />
      <polygon points="234,84 248,88 234,92" fill="#8b6337" />

      <path d="M262 132l26-18 26 18h-52Z" fill="#ead8b6" stroke="#5a4024" strokeWidth="1.1" />
      <path d="M266 132v20h44v-20" fill="#f7ebd4" stroke="#5a4024" strokeWidth="1" />

      {/* Field ground & festival visitors */}
      <path d="M10 152h302v36H10z" fill="#e6d4b5" opacity=".48" />
      <g fill="#5a4024" opacity=".82">
        <circle cx="96" cy="144" r="4" />
        <path d="M90 150c2-2 10-2 12 0l2 22h-16l2-22Z" />
        <circle cx="112" cy="147" r="3.6" />
        <path d="M107 152c2-2 8-2 10 0l2 20h-14l2-20Z" />
        <circle cx="136" cy="145" r="4" />
        <path d="M130 151c2-2 10-2 12 0l3 21h-18l3-21Z" />
        <circle cx="176" cy="146" r="3.8" />
        <path d="M170 152c2-2 10-2 12 0l2 20h-16l2-20Z" />
        <circle cx="196" cy="143" r="4.2" />
        <path d="M189 149c3-2 11-2 14 0l2 23h-18l2-23Z" />
        <circle cx="222" cy="147" r="3.6" />
        <path d="M217 152c2-2 8-2 10 0l2 20h-14l2-20Z" />
        <circle cx="246" cy="145" r="4" />
        <path d="M240 151c2-2 10-2 12 0l2 21h-16l2-21Z" />
        <circle cx="272" cy="146" r="3.8" />
        <path d="M267 152c2-2 8-2 10 0l2 20h-14l2-20Z" />
      </g>
    </svg>
  )
}

function CommunityCrowdSvg() {
  return (
    <svg className="timeline__art-svg timeline__art-svg--gold" viewBox="0 0 320 200" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="crowd-glow" cx="55%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#f4d98d" stopOpacity=".42" />
          <stop offset="55%" stopColor="#d7a43b" stopOpacity=".14" />
          <stop offset="100%" stopColor="#0d193d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill="url(#crowd-glow)" />

      {/* Glowing festival string lights & bunting */}
      <path d="M20 44Q170 96 314 38" stroke="#d7a43b" strokeWidth="1.2" opacity=".75" />
      <path d="M36 74Q180 112 312 66" stroke="#f4d98d" strokeWidth=".95" opacity=".55" />
      <g fill="#f4d98d">
        <circle cx="64" cy="59" r="3.2" opacity=".85" />
        <circle cx="102" cy="68" r="3.6" opacity=".95" />
        <circle cx="144" cy="73" r="3.2" opacity=".85" />
        <circle cx="186" cy="73" r="3.8" />
        <circle cx="228" cy="68" r="3.4" opacity=".9" />
        <circle cx="270" cy="56" r="3.8" />
        <circle cx="96" cy="87" r="2.6" opacity=".8" />
        <circle cx="152" cy="94" r="2.8" opacity=".9" />
        <circle cx="210" cy="92" r="2.8" opacity=".85" />
        <circle cx="264" cy="82" r="2.6" opacity=".8" />
      </g>
      <g fill="#d7a43b" opacity=".55">
        <polygon points="78,63 90,66 83,76" />
        <polygon points="120,71 132,72 126,82" />
        <polygon points="162,74 174,74 168,84" />
        <polygon points="204,71 216,69 211,79" />
        <polygon points="246,62 258,59 254,69" />
      </g>

      {/* Waving flags & festive silhouettes */}
      <path d="M126 140l-14-48" stroke="#f4d98d" strokeWidth="1.5" />
      <path d="M112 92l24 4-4 14-20-4z" fill="#d7a43b" fillOpacity=".68" stroke="#f4d98d" strokeWidth=".9" />

      <path d="M236 138l12-46" stroke="#f4d98d" strokeWidth="1.5" />
      <path d="M248 92l22 6-5 13-21-5z" fill="#d7a43b" fillOpacity=".68" stroke="#f4d98d" strokeWidth=".9" />

      {/* Diverse cheering diaspora crowd with golden rim light */}
      <g fill="#091331" stroke="#d7a43b" strokeWidth="1.25">
        {/* Back row silhouettes */}
        <circle cx="94" cy="134" r="9" />
        <path d="M78 192c1-24 6-38 16-40 10 2 15 16 16 40" />
        <circle cx="136" cy="126" r="10" />
        <path d="M116 192c2-28 8-44 20-46l12-26 6 3-10 27c6 8 10 22 12 42" />
        <circle cx="182" cy="124" r="10.5" />
        <path d="M160 192c2-30 9-46 22-48 13 2 20 18 22 48" />
        <circle cx="228" cy="128" r="10" />
        <path d="M208 192c2-26 8-42 20-44 12 2 18 18 20 44" />
        <circle cx="272" cy="134" r="9.5" />
        <path d="M254 192c2-24 7-38 18-40 11 2 16 16 18 40" />
      </g>

      {/* Raised joyful hands in golden highlight */}
      <g stroke="#f4d98d" strokeWidth="1.6" strokeLinecap="round">
        <path d="M156 144l-10-26M206 142l12-28M256 146l8-24M114 148l-6-20" />
        <circle cx="146" cy="116" r="2.2" fill="#f4d98d" stroke="none" />
        <circle cx="218" cy="112" r="2.2" fill="#f4d98d" stroke="none" />
        <circle cx="264" cy="120" r="2.2" fill="#f4d98d" stroke="none" />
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
      <div className="history__sky" aria-hidden="true">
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
        <div className="history__intro">
          <p className="eyebrow eyebrow--gold">02 — Our journey</p>
          <h2 id="history-title">
            From a kitchen table to a <em>nationwide network.</em>
          </h2>
          <p className="history__sub">{content.history.intro}</p>
          <span className="history__rule" aria-hidden="true" />
        </div>

        <ol className="timeline">
          {content.history.milestones.map((milestone, index) => {
            const isEven = index % 2 === 1
            const art = milestoneImages[index]

            return (
              <li
                className={`timeline__item ${isEven ? 'timeline__item--navy' : 'timeline__item--cream'}`}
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
