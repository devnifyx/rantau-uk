import content from '../data/content.json'
import songketSwatch from '../assets/generated/songket-navy-gold.webp'
import songketPanel from '../assets/generated/songket-panel.webp'
import visionHibiscusSprig from '../assets/generated/vision-hibiscus-sprig.webp'
import brandHibiscus from '../assets/generated/brand-hibiscus.webp'
import londonSkylineSilhouette from '../assets/generated/about-skyline-london.webp'
import portraitHaris from '../assets/generated/committee-01-haris.webp'
import portraitMeiLing from '../assets/generated/committee-02-meiling.webp'
import portraitKavitha from '../assets/generated/committee-03-kavitha.webp'
import portraitAdam from '../assets/generated/committee-04-adam.webp'
import portraitDaniel from '../assets/generated/committee-06-daniel.webp'
import portraitArvin from '../assets/generated/committee-07-arvin.webp'
import portraitJessica from '../assets/generated/committee-08-jessica.webp'
import { ArrowUpRightIcon, MapPinIcon } from './AboutIcons'

const committeePortraits: Array<string | null> = [
  portraitHaris,
  portraitMeiLing,
  portraitKavitha,
  portraitAdam,
  null,
  portraitDaniel,
  portraitArvin,
  portraitJessica,
]

function HeritageMonogramSeal({ initials }: { initials: string }) {
  return (
    <div className="portrait__crest">
      <svg className="portrait__crest-ring" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="52" stroke="#d7a43b" strokeWidth="1" strokeDasharray="3 4" opacity=".68" />
        <circle cx="60" cy="60" r="44" stroke="#b9862c" strokeWidth="1.2" opacity=".55" />
        <path
          d="M60 12c2.5 4.2 2.5 8.2 0 11.2-2.5-3-2.5-7 0-11.2Zm0 84.8c2.5 3 2.5 7 0 11.2-2.5-4.2-2.5-8.2 0-11.2ZM12 60c4.2-2.5 8.2-2.5 11.2 0-3 2.5-7 2.5-11.2 0Zm84.8 0c3-2.5 7-2.5 11.2 0-4.2 2.5-8.2 2.5-11.2 0Z"
          fill="#d7a43b"
          opacity=".65"
        />
      </svg>
      <span className="portrait__initials">{initials}</span>
    </div>
  )
}

type ActionName = 'tickets' | 'volunteer' | 'stall' | 'join' | 'affiliate' | 'partner'

function InvolvedIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg className="involved-card__icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M4.5 13.5 9.2 9l4.3 3.3 4.8-3.3 5.2 4.5-4.5 5.2c-1 .9-2.4.9-3.4 0l-1.6-1.4-1.6 1.4c-1 .9-2.4.9-3.4 0l-4.5-5.2Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path d="M10.5 13.8 14 16.8l3.5-3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      )
    case 1:
      return (
        <svg className="involved-card__icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="9.5" r="2.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 21c0-2.8 2.2-4.6 5-4.6s5 1.8 5 4.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="7.2" cy="11.5" r="2" stroke="currentColor" strokeWidth="1.35" />
          <path d="M3.8 20c0-2 1.5-3.4 3.4-3.4" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <circle cx="20.8" cy="11.5" r="2" stroke="currentColor" strokeWidth="1.35" />
          <path d="M24.2 20c0-2-1.5-3.4-3.4-3.4" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      )
    case 2:
      return (
        <svg className="involved-card__icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="7.5" r="2.6" stroke="currentColor" strokeWidth="1.45" />
          <circle cx="7.5" cy="19.5" r="2.6" stroke="currentColor" strokeWidth="1.45" />
          <circle cx="20.5" cy="19.5" r="2.6" stroke="currentColor" strokeWidth="1.45" />
          <path d="M12.7 9.8 8.8 17.2M15.3 9.8l3.9 7.4M10.1 19.5h7.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg className="involved-card__icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="5" y="11" width="18" height="3.5" rx="1" stroke="currentColor" strokeWidth="1.45" />
          <path d="M7 14.5v7.5h14v-7.5M14 11v11" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
          <path d="M14 11c-2.8 0-4.2-1.6-3.8-3.4.4-1.6 2.6-1.8 3.8 1 1.2-2.8 3.4-2.6 3.8-1 .4 1.8-1 3.4-3.8 3.4Z" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      )
  }
}

