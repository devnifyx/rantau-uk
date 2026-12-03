import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Drama,
  Globe,
  HandHeart,
  Handshake,
  HeartHandshake,
  House,
  Layers,
  Mail,
  MapPin,
  Mic,
  Music,
  Network,
  PartyPopper,
  Phone,
  Share2,
  Soup,
  Sprout,
  Store,
  UserPlus,
  Users,
  UsersRound,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from 'react-icons/fa6'

/**
 * Every UI icon on the site comes from here, so size and stroke stay
 * consistent. Icons come from lucide-react; brand logos from react-icons.
 * Decorative illustrations (songket, skylines, boarding pass) stay as
 * custom SVG in their own components.
 */
const STROKE = 1.75

type IconProps = Omit<LucideProps, 'ref'> & {
  as: LucideIcon
  /**
   * Shrinks the drawing inside its CSS box (1 = Lucide default). Lucide fills
   * more of its 24px canvas than the old hand-drawn icons did, so each group is
   * scaled to match the old visual size without touching the CSS box.
   */
  scale?: number
}

function Icon({ as: Glyph, scale = 1, ...props }: IconProps) {
  const fit: { viewBox?: string } = {}
  if (scale !== 1) {
    const side = +(24 / scale).toFixed(3)
    const offset = +((24 - side) / 2).toFixed(3)
    fit.viewBox = `${offset} ${offset} ${side} ${side}`
  }
  return <Glyph strokeWidth={STROKE} aria-hidden="true" focusable="false" {...fit} {...props} />
}

function pick(list: LucideIcon[], index: number) {
  return list[index] ?? list[list.length - 1]
}

export function ArrowUpRightIcon() {
  return <Icon as={ArrowUpRight} className="icon-arrow-ur" size={14} strokeWidth={2.2} />
}

export function ArrowRightIcon() {
  return <Icon as={ArrowRight} className="icon-arrow-r" strokeWidth={2.2} />
}

export function MapPinIcon() {
  return <Icon as={MapPin} className="about__pin" color="#d7a43b" scale={0.9} strokeWidth={2} />
}

/** About → key facts: founded, associations, chapters, members, volunteer-run */
const FACT_ICONS = [CalendarDays, UsersRound, Layers, Users, HeartHandshake]

export function FactIcon({ index }: { index: number }) {
  return <Icon as={pick(FACT_ICONS, index)} className="fact__icon" scale={0.84} strokeWidth={1.5} />
}

/** Festival → last year's numbers, matched on the label text */
export function FestivalStatIcon({ kind }: { kind: string }) {
  const lower = kind.toLowerCase()
  const glyph = lower.includes('visitor')
    ? Users
    : lower.includes('stall')
      ? Store
      : lower.includes('performance')
        ? Drama
        : HeartHandshake
  return <Icon as={glyph} scale={0.88} strokeWidth={1.35} />
}

/** Festival → highlights: Jalan Makan, Pentas Utama, Kampung Kids, Rantau Talks, Pasar Malam */
const HIGHLIGHT_ICONS = [Soup, Music, House, Mic, Store]

export function HighlightIcon({ index }: { index: number }) {
  return <Icon as={pick(HIGHLIGHT_ICONS, index)} scale={0.87} strokeWidth={2} />
}

const DATE_CARD_ICONS = { calendar: CalendarDays, clock: Clock, timezone: Globe }

export function DateCardIcon({ kind }: { kind: keyof typeof DATE_CARD_ICONS }) {
  return <Icon as={DATE_CARD_ICONS[kind]} scale={0.86} strokeWidth={2} />
}

const FOOTER_BADGE_ICONS = { mail: Mail, phone: Phone, share: Share2 }

export function FooterBadgeIcon({ kind }: { kind: keyof typeof FOOTER_BADGE_ICONS }) {
  return <Icon as={FOOTER_BADGE_ICONS[kind]} scale={0.8} strokeWidth={2.2} />
}

export function FooterPinIcon() {
  return <Icon as={MapPin} className="footer__pin-icon" scale={0.8} strokeWidth={2.2} />
}

export function SocialNetworkIcon({ network }: { network: string }) {
  const key = network.toLowerCase()
  const Logo = key.includes('instagram')
    ? FaInstagram
    : key.includes('tiktok')
      ? FaTiktok
      : key.includes('facebook')
        ? FaFacebookF
        : FaLinkedinIn
  return <Logo aria-hidden="true" focusable="false" />
}

/** Community → get involved: member, volunteer, affiliate, partner */
const INVOLVED_ICONS = [UserPlus, HandHeart, Network, Handshake]

export function InvolvedIcon({ index }: { index: number }) {
  return <Icon as={pick(INVOLVED_ICONS, index)} className="involved-card__icon" scale={0.81} strokeWidth={1.5} />
}

/** Vision → commitments: Connect, Support, Celebrate, Give back */
const COMMITMENT_ICONS = [Users, HeartHandshake, PartyPopper, Sprout]

export function CommitmentGlyph({ index }: { index: number }) {
  return <Icon as={pick(COMMITMENT_ICONS, index)} className="commitment-card__glyph" scale={0.83} strokeWidth={1.5} />
}
