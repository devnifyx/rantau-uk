import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import content from '../data/content.json';
import { CountUpNumber } from './CountUpNumber';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DateCardIcon,
  FestivalStatIcon,
  HighlightIcon,
  MapPinIcon,
} from './icons';
import songketPanelImg from '../assets/generated/songket-panel.webp';
import songketNavyGoldImg from '../assets/generated/songket-navy-gold.webp';
import hibiscusImg from '../assets/generated/about-hibiscus.webp';
import watermarkHibiscusImg from '../assets/generated/brand-hibiscus.webp';
import londonSkyImg from '../assets/generated/journey-london-sky.webp';
import jalanMakanImg from '../assets/generated/festival-01-jalan-makan.webp';
import pentasUtamaImg from '../assets/generated/festival-02-pentas-utama.webp';
import kampungKidsImg from '../assets/generated/festival-03-kampung-kids.webp';
import rantauTalksImg from '../assets/generated/festival-04-rantau-talks.webp';
import pasarMalamImg from '../assets/generated/festival-05-pasar-malam.webp';
import jalanMakanVideo from '../assets/generated/festival-01-jalan-makan.mp4';
import pentasUtamaVideo from '../assets/generated/festival-02-pentas-utama.mp4';
import kampungKidsVideo from '../assets/generated/festival-03-kampung-kids.mp4';
import rantauTalksVideo from '../assets/generated/festival-04-rantau-talks.mp4';
import pasarMalamVideo from '../assets/generated/festival-05-pasar-malam.mp4';

export type FestivalAction = 'tickets' | 'volunteer' | 'stall' | 'join' | 'affiliate' | 'partner';

interface FestivalSectionProps {
  onAction: (action: FestivalAction) => void;
}

function LondonSkylineIllustration() {
  return (
    <svg
      className="festival__skyline-svg"
      viewBox="0 0 760 220"
      fill="none"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="westminsterGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d7a43b" stopOpacity="0.25" />
          <stop offset="35%" stopColor="#f4d98d" stopOpacity="0.88" />
          <stop offset="85%" stopColor="#e8ba58" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#d7a43b" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="westminsterFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f4d98d" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0b1033" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Left Palace of Westminster wing & Victoria Tower */}
      <g stroke="url(#westminsterGold)" strokeWidth="1.35" strokeLinejoin="round">
        <path
          d="M42 178V142l6-8 6 8v36M54 146h54v32M72 146v-16l5-6 5 6v16M108 178v-68l3-10 2-12 2 12 3 10v68"
          fill="url(#westminsterFill)"
        />
        <path
          d="M118 144h184v34M138 144v-12l3-8 3 8v12M166 144v-18l4-8 4 8v18M204 144v-28l4-10 4 10v28M244 144v-16l4-7 4 7v16M278 144v-12l3-7 3 7v12"
          fill="url(#westminsterFill)"
        />
        {/* Arcade windows rhythm */}
        <path
          d="M62 156v14M70 156v14M88 156v14M96 156v14M126 154v16M136 154v16M146 154v16M156 154v16M178 154v16M188 154v16M198 154v16M216 154v16M226 154v16M236 154v16M258 154v16M268 154v16M288 154v16M296 154v16"
          strokeOpacity="0.72"
        />
        <path d="M118 151h184M118 164h184" strokeOpacity="0.55" />
      </g>

      {/* Big Ben / Elizabeth Tower */}
      <g stroke="url(#westminsterGold)" strokeWidth="1.5" strokeLinejoin="round">
        <path
          d="M304 178V76h24v102M302 76h28l-2-10h-24l-2 10ZM305 66l3-22h16l3 22M309 44l7-24 7 24M316 20V8"
          fill="url(#westminsterFill)"
        />
        {/* Glowing Clock Dial */}
        <circle cx="316" cy="94" r="9.5" fill="#f4d98d" fillOpacity="0.2" stroke="#f7e3a8" strokeWidth="1.6" />
        <path d="M316 88.5V94l3.5 2.2" stroke="#fff6db" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M308 112v58M313 112v58M319 112v58M324 112v58" strokeOpacity="0.65" />
        <path d="M304 109h24M304 128h24" strokeOpacity="0.6" />
      </g>

      {/* Westminster Bridge arches spanning right */}
      <g stroke="url(#westminsterGold)" strokeWidth="1.45" strokeLinejoin="round">
        <path d="M332 150h396M332 156h396M332 178h396" strokeOpacity="0.88" />
        <path d="M342 178c10-20 42-20 52 0M408 178c12-22 50-22 62 0M484 178c12-22 50-22 62 0M560 178c12-22 50-22 62 0M636 178c10-20 42-20 52 0" />
        {/* Bridge piers and Victorian streetlamps */}
        <path d="M401 150v28M477 150v28M553 150v28M629 150v28" />
        <path d="M372 150v-11M442 150v-11M518 150v-11M594 150v-11M668 150v-11" strokeOpacity="0.85" />
        <circle cx="372" cy="137" r="2" fill="#f4d98d" stroke="none" />
        <circle cx="442" cy="137" r="2" fill="#f4d98d" stroke="none" />
        <circle cx="518" cy="137" r="2" fill="#f4d98d" stroke="none" />
        <circle cx="594" cy="137" r="2" fill="#f4d98d" stroke="none" />
        <circle cx="668" cy="137" r="2" fill="#f4d98d" stroke="none" />
      </g>

      {/* Thames reflection ripples */}
      <g stroke="#f4d98d" strokeLinecap="round" strokeOpacity="0.34" strokeWidth="1.1">
        <path d="M84 186h210M130 193h165M294 186h64M304 193h48M310 200h34M416 186h196M448 193h140" />
      </g>
    </svg>
  );
}

