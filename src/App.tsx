import { useEffect, useRef, useState } from 'react'
import content from './data/content.json'
import brandFlower from './assets/generated/brand-hibiscus.webp'
import heroJourney from './assets/generated/hero-journey-v2.webp'
import { ArrowUpRightIcon } from './components/icons'
import { BoardingPass } from './components/BoardingPass'
import { AboutSection } from './components/AboutSection'
import { JourneySection } from './components/JourneySection'
import { VisionSection } from './components/VisionSection'
import { CommunitySection } from './components/CommunitySection'
import { FestivalSection } from './components/FestivalSection'
import { FooterSection } from './components/FooterSection'
import { ActionModal, type Action, type ActionModalAction } from './components/ActionModal'
import { WeaveRibbon } from './components/WeaveRibbon'
import { useScrollReveal } from './hooks/useScrollReveal'

const navItems = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Journey', '#journey'],
  ['Vision', '#vision'],
  ['People', '#community'],
  ['Festival', '#festival'],
  ['Contact', '#contact'],
] as const

const TRACKED_SECTIONS = ['about', 'journey', 'vision', 'community', 'festival', 'contact']

function SongketDivider() {
  return <div className="songket-divider" aria-hidden="true" />
}

function renderHeroTagline(tagline: string) {
  const commaIdx = tagline.indexOf(', ')
  if (commaIdx === -1) return tagline
  const firstLine = tagline.slice(0, commaIdx + 1)
  const secondLine = tagline.slice(commaIdx + 1)
  return (
    <>
      <span className="hero__title-line">{firstLine}</span>
      <span className="hero__title-line">{secondLine}</span>
    </>
  )
}

function App() {
  const shellRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('top')
  const [modalAction, setModalAction] = useState<ActionModalAction>(null)
  const [toast, setToast] = useState('')

  useScrollReveal(shellRef)

  useEffect(() => {
    let rafId = 0

    const updateScrollUi = () => {
      rafId = 0
      const y = window.scrollY
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const ratio = Math.min(1, Math.max(0, y / maxScroll))

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`
      }

      setScrolled((prev) => (prev !== (y > 48) ? y > 48 : prev))
      setShowBackToTop((prev) => (prev !== (y > 540) ? y > 540 : prev))
      if (y < 140) {
        setActiveSection('top')
      }
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollUi)
      }
    }

    updateScrollUi()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 140) {
          setActiveSection('top')
          return
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target.id) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-28% 0px -54% 0px', threshold: [0.05, 0.25, 0.5] },
    )

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    // Tapping anywhere outside the open menu (and its toggle button) closes it
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (navRef.current?.contains(target) || menuButtonRef.current?.contains(target)) return
      setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 4200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const openActionModal = (nextAction: Action) => {
    setModalAction(nextAction)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell" id="top" ref={shellRef}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress__bar" ref={progressBarRef} />
      </div>

      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <a className="brand" href="#top" onClick={closeMenu} aria-label={`${content.about.name} ’26 home`}>
          <img
            className="brand__mark"
            src={brandFlower}
            alt=""
            width={48}
            height={48}
            decoding="async"
          />
          <span>
            {content.about.name} <em>’26</em>
          </span>
        </a>

        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span /> <span />
        </button>

        <nav ref={navRef} className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`} id="site-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => {
            const id = href.slice(1)
            return (
              <a
                key={href}
                href={href}
                className={activeSection === id ? 'is-active' : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            )
          })}
          <a className="nav-cta" href="#join" onClick={closeMenu}>
            Get involved <span>→</span>
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow eyebrow--gold">{content.about.full_name}</p>
            <h1 id="hero-title">{renderHeroTagline(content.about.tagline)}</h1>
            <p className="hero__summary">{content.about.summary}</p>
            <div className="hero__actions">
              <a className="button button--gold" href={content.about.hero_cta_primary.href}>
                {content.about.hero_cta_primary.label} <ArrowUpRightIcon />
              </a>
              <button
                className="button button--ghost"
                type="button"
                onClick={() => openActionModal('join')}
              >
                {content.about.hero_cta_secondary.label}
              </button>
            </div>
          </div>
          <img
            className="hero__journey"
            src={heroJourney}
            alt="A Wau Bulan joins a gold flight path from Kuala Lumpur to London"
            width={1440}
            height={480}
            fetchPriority="high"
            decoding="async"
          />
          <a className="hero__scroll" href="#about">
            <span>Scroll to explore</span>
            <i aria-hidden="true">↓</i>
          </a>
        </section>

        <SongketDivider />

        <section className="showcase" aria-labelledby="showcase-title">
          <div className="showcase__inner">
            <div className="showcase__heading" data-reveal="fade-up">
              <p className="eyebrow">Our Rantau</p>
              <h2 id="showcase-title">Community</h2>
            </div>
            <div className="showcase__stage">
              <WeaveRibbon />
              <div className="showcase__cards">
                <article className="showcase-card showcase-card--songket" data-reveal="fade-up" data-delay="0">
                  <div>
                    <h3>Culture</h3>
                    <i />
                  </div>
                  <p>Share, celebrate and keep our Malaysian roots alive in the UK.</p>
                </article>
                <article className="showcase-card showcase-card--wood" data-reveal="fade-up" data-delay="1">
                  <div>
                    <h3>People</h3>
                    <i />
                  </div>
                  <p>A welcoming home for Malaysians from all walks of life.</p>
                </article>
                <article className="showcase-card showcase-card--batik" data-reveal="fade-up" data-delay="2">
                  <div>
                    <h3>Opportunity</h3>
                    <i />
                  </div>
                  <p>Connect, collaborate and grow together in the UK.</p>
                </article>
              </div>
            </div>
            <BoardingPass />
          </div>
        </section>

        <AboutSection />

        <JourneySection />

        <VisionSection />

        <CommunitySection onAction={openActionModal} />

        <SongketDivider />

        <FestivalSection onAction={openActionModal} />
      </main>

      <FooterSection onNotice={setToast} />

      <a
        href="#top"
        className={`back-to-top ${showBackToTop && !modalAction ? 'is-visible' : ''}`}
        aria-label="Back to top"
      >
        <span aria-hidden="true">↑</span>
        <span>Top</span>
      </a>

      <ActionModal
        action={modalAction}
        onClose={() => setModalAction(null)}
        onConfirmNotice={setToast}
      />

      {toast && (
        <div
          className={`toast ${showBackToTop && !modalAction ? 'toast--above-top' : ''}`}
          role="status"
          aria-live="polite"
        >
          <span>✦</span>
          <p>{toast}</p>
          <button type="button" onClick={() => setToast('')} aria-label="Dismiss message">
            ×
          </button>
        </div>
      )}
    </div>
  )
}

export default App
