import content from '../data/content.json'
import songketSwatch from '../assets/generated/songket-navy-gold.webp'
import songketPanel from '../assets/generated/songket-panel.webp'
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
