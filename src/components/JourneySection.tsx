import content from '../data/content.json'
import songketSwatch from '../assets/generated/songket-navy-gold.webp'
import songketPanel from '../assets/generated/songket-panel.webp'
import aboutHibiscus from '../assets/generated/about-hibiscus.webp'
import londonSky from '../assets/generated/journey-london-sky.webp'
import klSky from '../assets/generated/journey-kl-sky.webp'
import img01Bloomsbury from '../assets/generated/journey-01-bloomsbury.webp'
import img02Wau from '../assets/generated/journey-02-wau.webp'
import img03Cities from '../assets/generated/journey-03-cities.webp'
import img04Welfare from '../assets/generated/journey-04-welfare.webp'
import img05Buddy from '../assets/generated/journey-05-buddy.webp'
import img06Online from '../assets/generated/journey-06-online.webp'
import img07Festival from '../assets/generated/journey-07-festival.webp'
import img08Community from '../assets/generated/journey-08-community.webp'

const milestoneImages: Record<number, { src: string; mode: 'sepia' | 'gold' }> = {
  0: { src: img01Bloomsbury, mode: 'sepia' },
  1: { src: img02Wau, mode: 'gold' },
  2: { src: img03Cities, mode: 'sepia' },
  3: { src: img04Welfare, mode: 'gold' },
  4: { src: img05Buddy, mode: 'sepia' },
  5: { src: img06Online, mode: 'gold' },
  6: { src: img07Festival, mode: 'sepia' },
  7: { src: img08Community, mode: 'gold' },
}

function JourneyCornerDrape({ position }: { position: 'tl' | 'br' }) {
  const isTopLeft = position === 'tl'
  const clipId = isTopLeft ? 'journey-drape-tl' : 'journey-drape-br'

  return (
    <svg
      className={`history__drape history__drape--${position}`}
      viewBox="0 0 320 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          {isTopLeft ? (
            <path d="M0 0H268C194 42 98 112 0 184V0Z" />
          ) : (
            <path d="M18 200C114 162 214 96 320 18V200H18Z" />
          )}
        </clipPath>
      </defs>

      <image
        href={songketPanel}
        x="0"
        y="0"
        width="320"
        height="200"
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />

      {isTopLeft ? (
        <>
          <path
            d="M268 0C194 42 98 112 0 184"
            stroke="#f4d98d"
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M248 0C178 40 88 104 0 170"
            stroke="#d7a43b"
            strokeWidth="1.2"
            strokeOpacity="0.82"
            fill="none"
          />
        </>
      ) : (
        <>
          <path
            d="M18 200C114 162 214 96 320 18"
            stroke="#f4d98d"
            strokeWidth="2.6"
            fill="none"
          />
          <path
            d="M42 200C130 164 222 104 320 34"
            stroke="#d7a43b"
            strokeWidth="1.2"
            strokeOpacity="0.82"
            fill="none"
          />
        </>
      )}
    </svg>
  )
}

export function JourneySection() {
  return (
    <section className="history section section--ink" id="journey" aria-labelledby="history-title">
      {/* Top-left songket drape */}
      <JourneyCornerDrape position="tl" />

      {/* Top-right cinematic London twilight skyline + flight arc */}
      <div className="history__sky" data-reveal="fade" aria-hidden="true">
        <img className="history__london" src={londonSky} alt="" loading="lazy" decoding="async" />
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

      {/* Bottom-left Kuala Lumpur twilight skyline + departing flight arc */}
      <div className="history__kl-sky" data-reveal="fade" aria-hidden="true">
        <img className="history__kl" src={klSky} alt="" loading="lazy" decoding="async" />
        <svg className="history__flight history__flight--kl" viewBox="0 0 920 360" fill="none">
          <path
            d="M 290 120 C 370 68, 470 42, 590 36"
            stroke="#f4d98d"
            strokeWidth="1.45"
            strokeDasharray="6 6"
            opacity=".68"
          />
          <g transform="translate(585 24) rotate(-6)">
            <path
              d="M22 10c0-.9-.8-1.5-1.7-1.5h-5.6L9.1 1H6.9l3 7.5H5.1L3.2 6H1.7l1 4-1 4h1.5l1.9-2.5h4.8l-3 7.5h2.2l5.6-7.5h5.6c.9 0 1.7-.6 1.7-1.5Z"
              fill="#f4d98d"
            />
          </g>
        </svg>
      </div>

      {/* Bottom-left crimson hibiscus & gold botanical foliage */}
      <div className="history__botanical" aria-hidden="true">
        <svg className="history__foliage" viewBox="0 0 220 260" fill="none">
          <defs>
            <linearGradient id="journey-leaf-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d7aa4c" />
              <stop offset="65%" stopColor="#8d7232" />
              <stop offset="100%" stopColor="#4f4824" />
            </linearGradient>
            <linearGradient id="journey-leaf-olive" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#5c6230" />
              <stop offset="100%" stopColor="#c99b3f" />
            </linearGradient>
          </defs>

          {/* Upper arching stem & pointed tropical leaves */}
          <path d="M44 232C40 162 46 92 64 24" stroke="#c89b3f" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M42 152C16 142 6 118 14 96c22 6 34 26 28 56Z" fill="url(#journey-leaf-olive)" stroke="#e4bc62" strokeWidth=".9" />
          <path d="M48 128c16-20 42-28 60-14-14 20-38 26-60 14Z" fill="url(#journey-leaf-gold)" stroke="#e4bc62" strokeWidth=".9" />
          <path d="M52 88C28 74 20 50 28 30c20 8 32 28 24 58Z" fill="url(#journey-leaf-gold)" stroke="#e4bc62" strokeWidth=".9" />
          <path d="M58 64c14-18 36-26 52-16-10 18-32 24-52 16Z" fill="url(#journey-leaf-olive)" stroke="#e4bc62" strokeWidth=".9" />
          <path d="M62 34c-6-14-2-24 6-30 8 10 8 22-6 30Z" fill="url(#journey-leaf-gold)" stroke="#e4bc62" strokeWidth=".9" />

          {/* Lower right-extending botanical sprig behind blossom */}
          <path d="M74 224c38-18 76-28 118-24" stroke="#c89b3f" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M118 206c14-18 36-24 56-16-12 18-34 24-56 16Z" fill="url(#journey-leaf-olive)" stroke="#e4bc62" strokeWidth=".9" />
          <path d="M142 204c18 2 34 10 46 20-16 8-34 2-46-20Z" fill="url(#journey-leaf-gold)" stroke="#e4bc62" strokeWidth=".9" />
          <path d="M98 226c22 8 44 12 66 8-14 14-42 12-66-8Z" fill="url(#journey-leaf-olive)" stroke="#e4bc62" strokeWidth=".9" />

          {/* Warm golden jasmine-style accent buds */}
          <g fill="#f4d98d">
            <circle cx="88" cy="144" r="5.2" />
            <circle cx="96" cy="136" r="4" fill="#d7a43b" />
            <circle cx="80" cy="136" r="3.6" fill="#fff2cb" />
            <circle cx="114" cy="160" r="4.8" />
            <circle cx="122" cy="153" r="3.2" fill="#e5b858" />
            <circle cx="106" cy="166" r="3.4" fill="#fff2cb" />
          </g>
        </svg>
        <img className="history__hibiscus" src={aboutHibiscus} alt="" loading="lazy" decoding="async" />
      </div>

      {/* Bottom-right songket drape */}
      <JourneyCornerDrape position="br" />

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
                    {art && (
                      <img
                        className={`timeline__art-img timeline__art-img--${art.mode}`}
                        src={art.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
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