interface HighlightMediaSpec {
  image?: string;
  /** Optional short muted clip (.mp4/.webm) that auto-plays on card hover/focus. */
  video?: string;
  alt: string;
  /** Index into `flagship_event.programme` and the slot time the card links to. */
  dayIndex: number;
  itemTime: string;
  fallbackTone: 'spice' | 'craft';
}

/** Photo, clip and programme slot for each highlight, matched on its title in content.json. */
const HIGHLIGHT_MEDIA: Record<string, HighlightMediaSpec> = {
  'Jalan Makan': {
    image: jalanMakanImg,
    video: jalanMakanVideo,
    alt: 'Malaysian nasi lemak on banana leaf with crispy fried chicken, sambal, peanuts, ikan bilis, and satay skewers',
    dayIndex: 0,
    itemTime: '11:00',
    fallbackTone: 'spice',
  },
  'Pentas Utama — Main Stage': {
    image: pentasUtamaImg,
    video: pentasUtamaVideo,
    alt: 'Malaysian cultural dancer in gold songket costume performing on the main stage',
    dayIndex: 0,
    itemTime: '16:00',
    fallbackTone: 'spice',
  },
  'Kampung Kids': {
    image: kampungKidsImg,
    video: kampungKidsVideo,
    alt: 'Malaysian family canting traditional floral batik together in the afternoon sunlight',
    dayIndex: 1,
    itemTime: '12:30',
    fallbackTone: 'craft',
  },
  'Rantau Talks': {
    image: rantauTalksImg,
    video: rantauTalksVideo,
    alt: 'Malaysian founder in navy batik shirt speaking into a microphone during Rantau Talks',
    dayIndex: 0,
    itemTime: '14:00',
    fallbackTone: 'craft',
  },
  'Pasar Malam': {
    image: pasarMalamImg,
    video: pasarMalamVideo,
    alt: 'Malaysian night market stalls glowing beneath overhead string lights at twilight',
    dayIndex: 0,
    itemTime: '18:00',
    fallbackTone: 'spice',
  },
};

/** A highlight added to content.json without media gets the illustrated backdrop. */
function mediaForHighlight(title: string, index: number): HighlightMediaSpec {
  return (
    HIGHLIGHT_MEDIA[title] ?? {
      alt: '',
      dayIndex: 0,
      itemTime: content.flagship_event.programme[0]?.items[0]?.time ?? '',
      fallbackTone: index % 2 === 0 ? 'spice' : 'craft',
    }
  );
}

