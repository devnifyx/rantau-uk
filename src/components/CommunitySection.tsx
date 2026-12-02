import content from '../data/content.json'
import songketSwatch from '../assets/generated/songket-navy-gold.webp'
import songketPanel from '../assets/generated/songket-panel.webp'
import aboutHibiscus from '../assets/generated/about-hibiscus.webp'
import brandHibiscus from '../assets/generated/brand-hibiscus.webp'
import londonSkylineSilhouette from '../assets/generated/about-skyline-london.webp'
import { MapPinIcon } from './AboutIcons'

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
            const variant = index % 4
            const initials = member.name
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')

            return (
              <article
                className="committee-card"
                data-reveal="fade-up"
                data-delay={String(variant)}
                key={member.name}
              >
                <div className={`portrait portrait--${variant}`} aria-hidden="true">
                  {variant === 2 ? (
                    <img className="portrait__hibiscus" src={brandHibiscus} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <div
                      className="portrait__songket"
                      style={{ backgroundImage: `url(${variant === 1 ? songketPanel : songketSwatch})` }}
                    />
                  )}
                  <span>{initials}</span>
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

        <div className="get-involved" id="join" data-reveal="fade-up">
          <div
            className="get-involved__songket"
            style={{ backgroundImage: `url(${songketSwatch})` }}
            aria-hidden="true"
          />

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
                  <i aria-hidden="true">↗</i>
                </div>
                  <strong>{item.title}</strong>
                  <p>{item.body}</p>
                </button>
              )
            })}
          </div>

          <img className="get-involved__hibiscus" src={aboutHibiscus} alt="" loading="lazy" decoding="async" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
