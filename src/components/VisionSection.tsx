import content from '../data/content.json'
import songketSwatch from '../assets/generated/songket-navy-gold.webp'
import songketTerracotta from '../assets/generated/songket-panel.webp'
import batikPanel from '../assets/generated/batik-panel.webp'
import visionHibiscusSprig from '../assets/generated/vision-hibiscus-sprig.webp'
import londonSky from '../assets/generated/journey-london-sky.webp'
import wauFiligree from '../assets/generated/vision-wau-filigree.webp'
import { HibiscusCrest, SongketCorner, SongketRailSvg } from './AboutIcons'
import { CommitmentGlyph } from './icons'

function CommitmentIcon({ index }: { index: number }) {
  return (
    <div className="commitment-card__medallion" aria-hidden="true">
      <svg className="commitment-card__frame" viewBox="0 0 64 64" fill="none">
        <path
          d="M32 3c4 8 8 10 16 10 0 8 2 12 10 16-8 4-10 8-10 16-8 0-12 2-16 10-4-8-8-10-16-10 0-8-2-12-10-16 8-4 10-8 10-16 8 0 12-2 16-10Z"
          fill="#fff6e5"
          stroke="#d7a43b"
          strokeWidth="1.4"
        />
        <path
          d="M32 8c3.2 6.2 6.4 8 12.6 8 0 6.2 1.8 9.4 8 12.6-6.2 3.2-8 6.4-8 12.6-6.2 0-9.4 1.8-12.6 8-3.2-6.2-6.4-8-12.6-8 0-6.2-1.8-9.4-8-12.6 6.2-3.2 8-6.4 8-12.6 6.2 0 9.4-1.8 12.6-8Z"
          stroke="#d7a43b"
          strokeWidth=".7"
          opacity=".55"
        />
      </svg>

      <CommitmentGlyph index={index} />
    </div>
  )
}

function VisionCornerSash({ position }: { position: 'bl' | 'br' }) {
  const isLeft = position === 'bl'
  const outerClipId = `vision-outer-${position}`
  const innerClipId = `vision-inner-${position}`

  return (
    <svg
      className={`vision__sash vision__sash--${position}`}
      viewBox="0 0 360 170"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={outerClipId}>
          {isLeft ? (
            <path d="M0 14C78 28 168 86 308 170H0V14Z" />
          ) : (
            <path d="M52 170C156 126 244 82 360 56V170H52Z" />
          )}
        </clipPath>
        <clipPath id={innerClipId}>
          {isLeft ? (
            <path d="M0 78C86 92 162 126 248 170H0V78Z" />
          ) : (
            <path d="M126 170C208 118 286 64 360 10V170H126Z" />
          )}
        </clipPath>
      </defs>

      {/* Outer warm crimson-terracotta batik silk fold */}
      <g clipPath={`url(#${outerClipId})`}>
        <rect x="0" y="0" width="360" height="170" fill="#9c4228" />
        <image
          href={batikPanel}
          x="-60"
          y="-20"
          width="460"
          height="240"
          preserveAspectRatio="xMaxYMid slice"
          opacity="0.92"
        />
      </g>

      {/* Inner navy-and-gold songket weave fold */}
      <g clipPath={`url(#${innerClipId})`}>
        <image
          href={songketTerracotta}
          x="0"
          y="-10"
          width="360"
          height="200"
          preserveAspectRatio="xMidYMid slice"
        />
      </g>

      {/* Gold piping along each silk crease */}
      {isLeft ? (
        <>
          <path d="M0 14C78 28 168 86 308 170" stroke="#e5b858" strokeWidth="2.2" fill="none" />
          <path d="M0 24C74 37 158 92 288 170" stroke="#f4d98d" strokeWidth="1" strokeOpacity="0.72" fill="none" />
          <path d="M0 78C86 92 162 126 248 170" stroke="#f4d98d" strokeWidth="2.4" fill="none" />
          <path d="M0 90C80 103 150 133 228 170" stroke="#d7a43b" strokeWidth="1.15" strokeOpacity="0.84" fill="none" />
        </>
      ) : (
        <>
          <path d="M52 170C156 126 244 82 360 56" stroke="#e5b858" strokeWidth="2.1" fill="none" />
          <path d="M72 170C166 130 250 88 360 64" stroke="#f4d98d" strokeWidth="1" strokeOpacity="0.7" fill="none" />
          <path d="M126 170C208 118 286 64 360 10" stroke="#f4d98d" strokeWidth="2.5" fill="none" />
          <path d="M146 170C220 122 292 72 360 22" stroke="#d7a43b" strokeWidth="1.2" strokeOpacity="0.86" fill="none" />
        </>
      )}
    </svg>
  )
}