/** "Sat · 11:00", built from the programme day name so it never drifts from content.json. */
function scheduleLabel(media: HighlightMediaSpec) {
  const day = content.flagship_event.programme[media.dayIndex]?.day.slice(0, 3) ?? '';
  return `${day} · ${media.itemTime}`;
}

/** CTA label from content.json, looked up by its href rather than its position. */
function ctaLabel(href: string, fallback: string) {
  return content.flagship_event.ctas.find((cta) => cta.href === href)?.label ?? fallback;
}

function FallbackHighlightBackdrop({ index, tone }: { index: number; tone: 'spice' | 'craft' }) {
  return (
    <div
      className={`festival-highlight-card__fallback festival-highlight-card__fallback--${tone}`}
      aria-hidden="true"
    >
      <div
        className="festival-highlight-card__fallback-weave"
        style={{ backgroundImage: `url(${songketNavyGoldImg})` }}
      />
      {index === 0 ? (
        <svg className="festival-highlight-card__fallback-art" viewBox="0 0 320 200" fill="none">
          <defs>
            <radialGradient id="jalanGlow" cx="50%" cy="46%" r="55%">
              <stop offset="0%" stopColor="#f6b352" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#b84a27" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#0b1033" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill="url(#jalanGlow)" />
          <path d="M10 34Q160 58 310 34" stroke="#f4d98d" strokeOpacity="0.48" strokeWidth="1.2" />
          {[56, 108, 160, 212, 264].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy={40 + (i % 2) * 5} r="5.5" fill="#f7e2a0" fillOpacity="0.88" />
              <circle cx={cx} cy={40 + (i % 2) * 5} r="13" fill="#f4d98d" fillOpacity="0.18" />
            </g>
          ))}
          {/* Serving dome & steaming satay bowl composition */}
          <path
            d="M84 126h152c-6 27-34 42-76 42s-70-15-76-42Z"
            fill="#141e4d"
            stroke="#f4d98d"
            strokeWidth="2"
          />
          <path
            d="M96 126c16-18 40-26 64-26s48 8 64 26"
            fill="#ae573a"
            fillOpacity="0.85"
            stroke="#f4d98d"
            strokeWidth="1.5"
          />
          <path
            d="M196 106 244 74M208 118 256 88M136 92c0-10 8-14 8-22M160 86c0-10 8-14 8-22M184 92c0-10 8-14 8-22"
            stroke="#f4d98d"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg className="festival-highlight-card__fallback-art" viewBox="0 0 320 200" fill="none">
          <defs>
            <radialGradient id="kidsGlow" cx="52%" cy="44%" r="55%">
              <stop offset="0%" stopColor="#f4d98d" stopOpacity="0.54" />
              <stop offset="55%" stopColor="#d7a43b" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0b1033" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill="url(#kidsGlow)" />
          {/* Soaring ornate Wau Bulan kite */}
          <g transform="translate(160 88) rotate(-8)">
            <path
              d="M0-44c26 22 44 42 44 62 0 15-13 26-28 26-7 0-12-3-16-8-4 5-9 8-16 8-15 0-28-11-28-26 0-20 18-40 44-62Z"
              fill="#152359"
              stroke="#f4d98d"
              strokeWidth="2"
            />
            <path d="M-36 16c16 6 56 6 72 0M0-44v80" stroke="#d7a43b" strokeWidth="1.4" />
            <path d="M-2 36c6 18 6 32-2 46M4 36c8 14 14 26 10 42" stroke="#f4d98d" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="0" cy="4" r="5" fill="#ae573a" stroke="#f4d98d" strokeWidth="1.2" />
          </g>
          {/* Floating festival bunting */}
          <path d="M18 32Q95 52 175 26" stroke="#f4d98d" strokeOpacity="0.45" strokeWidth="1.2" />
          <polygon points="36,36 48,39 40,51" fill="#ae573a" fillOpacity="0.88" />
          <polygon points="68,42 80,43 72,56" fill="#f4d98d" fillOpacity="0.85" />
          <polygon points="102,42 114,40 109,54" fill="#d7a43b" fillOpacity="0.88" />
        </svg>
      )}
    </div>
  );
}

