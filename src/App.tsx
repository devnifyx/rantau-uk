import { useState } from 'react'
import content from './data/content.json'
import wauOrnamental from './assets/generated/wau-bulan-ornamental.webp'

type ActionName = 'tickets' | 'volunteer' | 'stall' | 'join' | null

const navItems = [
  ['Home', '#home'],
  ['Community', '#community'],
  ['Festival', '#festival'],
  ['About', '#about'],
] as const

function SongketDivider() {
  return <div className="songket-divider" aria-hidden="true" />
}

function WauMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`wau-mark ${className}`} viewBox="0 0 320 250" fill="none" aria-hidden="true">
      <path d="M158 30C121 43 81 64 57 108c31 11 66 8 101-11 35 19 70 22 101 11-24-44-64-65-101-78Z" fill="currentColor" opacity=".17" />
      <path d="M158 30c-31 28-45 62-45 98 0 38 14 71 45 96 31-25 45-58 45-96 0-36-14-70-45-98Z" fill="currentColor" opacity=".24" />
      <path d="M158 30C121 43 81 64 57 108c31 11 66 8 101-11 35 19 70 22 101 11-24-44-64-65-101-78Z" stroke="currentColor" strokeWidth="3" />
      <path d="M158 30c-31 28-45 62-45 98 0 38 14 71 45 96 31-25 45-58 45-96 0-36-14-70-45-98Z" stroke="currentColor" strokeWidth="3" />
      <path d="M58 108c25 16 56 23 100 19 44 4 75-3 101-19M84 83c18 22 42 36 74 45 32-9 56-23 74-45M113 128c16-8 31-12 45-12 14 0 29 4 45 12" stroke="currentColor" strokeWidth="2" opacity=".9" />
      <path d="M157 224c8 9 17 13 29 14m-29-14c-7 9-16 13-28 14m29-14c0 11 6 20 15 26m-15-26c0 11-6 20-15 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="158" cy="79" r="10" fill="currentColor" opacity=".82" />
      <path d="M146 79h24M158 67v24" stroke="#0B1033" strokeWidth="2" />
    </svg>
  )
}

