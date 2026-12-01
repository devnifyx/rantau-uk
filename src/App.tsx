import { useRef, useState } from 'react'
import content from './data/content.json'
import brandFlower from './assets/generated/brand-hibiscus.png'
import heroJourney from './assets/generated/hero-journey-v2.png'
import { BoardingPass } from './components/BoardingPass'
import { AboutSection } from './components/AboutSection'
import { JourneySection } from './components/JourneySection'
import { VisionSection } from './components/VisionSection'
import { CommunitySection } from './components/CommunitySection'
import { FestivalSection } from './components/FestivalSection'
import { FooterSection } from './components/FooterSection'
import { useScrollReveal } from './hooks/useScrollReveal'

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

function App() {
  const shellRef = useRef<HTMLDivElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [action, setAction] = useState<ActionName>(null)
  const [toast, setToast] = useState('')

  useScrollReveal(shellRef)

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
    <div className="site-shell" id="top" ref={shellRef}>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Rantau UK home">
          <img className="brand__mark" src={brandFlower} alt="" />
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
          <div className="hero__content">
            <p className="eyebrow eyebrow--gold">Malaysian Diaspora Network UK</p>
            <h1 id="hero-title">{content.about.tagline}</h1>
            <p className="hero__summary">{content.about.summary}</p>
            <div className="hero__actions">
              <a className="button button--gold" href={content.about.hero_cta_primary.href}> {content.about.hero_cta_primary.label} <span>↗</span></a>
              <button className="button button--ghost" type="button" onClick={() => showAction('join')}>{content.about.hero_cta_secondary.label}</button>
            </div>
          </div>
          <img
            className="hero__journey"
            src={heroJourney}
            alt="A Wau Bulan joins a gold flight path from Kuala Lumpur to London"
          />
          <a className="hero__scroll" href="#about"><span>Scroll to explore</span><i aria-hidden="true">↓</i></a>
        </section>

        <SongketDivider />

        <section className="showcase" aria-labelledby="showcase-title">
          <div className="showcase__inner">
            <div className="showcase__heading" data-reveal="fade-up">
              <p className="eyebrow">Our Rantau</p>
              <h2 id="showcase-title">Community</h2>
            </div>
            <div className="showcase__weave" data-reveal="weave" aria-hidden="true" />
            <div className="showcase__cards">
              <article className="showcase-card showcase-card--songket" data-reveal="fade-up" data-delay="0"><div><h3>Culture</h3><i /></div><p>Share, celebrate and keep our Malaysian roots alive in the UK.</p></article>
              <article className="showcase-card showcase-card--wood" data-reveal="fade-up" data-delay="1"><div><h3>People</h3><i /></div><p>A welcoming home for Malaysians from all walks of life.</p></article>
              <article className="showcase-card showcase-card--batik" data-reveal="fade-up" data-delay="2"><div><h3>Opportunity</h3><i /></div><p>Connect, collaborate and grow together in the UK.</p></article>
            </div>
            <BoardingPass />
          </div>
        </section>

        <AboutSection />

        <JourneySection />

        <VisionSection />

        <CommunitySection onAction={showAction} />

        <SongketDivider />

        <FestivalSection onAction={showAction} />
      </main>

      <FooterSection />

      {action && <div className="toast" role="status"><span>✦</span><p>{toast}</p><button type="button" onClick={() => setAction(null)} aria-label="Dismiss message">×</button></div>}
    </div>
  )
}

export default App