interface FestivalHighlightCardProps {
  highlight: { title: string; body: string };
  index: number;
  media: HighlightMediaSpec;
  onJumpToProgramme: (dayIndex: number, itemTime: string) => void;
}

/** Editorial highlight card supporting a curved top image, hover zoom, and optional hover video playback. */
function FestivalHighlightCard({
  highlight,
  index,
  media,
  onJumpToProgramme,
}: FestivalHighlightCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isPlayingIntentRef = useRef(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const playVideo = () => {
    const video = videoRef.current;
    if (!media.video || !video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    isPlayingIntentRef.current = true;
    video
      .play()
      .then(() => {
        if (!isPlayingIntentRef.current) {
          video.pause();
          video.currentTime = 0;
          return;
        }
        setVideoPlaying(true);
      })
      .catch(() => {});
  };

  const stopVideo = () => {
    const video = videoRef.current;
    isPlayingIntentRef.current = false;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    setVideoPlaying(false);
  };

  const handlePointerEnter = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' || !window.matchMedia('(hover: hover)').matches) return;
    playVideo();
  };

  const handlePointerLeave = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' || !window.matchMedia('(hover: hover)').matches) return;
    stopVideo();
  };

  const toggleTapVideo = () => {
    if (videoPlaying) {
      stopVideo();
    } else {
      playVideo();
    }
  };

  useEffect(() => {
    const node = cardRef.current;
    if (!node || !media.video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && isPlayingIntentRef.current) {
          stopVideo();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [media.video]);

  return (
    <article
      ref={cardRef}
      className={`festival-highlight-card ${videoPlaying ? 'is-video-playing' : ''}`}
      data-reveal="fade-up"
      data-delay={String(index % 3)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <div className="festival-highlight-card__media">
        {media.image ? (
          <img
            className="festival-highlight-card__photo"
            src={media.image}
            alt={media.alt}
            width={640}
            height={420}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <FallbackHighlightBackdrop index={index} tone={media.fallbackTone} />
        )}

        {media.video && (
          <video
            ref={videoRef}
            className="festival-highlight-card__video"
            src={media.video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        )}

        <div
          className="festival-highlight-card__songket"
          style={{ backgroundImage: `url(${songketNavyGoldImg})` }}
          aria-hidden="true"
        />

        <span className="festival-highlight-card__index">0{index + 1}</span>

        {media.video && (
          <button
            type="button"
            className="festival-highlight-card__play-toggle"
            onClick={(e) => {
              e.stopPropagation();
              toggleTapVideo();
            }}
            aria-pressed={videoPlaying}
            aria-label={`${videoPlaying ? 'Pause' : 'Play'} preview clip for ${highlight.title}`}
          >
            {videoPlaying ? (
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <rect x="4" y="3.5" width="2.8" height="9" rx="0.8" />
                <rect x="9.2" y="3.5" width="2.8" height="9" rx="0.8" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M5.2 3.4a.6.6 0 0 1 .9-.52l7 4.6a.6.6 0 0 1 0 1.04l-7 4.6a.6.6 0 0 1-.9-.52V3.4Z" />
              </svg>
            )}
          </button>
        )}

        <svg
          className="festival-highlight-card__arch"
          viewBox="0 0 320 26"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 24C88 6 232 6 320 24V26H0Z" fill="#fffdf9" />
          <path
            d="M0 24C88 6 232 6 320 24"
            stroke="#d7a43b"
            strokeOpacity="0.48"
            strokeWidth="1.25"
            fill="none"
          />
        </svg>
      </div>

      <div className="festival-highlight-card__body">
        <span className="festival-highlight-card__icon" aria-hidden="true">
          <HighlightIcon index={index} />
        </span>
        <h3>{highlight.title}</h3>
        <p>{highlight.body}</p>
        <div className="festival-highlight-card__footer">
          <button
            type="button"
            className="festival-highlight-card__cta"
            onClick={() => onJumpToProgramme(media.dayIndex, media.itemTime)}
            aria-label={`View ${highlight.title} in festival programme (${scheduleLabel(media)})`}
          >
            <span className="festival-highlight-card__slot">{scheduleLabel(media)}</span>
            <span className="festival-highlight-card__arrow" aria-hidden="true">
              <ArrowRightIcon />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function FestivalSection({ onAction }: FestivalSectionProps) {
  const [activeDay, setActiveDay] = useState(0);
  const [highlightedSlot, setHighlightedSlot] = useState<{ day: number; time: string } | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const programmeRef = useRef<HTMLDivElement>(null);
  const festival = content.flagship_event;
  const stats = festival.last_year;

  useEffect(() => {
    if (!highlightedSlot) return;
    const timer = window.setTimeout(() => setHighlightedSlot(null), 2600);
    return () => window.clearTimeout(timer);
  }, [highlightedSlot]);

  const handleJumpToProgramme = (dayIndex: number, itemTime: string) => {
    setActiveDay(dayIndex);
    setHighlightedSlot({ day: dayIndex, time: itemTime });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    programmeRef.current?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = festival.programme.length;
    if (!count) return;
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = count - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveDay(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      className="festival section section--festival"
      id="festival"
      aria-labelledby="festival-title"
    >
      <div className="festival__hero-zone">
        <div
          className="festival__twilight-bg"
          style={{ backgroundImage: `url(${londonSkyImg})` }}
          aria-hidden="true"
        />
        <div
          className="festival__songket-corner festival__songket-corner--tr"
          aria-hidden="true"
        >
          <img src={songketPanelImg} alt="" loading="lazy" decoding="async" />
        </div>
        <div
          className="festival__songket-corner festival__songket-corner--bl"
          aria-hidden="true"
        >
          <img src={songketPanelImg} alt="" loading="lazy" decoding="async" />
        </div>

        <div className="festival__skyline-wrap" aria-hidden="true">
          <LondonSkylineIllustration />
        </div>

        <img
          src={hibiscusImg}
          alt=""
          className="festival__hibiscus"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />

        <div className="section-wrap festival__hero-wrap">
          <div className="festival__masthead">
            <div className="festival__intro" data-reveal="fade-up">
              <div className="festival__eyebrow-row">
                <p className="eyebrow eyebrow--gold">{festival.edition}</p>
                <span className="festival__eyebrow-rule" aria-hidden="true" />
              </div>

              <h2 id="festival-title">{festival.name}</h2>

              <div className="festival__tagline-row">
                <p className="festival__tagline">{festival.tagline}</p>
                <svg
                  className="festival__tagline-flourish"
                  viewBox="0 0 180 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 14C56 3.5 118 2 178 6.5c-46 1.8-98 4.8-156 10.2"
                    fill="#d7a43b"
                    fillOpacity="0.88"
                  />
                </svg>
              </div>

              <p className="festival__description">{festival.description}</p>

              <div className="festival__venue">
                <span className="festival__venue-pin" aria-hidden="true">
                  <MapPinIcon />
                </span>
                <p>
                  <strong>{festival.venue}</strong>
                  <small>Illustrated location — no real map used</small>
                </p>
              </div>
            </div>

            <aside className="festival__date-card" data-reveal="fade-up" data-delay="1">
              <ul className="festival__date-meta">
                <li>
                  <span className="festival__meta-icon" aria-hidden="true">
                    <DateCardIcon kind="calendar" />
                  </span>
                  <span>{festival.dates.display}</span>
                </li>
                <li>
                  <span className="festival__meta-icon" aria-hidden="true">
                    <DateCardIcon kind="clock" />
                  </span>
                  <strong>{festival.hours}</strong>
                </li>
                <li>
                  <span className="festival__meta-icon" aria-hidden="true">
                    <DateCardIcon kind="timezone" />
                  </span>
                  <small>{festival.dates.timezone}</small>
                </li>
              </ul>

              <button
                type="button"
                className="festival__hero-cta"
                onClick={() => onAction('tickets')}
              >
                <span>{ctaLabel('#tickets', 'Get tickets')}</span>
                <ArrowUpRightIcon />
              </button>
            </aside>
          </div>
        </div>
      </div>

      <div className="festival__cream-zone">
        <div className="section-wrap festival__cream-wrap">
          <div
            className="fact-strip fact-strip--festival"
            data-reveal="fade-up"
            aria-label="Last year at Festival Rantau"
          >
            {stats.map((fact) => (
              <div className="fact" key={fact.label}>
                <span className="fact__icon" aria-hidden="true">
                  <FestivalStatIcon kind={fact.label} />
                </span>
                <div className="fact__copy">
                  <strong>
                    <CountUpNumber value={fact.value} />
                  </strong>
                  <span>{fact.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div
            className="festival-highlights"
            aria-label="Festival activities and highlights"
          >
            {festival.highlights.map((highlight, index) => (
              <FestivalHighlightCard
                key={highlight.title}
                highlight={highlight}
                index={index}
                media={mediaForHighlight(highlight.title, index)}
                onJumpToProgramme={handleJumpToProgramme}
              />
            ))}
          </div>

          <div className="festival__lower-grid">
            <div className="programme" id="festival-programme" ref={programmeRef} data-reveal="fade-up">
              <img
                src={watermarkHibiscusImg}
                alt=""
                className="programme__watermark"
                loading="lazy"
                decoding="async"
                aria-hidden="true"
              />
              <div className="programme__heading">
                <div className="festival__card-eyebrow-row">
                  <p className="eyebrow">Programme</p>
                  <span className="festival__card-rule" aria-hidden="true" />
                </div>
                <h3>Two days, countless reasons to stay.</h3>
              </div>

              <div
                className="programme__tabs"
                role="tablist"
                aria-label="Festival programme days"
              >
                {festival.programme.map((day, index) => (
                  <button
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`programme-tab-${index}`}
                    aria-controls={`programme-panel-${index}`}
                    aria-selected={activeDay === index}
                    tabIndex={activeDay === index ? 0 : -1}
                    key={day.day}
                    onClick={() => setActiveDay(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    {day.day}
                  </button>
                ))}
              </div>

              <div
                role="tabpanel"
                id={`programme-panel-${activeDay}`}
                aria-labelledby={`programme-tab-${activeDay}`}
                tabIndex={0}
              >
                <ol className="programme__list" key={activeDay}>
                  {festival.programme[activeDay].items.map((item, idx) => {
                    const isHighlighted =
                      highlightedSlot?.day === activeDay && highlightedSlot?.time === item.time;
                    return (
                      <li
                        key={`${item.time}-${item.title}`}
                        className={isHighlighted ? 'is-highlighted' : undefined}
                        style={{ ['--row-index' as string]: idx }}
                      >
                        <time>{item.time}</time>
                        <span>{item.title}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            <div
              className="tickets"
              id="tickets"
              data-reveal="fade-up"
              data-delay="1"
            >
              <div className="tickets__corner-songket" aria-hidden="true">
                <img src={songketNavyGoldImg} alt="" loading="lazy" decoding="async" />
              </div>

              <div className="festival__card-eyebrow-row festival__card-eyebrow-row--light">
                <p className="eyebrow">Your pass</p>
                <span className="festival__card-rule festival__card-rule--light" aria-hidden="true" />
              </div>

              <h3>Come for the taste of home.</h3>

              <div className="tickets__rows">
                {festival.tickets.map((ticket) => (
                  <div className="ticket" key={ticket.type}>
                    <span>{ticket.type}</span>
                    <strong>{ticket.price}</strong>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="button button--cream-pill"
                onClick={() => onAction('tickets')}
              >
                <span>{ctaLabel('#tickets', 'Get tickets')}</span>
                <ArrowUpRightIcon />
              </button>
            </div>
          </div>

          <div className="festival__actions" data-reveal="fade-up">
            <button type="button" onClick={() => onAction('volunteer')}>
              {ctaLabel('#volunteer', 'Volunteer at the festival')} <span aria-hidden="true">→</span>
            </button>
            <button type="button" onClick={() => onAction('stall')}>
              {ctaLabel('#stalls', 'Apply for a stall')} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
