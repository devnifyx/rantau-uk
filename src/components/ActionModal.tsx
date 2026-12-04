import { useEffect, useRef, useState } from 'react'
import content from '../data/content.json'
import songketPanel from '../assets/generated/songket-panel.webp'
import { ArrowUpRightIcon } from './icons'

/** Every action a button on the page can open in the modal. */
export type Action = 'tickets' | 'volunteer' | 'stall' | 'join' | 'affiliate' | 'partner'

/** The modal's state: an open action, or null when it is closed. */
export type ActionModalAction = Action | null

interface ActionModalProps {
  action: ActionModalAction
  onClose: () => void
  onConfirmNotice?: (message: string) => void
}

/** Last year's stall count from content.json, so the stall modal never drifts from the festival stats. */
const LAST_YEAR_STALLS =
  content.flagship_event.last_year.find((stat) => stat.label.includes('stall'))?.value ?? '58'

const FESTIVAL_NAME = content.flagship_event.name

/** Attendance days come from the programme; the weekend option is added on top. */
const DAY_CHOICES = [
  ...content.flagship_event.programme.map((day) => day.day),
  'Weekend Pass (Both Days)',
]

const MODAL_META: Record<
  Action,
  { eyebrow: string; title: string; subtitle: string; optionsLabel: string; ctaLabel: string }
> = {
  tickets: {
    eyebrow: FESTIVAL_NAME,
    title: 'Reserve your festival pass.',
    subtitle: `${content.flagship_event.dates.display} · ${content.flagship_event.hours} (${content.flagship_event.dates.timezone})`,
    optionsLabel: 'Choose a pass tier',
    ctaLabel: 'Confirm pass selection',
  },
  join: {
    eyebrow: 'Membership — Free',
    title: 'Join Rantau UK as an anak rantau.',
    subtitle: 'Free for Malaysian students, families, and professionals across the UK.',
    optionsLabel: 'Pick your nearest chapter',
    ctaLabel: 'Complete free sign-up',
  },
  volunteer: {
    eyebrow: 'Gotong-royong — Crew',
    title: 'Volunteer with the team.',
    subtitle: `Lend a hand at ${FESTIVAL_NAME}, Arrival Buddy mentoring, or the helpline rota.`,
    optionsLabel: 'Preferred festival / crew zone',
    ctaLabel: 'Register interest',
  },
  stall: {
    eyebrow: 'Jalan Makan & Pasar Malam',
    title: 'Apply for a festival stall.',
    subtitle: `Food, craft and heritage stalls at ${content.flagship_event.venue}. ${LAST_YEAR_STALLS} stalls took part last year.`,
    optionsLabel: 'Category you would showcase',
    ctaLabel: 'Submit stall enquiry',
  },
  affiliate: {
    eyebrow: '42 Associations & Growing',
    title: 'Affiliate your society or chapter.',
    subtitle: 'Connect your university Malaysian Society or regional community association.',
    optionsLabel: 'Select regional chapter',
    ctaLabel: 'Submit affiliation request',
  },
  partner: {
    eyebrow: 'Community & Cultural Support',
    title: 'Partner with Rantau UK.',
    subtitle: `Support community welfare programmes, youth schemes, or ${FESTIVAL_NAME}.`,
    optionsLabel: 'Area of collaboration',
    ctaLabel: 'Send partnership enquiry',
  },
}

export function ActionModal({ action, onClose, onConfirmNotice }: ActionModalProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [selectedDay, setSelectedDay] = useState(0)
  const [confirmed, setConfirmed] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  // Keep the latest onClose without making it an effect dependency: the parent
  // passes a new function on every render (e.g. when a toast appears), and
  // re-running the open/close effect would steal focus and unlock page scroll.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    setSelectedIndex(0)
    setSelectedDay(0)
    setConfirmed(false)
  }, [action])

  useEffect(() => {
    if (!action) return
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true })
    })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (!focusables.length) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !dialogRef.current.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !dialogRef.current.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      const prev = previousFocusRef.current
      if (prev && prev.isConnected) {
        prev.focus({ preventScroll: true })
      }
    }
  }, [action])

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
                { label: `${FESTIVAL_NAME} Sponsorship` },
                { label: 'Welfare Helpline & Hardship Fund' },
                { label: 'Rantau Talks & Careers Mentor' },
              ]

  const activeOption = options[selectedIndex] ?? options[0]
  const dayChoices = DAY_CHOICES

  return (
    <div
      className="action-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        className="action-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="action-modal-title"
      >
        <div
          className="action-modal__songket"
          style={{ backgroundImage: `url(${songketPanel})` }}
          aria-hidden="true"
        />

        <button
          ref={closeButtonRef}
          type="button"
          className="action-modal__close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>

        <div className="action-modal__header">
          <p className="eyebrow eyebrow--gold">{meta.eyebrow}</p>
          <h3 id="action-modal-title">{meta.title}</h3>
          <p className="action-modal__sub">{meta.subtitle}</p>
        </div>

        <div className="action-modal__body">
          <p className="action-modal__label">{meta.optionsLabel}</p>
          <div
            className={`action-modal__choices ${
              action === 'join' || action === 'affiliate' ? 'action-modal__choices--chapters' : ''
            }`}
          >
            {options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                className={`action-modal__choice ${selectedIndex === idx ? 'is-selected' : ''}`}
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
              <p className="action-modal__label">Select attendance day</p>
              <div className="action-modal__days">
                {dayChoices.map((dayLabel, idx) => (
                  <button
                    key={dayLabel}
                    type="button"
                    className={`action-modal__day ${selectedDay === idx ? 'is-selected' : ''}`}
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

          <div className={`action-modal__preview ${confirmed ? 'is-confirmed' : ''}`}>
            <div>
              <span className="action-modal__preview-tag">
                {confirmed ? '✓ Selection confirmed' : 'Summary'}
              </span>
              <strong>{activeOption.label}</strong>
              <small>
                {action === 'tickets'
                  ? `${dayChoices[selectedDay]} · ${content.flagship_event.venue}`
                  : 'Interactive preview — no personal data is collected or stored'}
              </small>
            </div>
            {activeOption.detail && (
              <span className="action-modal__preview-price">{activeOption.detail}</span>
            )}
          </div>
        </div>

        <div className="action-modal__footer">
          <button
            type="button"
            className="action-modal__primary"
            onClick={() => {
              setConfirmed(true)
              onConfirmNotice?.(
                `${meta.eyebrow}: “${activeOption.label}” preview confirmed.`,
              )
            }}
          >
            {confirmed ? (
              'Confirmed ✓'
            ) : (
              <>
                <span>{meta.ctaLabel}</span>
                <ArrowUpRightIcon />
              </>
            )}
          </button>
          <p className="action-modal__disclaimer">
            Demo content — fictional organisation. Simulated preview only.
          </p>
        </div>
      </div>
    </div>
  )
}
