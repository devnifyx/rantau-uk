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
                    {art && (
                      <img
                        className={`timeline__art-img timeline__art-img--${art.mode}`}
                        src={art.src}
                        alt=""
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