function SectionIntro({ eyebrow, title, children, align = 'left' }: { eyebrow: string; title: string; children?: React.ReactNode; align?: 'left' | 'center' }) {
  return (
    <div className={`section-intro section-intro--${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <div className="section-intro__body">{children}</div>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDay, setActiveDay] = useState(0)
  const [action, setAction] = useState<ActionName>(null)
  const [toast, setToast] = useState('')

  const showAction = (nextAction: Exclude<ActionName, null>) => {
    const messages = {
      tickets: 'This is a demo ticket action — no booking or payment is collected.',
      volunteer: 'Thanks for your interest! This demo does not collect personal details.',
      stall: 'Stall applications are shown as a demo only — no data is collected.',
      join: 'Welcome, anak rantau. This demo join action stores no personal data.',
    }
    setAction(nextAction)
    setToast(messages[nextAction])
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell" id="top">
      <div className="demo-banner" role="note">
        <span>Demo content — fictional organisation</span>
        <span className="demo-banner__detail">WEB ’26 virtual hackathon</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Rantau UK home">
          <span className="brand__mark">✿</span>
          <span>Rantau UK <em>’26</em></span>
        </a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="sr-only">Toggle navigation</span>
          <span /> <span />
        </button>
        <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`} id="site-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#festival" onClick={closeMenu}>Get involved <span>→</span></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero__grain" aria-hidden="true" />
          <div className="hero__content">
            <p className="eyebrow eyebrow--gold">Malaysian Diaspora Network UK</p>
            <h1 id="hero-title">{content.about.tagline}</h1>
            <p className="hero__summary">{content.about.summary}</p>
            <div className="hero__actions">
              <a className="button button--gold" href={content.about.hero_cta_primary.href}> {content.about.hero_cta_primary.label} <span>↗</span></a>
              <button className="button button--ghost" type="button" onClick={() => showAction('join')}>{content.about.hero_cta_secondary.label}</button>
            </div>
          </div>
          <div className="hero__visual" aria-label="A flight path from Kuala Lumpur to London becomes the string of a Wau Bulan">
            <svg className="flight-path" viewBox="0 0 820 400" fill="none" aria-hidden="true">
              <path className="flight-path__line" d="M25 332C162 360 220 278 325 276c138-2 179-112 319-92 61 9 76-13 110-56" />
              <path className="flight-path__dot" d="M25 332h1" />
              <path className="flight-path__dot flight-path__dot--end" d="M755 128h1" />
              <path className="flight-path__plane" d="m399 263 22-10-17 16 5 13-8-10-12 8 9-12-7-10 8 5Z" fill="currentColor" />
            </svg>
            <div className="route-label route-label--kl"><strong>Kuala Lumpur</strong><span>departure</span></div>
            <div className="route-label route-label--london"><strong>London</strong><span>arrival</span></div>
            <img className="hero__wau hero__wau--image" src={wauOrnamental} alt="" />
          </div>
          <a className="hero__scroll" href="#about"><span>Scroll to explore</span><i aria-hidden="true">↓</i></a>
        </section>

        <SongketDivider />

        <section className="showcase" aria-labelledby="showcase-title">
          <div className="showcase__inner">
            <div className="showcase__heading">
              <p className="eyebrow">Our Rantau</p>
              <h2 id="showcase-title">Community</h2>
            </div>
            <div className="showcase__weave" aria-hidden="true" />
            <div className="showcase__cards">
              <article className="showcase-card showcase-card--songket"><div><h3>Culture</h3><i /></div><p>Share, celebrate and keep our Malaysian roots alive in the UK.</p></article>
              <article className="showcase-card showcase-card--wood"><div><h3>People</h3><i /></div><p>A welcoming home for Malaysians from all walks of life.</p></article>
              <article className="showcase-card showcase-card--batik"><div><h3>Opportunity</h3><i /></div><p>Connect, collaborate and grow together in the UK.</p></article>
            </div>
            <a className="boarding-pass" href="#festival" aria-label="Explore Festival Rantau 2027">
              <div className="boarding-pass__arrival"><span>Arrival</span><strong>You’ve arrived.</strong></div>
              <div className="boarding-pass__event"><span>Rantau UK ’26</span><strong>Festival</strong><small>Sat 12 — Sun 13 June 2027</small></div>
              <div className="boarding-pass__stub"><span>✈</span><b>||| |||</b></div>
            </a>
          </div>
        </section>

        <section className="about section section--cream" id="about" aria-labelledby="about-title">
          <div className="about__copy">
            <SectionIntro eyebrow="01 — A network with heart" title={content.about.name}>
              <p className="about__full-name">{content.about.full_name} <span>·</span> {content.about.full_name_malay} <span>·</span> {content.about.based_in}</p>
              <p className="lead">{content.about.name_meaning}</p>
              <p>{content.about.description}</p>
            </SectionIntro>
          </div>
          <aside className="about__chapters" aria-labelledby="chapters-title">
            <p className="eyebrow" id="chapters-title">Across the country</p>
            <h3>Seven chapters, one shared sense of home.</h3>
            <ul>{content.about.chapters.map((chapter) => <li key={chapter}><span>✦</span>{chapter}</li>)}</ul>
          </aside>
          <div className="fact-strip fact-strip--about" aria-label="Rantau UK key facts">
            {content.about.key_facts.map((fact) => <div className="fact" key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}
          </div>
        </section>

        <section className="history section section--ink" id="journey" aria-labelledby="history-title">
          <div className="section-wrap">
            <SectionIntro eyebrow="02 — Our journey" title="From a kitchen table to a nationwide network.">
              <p>{content.history.intro}</p>
            </SectionIntro>
            <ol className="timeline">
              {content.history.milestones.map((milestone, index) => (
                <li className="timeline__item" key={milestone.year}>
                  <div className="timeline__year">{milestone.year}</div>
                  <article>
                    <span className="timeline__index">0{index + 1}</span>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.body}</p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="vision section section--cream" id="vision" aria-labelledby="vision-title">
          <div className="section-wrap">
            <SectionIntro eyebrow="03 — What we stand for" title="A home away from home, made together." />
            <div className="vision__statements">
              <article><span>Vision</span><p>“{content.vision_mission.vision}”</p></article>
              <article><span>Mission</span><p>{content.vision_mission.mission}</p></article>
            </div>
            <div className="commitment-grid">
              {content.vision_mission.commitments.map((commitment, index) => <article className="commitment-card" key={commitment.title}><span className="commitment-card__number">0{index + 1}</span><h3>{commitment.title}</h3><p>{commitment.body}</p></article>)}
            </div>
            <div className="values">
              <p className="eyebrow">The values we carry</p>
              {content.vision_mission.values.map((value) => <div className="value" key={value.name}><h3>{value.name}</h3><p>{value.meaning}</p></div>)}
            </div>
          </div>
        </section>

        <section className="community section section--woven" id="community" aria-labelledby="community-title">
          <div className="section-wrap">
            <SectionIntro eyebrow="04 — Our people" title="The people who keep the lights on.">
              <p>{content.committee.intro} <strong>Term {content.committee.term}.</strong></p>
            </SectionIntro>
            <div className="committee-grid">
              {content.committee.members.map((member, index) => (
                <article className="committee-card" key={member.name}>
                  <div className={`portrait portrait--${index % 4}`} aria-hidden="true"><span>{member.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span></div>
                  <div className="committee-card__body">
                    <p className="committee-card__role">{member.role}</p>
                    <h3>{member.name}</h3>
                    <p className="committee-card__place">{member.hometown} <span>→</span> {member.uk_base}</p>
                    <p>{member.bio}</p>
                    <blockquote>“{member.quote}”</blockquote>
                  </div>
                </article>
              ))}
            </div>
            <div className="voices">
              {content.optional_extras.testimonials.map((testimonial) => <blockquote key={testimonial.name}><p>“{testimonial.quote}”</p><footer><strong>{testimonial.name}</strong><span>{testimonial.context}</span></footer></blockquote>)}
            </div>
            <div className="get-involved" id="join">
              <div><p className="eyebrow eyebrow--gold">Find your place</p><h2>There’s room for you in the Rantau.</h2></div>
              <div className="involved-grid">
                {content.optional_extras.get_involved.map((item, index) => <button className="involved-card" type="button" onClick={() => showAction(index === 0 ? 'join' : index === 1 ? 'volunteer' : 'stall')} key={item.title}><span>0{index + 1}</span><strong>{item.title}</strong><p>{item.body}</p><i>↗</i></button>)}
              </div>
            </div>
          </div>
        </section>

        <SongketDivider />

        <section className="festival section section--festival" id="festival" aria-labelledby="festival-title">
          <div className="section-wrap">
            <div className="festival__masthead">
              <div>
                <p className="eyebrow eyebrow--gold">{content.flagship_event.edition}</p>
                <h2 id="festival-title">{content.flagship_event.name}</h2>
                <p className="festival__tagline">{content.flagship_event.tagline}</p>
              </div>
              <div className="festival__date"><span>{content.flagship_event.dates.display}</span><strong>{content.flagship_event.hours}</strong><small>{content.flagship_event.dates.timezone}</small></div>
            </div>
            <p className="festival__description">{content.flagship_event.description}</p>
            <div className="festival__venue"><span>⌖</span><p><strong>{content.flagship_event.venue}</strong><small>Illustrated location — no real map used</small></p></div>
            <div className="fact-strip fact-strip--festival" aria-label="Last year at Festival Rantau">
              {content.flagship_event.last_year.map((fact) => <div className="fact" key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}
            </div>
            <div className="festival-highlights">
              {content.flagship_event.highlights.map((highlight, index) => <article key={highlight.title}><span>0{index + 1}</span><h3>{highlight.title}</h3><p>{highlight.body}</p></article>)}
            </div>
            <div className="festival__lower-grid">
              <div className="programme">
                <div className="programme__heading"><p className="eyebrow">Programme</p><h3>Two days, countless reasons to stay.</h3></div>
                <div className="programme__tabs" role="tablist" aria-label="Festival programme days">
                  {content.flagship_event.programme.map((day, index) => <button type="button" role="tab" aria-selected={activeDay === index} key={day.day} onClick={() => setActiveDay(index)}>{day.day}</button>)}
                </div>
                <ol className="programme__list">
                  {content.flagship_event.programme[activeDay].items.map((item) => <li key={`${item.time}-${item.title}`}><time>{item.time}</time><span>{item.title}</span></li>)}
                </ol>
              </div>
              <div className="tickets" id="tickets">
                <p className="eyebrow">Your pass</p><h3>Come for the taste of home.</h3>
                {content.flagship_event.tickets.map((ticket) => <div className="ticket" key={ticket.type}><span>{ticket.type}</span><strong>{ticket.price}</strong></div>)}
                <button type="button" className="button button--terracotta" onClick={() => showAction('tickets')}>{content.flagship_event.ctas[0].label} <span>↗</span></button>
              </div>
            </div>
            <div className="festival__actions">
              <button type="button" onClick={() => showAction('volunteer')}>{content.flagship_event.ctas[1].label} <span>→</span></button>
              <button type="button" onClick={() => showAction('stall')}>{content.flagship_event.ctas[2].label} <span>→</span></button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="site-footer__top">
          <div><p className="eyebrow eyebrow--gold">Arrival: home</p><h2>You’ve arrived.</h2><p>Wherever you began, there’s a place for you here.</p></div>
          <WauMark className="footer__wau" />
        </div>
        <div className="site-footer__info">
          <div><p className="eyebrow">Say hello</p><a href="#contact">{content.contact.email}</a><a href="#contact">{content.contact.festival_email}</a></div>
          <div><p className="eyebrow">Need a hand?</p><span>{content.contact.helpline}</span><span>{content.contact.address}</span></div>
          <div><p className="eyebrow">Find us</p><div className="social-links">{Object.entries(content.contact.social).filter(([key]) => key !== '_note').map(([network, handle]) => <a href="#" key={network}>{network}<span>{handle}</span></a>)}</div></div>
        </div>
        <div className="site-footer__bottom"><span>Demo content — fictional organisation</span><span>{content.footer.text}</span></div>
      </footer>

      {action && <div className="toast" role="status"><span>✦</span><p>{toast}</p><button type="button" onClick={() => setAction(null)} aria-label="Dismiss message">×</button></div>}
    </div>
  )
}

export default App