export function VisionSection() {
  return (
    <section className="vision section section--cream" id="vision" aria-labelledby="vision-title">
      <div className="vision__sky-band" aria-hidden="true">
        <img className="vision__london" src={londonSky} alt="" loading="lazy" decoding="async" />
        <svg className="vision__flight" viewBox="0 0 900 280" fill="none">
          <path
            d="M 220 206 Q 385 186 525 84"
            stroke="#f4d98d"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity=".82"
          />
          <g transform="translate(521 68) rotate(-24)">
            <path
              d="M22 10c0-.9-.8-1.5-1.7-1.5h-5.6L9.1 1H6.9l3 7.5H5.1L3.2 6H1.7l1 4-1 4h1.5l1.9-2.5h4.8l-3 7.5h2.2l5.6-7.5h5.6c.9 0 1.7-.6 1.7-1.5Z"
              fill="#f4d98d"
            />
          </g>
        </svg>
      </div>

      <div className="vision__rail-wrap" aria-hidden="true">
        <SongketRailSvg />
      </div>

      <VisionCornerSash position="bl" />
      <VisionCornerSash position="br" />

      <div className="section-wrap vision__wrap">
        <div className="vision__intro" data-reveal="fade-up">
          <p className="vision__eyebrow">
            <span>03 — What we stand for</span>
            <span className="vision__eyebrow-rule" aria-hidden="true" />
          </p>
          <h2 id="vision-title">
            A home away from home, <em>made together.</em>
          </h2>
          <span className="vision__rule" aria-hidden="true" />
        </div>

        <div className="vision__statements-stage">
          <div className="vision__statements">
            <article className="vision__card vision__card--navy" data-reveal="fade-up" data-delay="0">
              <SongketCorner className="vision__card-corner vision__card-corner--br" />
              <div className="vision__label">
                <span>Vision</span>
                <i aria-hidden="true" />
              </div>
              <p>“{content.vision_mission.vision}”</p>
            </article>

            <article className="vision__card vision__card--cream" data-reveal="fade-up" data-delay="1">
              <div
                className="vision__mission-songket"
                style={{ backgroundImage: `url(${songketSwatch})` }}
                aria-hidden="true"
              />
              <div className="vision__label">
                <span>Mission</span>
                <i aria-hidden="true" />
              </div>
              <p>{content.vision_mission.mission}</p>
            </article>
          </div>

          <div className="vision__hibiscus-cluster" data-reveal="fade" aria-hidden="true">
            <img
              className="vision__hibiscus"
              src={visionHibiscusSprig}
              alt=""
              width={426}
              height={640}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="vision__wau-cluster" data-reveal="fade" aria-hidden="true">
            <img
              className="vision__wau"
              src={wauFiligree}
              alt=""
              width={420}
              height={443}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="commitment-grid" data-reveal="fade-up">
          {content.vision_mission.commitments.map((commitment, index) => (
            <article className="commitment-card" data-reveal="fade-up" data-delay={String(index)} key={commitment.title}>
              <div className="commitment-card__head">
                <CommitmentIcon index={index} />
                <div>
                  <span className="commitment-card__number">0{index + 1}</span>
                  <h3>{commitment.title}</h3>
                </div>
              </div>
              <p>{commitment.body}</p>
            </article>
          ))}
        </div>

        <div className="values" data-reveal="fade-up">
          <div className="values__label">
            <p className="eyebrow">The values we carry</p>
            <span aria-hidden="true" />
          </div>
          {content.vision_mission.values.map((value) => (
            <div className="value" key={value.name}>
              <div className="value__head">
                <HibiscusCrest />
                <h3>{value.name}</h3>
              </div>
              <p>{value.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
