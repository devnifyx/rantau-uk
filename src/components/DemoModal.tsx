import { useEffect, useState } from 'react'
import content from '../data/content.json'
import songketPanel from '../assets/generated/songket-panel.webp'

export type DemoModalAction =
  | 'tickets'
  | 'volunteer'
  | 'stall'
  | 'join'
  | 'affiliate'
  | 'partner'
  | null

interface DemoModalProps {
  action: DemoModalAction
  onClose: () => void
}

const MODAL_META: Record<
  Exclude<DemoModalAction, null>,
  { eyebrow: string; title: string; subtitle: string; optionsLabel: string; ctaLabel: string }
> = {
  tickets: {
    eyebrow: 'Festival Rantau 2027 — Demo Pass',
    title: 'Preview your festival pass.',
    subtitle: `${content.flagship_event.dates.display} · ${content.flagship_event.hours} (${content.flagship_event.dates.timezone})`,
    optionsLabel: 'Choose a pass tier (demo)',
    ctaLabel: 'Confirm demo pass preview',
  },
  join: {
    eyebrow: 'Membership — Free',
    title: 'Join Rantau UK as an anak rantau.',
    subtitle: 'Free for Malaysian students, families, and professionals across the UK.',
    optionsLabel: 'Pick your nearest chapter',
    ctaLabel: 'Simulate free sign-up',
  },
  volunteer: {
    eyebrow: 'Gotong-royong — Crew',
    title: 'Volunteer with the team.',
    subtitle: 'Lend a hand at Festival Rantau 2027, Arrival Buddy mentoring, or the helpline rota.',
    optionsLabel: 'Preferred festival / crew zone',
    ctaLabel: 'Register demo interest',
  },
  stall: {
    eyebrow: 'Jalan Makan & Pasar Malam',
    title: 'Apply for a festival stall.',
    subtitle: 'Join 58+ food, craft, and heritage stalls planned for Riverside Fields.',
    optionsLabel: 'Category you would showcase',
    ctaLabel: 'Submit demo stall preview',
  },
  affiliate: {
    eyebrow: '42 Associations & Growing',
    title: 'Affiliate your society or chapter.',
    subtitle: 'Connect your university Malaysian Society or regional community association.',
    optionsLabel: 'Select regional chapter',
    ctaLabel: 'Send demo affiliation check',
  },
  partner: {
    eyebrow: 'Community & Cultural Support',
    title: 'Partner with Rantau UK.',
    subtitle: 'Support community welfare programmes, youth schemes, or Festival Rantau 2027.',
    optionsLabel: 'Area of collaboration',
    ctaLabel: 'Preview partnership note',
  },
}

export function DemoModal({ action, onClose }: DemoModalProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [selectedDay, setSelectedDay] = useState(0)
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    setSelectedIndex(0)
    setSelectedDay(0)
    setConfirmed(false)
  }, [action])

  useEffect(() => {
    if (!action) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [action, onClose])

  if (!action) return null

  const meta = MODAL_META[action]

  const options: { label: string; detail?: string }[] =
    action === 'tickets'
      ? content.flagship_event.tickets.map((t) => ({ label: t.type, detail: t.price }))
      : action === 'join' || action === 'affiliate'
        ? content.about.chapters.map((chapter) => ({ label: chapter }))
        : action === 'volunteer'
          ? [
              ...content.flagship_event.highlights.slice(0, 3).map((h) => ({ label: h.title })),
              { label: 'Arrival Buddy / Welfare Desk' },
            ]
          : action === 'stall'
            ? [
                { label: 'Malaysian Street Food', detail: 'Jalan Makan' },
                { label: 'Artisan Batik, Songket & Crafts', detail: 'Pasar' },
                { label: 'Campus / Cultural Booth', detail: 'Community' },
              ]
            : [
                { label: 'Festival Rantau 2027 Sponsorship' },
                { label: 'Welfare Helpline & Hardship Fund' },
                { label: 'Rantau Talks & Careers Mentor' },
              ]

  const activeOption = options[selectedIndex] ?? options[0]
  const dayChoices = ['Saturday 12 June', 'Sunday 13 June', 'Weekend Pass (Both Days)']

  return (
    <div
      className="demo-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="demo-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
      >
        <div
          className="demo-modal__songket"
          style={{ backgroundImage: `url(${songketPanel})` }}
          aria-hidden="true"
        />

        <button
          type="button"
          className="demo-modal__close"
          onClick={onClose}
          aria-label="Close demo preview"
        >
          ×
        </button>

        <div className="demo-modal__header">
          <p className="eyebrow eyebrow--gold">{meta.eyebrow}</p>
          <h3 id="demo-modal-title">{meta.title}</h3>
          <p className="demo-modal__sub">{meta.subtitle}</p>
        </div>

        <div className="demo-modal__body">
          <p className="demo-modal__label">{meta.optionsLabel}</p>
          <div className="demo-modal__choices">
            {options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                className={`demo-modal__choice ${selectedIndex === idx ? 'is-selected' : ''}`}
                onClick={() => {
                  setSelectedIndex(idx)
                  setConfirmed(false)
                }}
              >
                <span>{opt.label}</span>
                {opt.detail && <strong>{opt.detail}</strong>}
              </button>
            ))}
          </div>

          {action === 'tickets' && (
            <>
              <p className="demo-modal__label">Select attendance day</p>
              <div className="demo-modal__days">
                {dayChoices.map((dayLabel, idx) => (
                  <button
                    key={dayLabel}
                    type="button"
                    className={`demo-modal__day ${selectedDay === idx ? 'is-selected' : ''}`}
                    onClick={() => {
                      setSelectedDay(idx)
                      setConfirmed(false)
                    }}
                  >
                    {dayLabel}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className={`demo-modal__preview ${confirmed ? 'is-confirmed' : ''}`}>
            <div>
              <span className="demo-modal__preview-tag">
                {confirmed ? '✓ Demo confirmed' : 'Live interactive preview'}
              </span>
              <strong>{activeOption.label}</strong>
              <small>
                {action === 'tickets'
                  ? `${dayChoices[selectedDay]} · Riverside Fields, London (fictional)`
                  : 'Demo preview — no personal data is collected or stored'}
              </small>
            </div>
            {activeOption.detail && (
              <span className="demo-modal__preview-price">{activeOption.detail}</span>
            )}
          </div>
        </div>

        <div className="demo-modal__footer">
          <button
            type="button"
            className="demo-modal__primary"
            onClick={() => setConfirmed(true)}
          >
            {confirmed ? 'Demo confirmation ready ✓' : `${meta.ctaLabel} ↗`}
          </button>
          <p className="demo-modal__disclaimer">
            Demo content — fictional organisation. Interactive simulation only.
          </p>
        </div>
      </div>
    </div>
  )
}