export function CommunitySection({ onAction }: { onAction: (action: ActionName) => void }) {
  return (
    <section className="community section section--woven" id="community" aria-labelledby="community-title">
      <div
        className="community__songket-bg"
        style={{ backgroundImage: `url(${songketSwatch})` }}
        aria-hidden="true"
      />

      <div className="section-wrap community__wrap">
        <div className="community__intro" data-reveal="fade-up">
          <p className="eyebrow">04 — Our people</p>
          <div className="community__title-row">
            <h2 id="community-title">The people who keep the lights on.</h2>
            <svg className="community__flourish" viewBox="0 0 120 14" fill="none" aria-hidden="true">
              <path d="M2 10Q58 2 118 6" stroke="#d7a43b" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
          <p className="community__sub">
            {content.committee.intro} <strong>Term {content.committee.term}.</strong>
          </p>
        </div>

        <div className="committee-grid">
          {content.committee.members.map((member, index) => {
            const delay = index % 4
            const portraitSrc = committeePortraits[index] ?? null
            const initials = member.name
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')

            return (
              <article
                className="committee-card"
                data-reveal="fade-up"
                data-delay={String(delay)}
                key={member.name}
              >
                <div className={`portrait ${portraitSrc ? '' : 'portrait--emblem'}`} aria-hidden="true">
                  {portraitSrc ? (
                    <img
                      className="portrait__photo"
                      src={portraitSrc}
                      alt=""
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <HeritageMonogramSeal initials={initials} />
                  )}
                </div>

                <div className="committee-card__body">
                  <p className="committee-card__role">{member.role}</p>
                  <h3>{member.name}</h3>
                  <p className="committee-card__place">
                    <MapPinIcon />
                    <span>{member.hometown}</span>
                    <em>→</em>
                    <span>{member.uk_base}</span>
                  </p>
                  <p className="committee-card__bio">{member.bio}</p>
                  <blockquote>“{member.quote}”</blockquote>
                </div>
              </article>
            )
          })}
        </div>

        <div className="voices">
          {content.optional_extras.testimonials.map((testimonial, index) => (
            <blockquote
              className={`voice-card ${index === 0 ? 'voice-card--navy' : 'voice-card--terra'}`}
              data-reveal="fade-up"
              data-delay={String(index)}
              key={testimonial.name}
            >
              <div
                className="voice-card__songket"
                style={{ backgroundImage: `url(${index === 0 ? songketSwatch : songketPanel})` }}
                aria-hidden="true"
              />

              {index === 0 ? (
                <img
                  className="voice-card__skyline"
                  src={londonSkylineSilhouette}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                />
              ) : (
                <img
                  className="voice-card__hibiscus"
                  src={brandHibiscus}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                />
              )}

              <div className="voice-card__content">
                <p>“{testimonial.quote}”</p>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.context}</span>
                </footer>
              </div>
            </blockquote>
          ))}
        </div>

        <div className="get-involved-stage" id="join" data-reveal="fade-up">
          <div className="get-involved">
            <svg
              className="get-involved__songket"
              viewBox="0 0 220 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="get-involved-songket-clip">
                  <path d="M0 120V30C48 48 106 80 184 120H0Z" />
                </clipPath>
                <linearGradient id="get-involved-songket-shade" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#091331" stopOpacity=".12" />
                  <stop offset="100%" stopColor="#091331" stopOpacity=".46" />
                </linearGradient>
              </defs>
              <g clipPath="url(#get-involved-songket-clip)">
                <image
                  href={songketPanel}
                  x="-12"
                  y="-12"
                  width="244"
                  height="144"
                  preserveAspectRatio="xMidYMid slice"
                />
                <rect width="220" height="120" fill="url(#get-involved-songket-shade)" />
              </g>
              <path
                d="M0 30C48 48 106 80 184 120"
                stroke="#e4bc62"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity=".88"
              />
            </svg>

            <div className="get-involved__lead">
              <p className="get-involved__eyebrow">
                <span>Find your place</span>
                <i aria-hidden="true" />
              </p>
              <h2>There’s room for you in the Rantau.</h2>
              <svg className="get-involved__flourish" viewBox="0 0 140 14" fill="none" aria-hidden="true">
                <path d="M2 10Q68 2 138 6" stroke="#d7a43b" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </div>

            <div className="involved-grid">
              {content.optional_extras.get_involved.map((item, index) => {
                const actions: ActionName[] = ['join', 'volunteer', 'affiliate', 'partner']
                return (
                  <button
                    className="involved-card"
                    type="button"
                    onClick={() => onAction(actions[index] ?? 'join')}
                    key={item.title}
                  >
                  <div className="involved-card__top">
                    <InvolvedIcon index={index} />
                    <i>
                      <ArrowUpRightIcon />
                    </i>
                  </div>
                    <strong>{item.title}</strong>
                    <p>{item.body}</p>
                  </button>
                )
              })}
            </div>
          </div>

          <img className="get-involved__hibiscus" src={visionHibiscusSprig} width={426} height={640} alt="" loading="lazy" decoding="async" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
