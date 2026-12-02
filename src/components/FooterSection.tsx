import { useEffect, useState } from 'react';
import content from '../data/content.json';
import aboutWauImg from '../assets/generated/about-wau.webp';
import hibiscusImg from '../assets/generated/about-hibiscus.webp';
import watermarkHibiscusImg from '../assets/generated/brand-hibiscus.webp';
import songketPanelImg from '../assets/generated/songket-panel.webp';

interface FooterSectionProps {
  onNotice?: (message: string) => void;
}

function FooterBadgeIcon({ kind }: { kind: 'mail' | 'phone' | 'share' }) {
  if (kind === 'mail') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="4.5" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="m3.6 5.6 6.4 4.8 6.4-4.8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 'phone') {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M5.4 3.5h2.4l1.2 3.3-1.5 1.3a9.2 9.2 0 0 0 4.4 4.4l1.3-1.5 3.3 1.2v2.4a1.5 1.5 0 0 1-1.6 1.5C8.5 15.8 4.2 11.5 3.9 5.1a1.5 1.5 0 0 1 1.5-1.6Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="14" cy="5.2" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="5.6" cy="10" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14" cy="14.8" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.5 8.9 12.1 6.3M7.5 11.1l4.6 2.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function FooterPinIcon() {
  return (
    <svg className="footer__pin-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 17.2s4.8-4.6 4.8-8.7a4.8 4.8 0 0 0-9.6 0c0 4.1 4.8 8.7 4.8 8.7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="8.5" r="1.7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function SocialNetworkIcon({ network }: { network: string }) {
  const key = network.toLowerCase();
  if (key.includes('instagram')) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="10" cy="10" r="3.3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14.1" cy="5.9" r=".95" fill="currentColor" />
      </svg>
    );
  }
  if (key.includes('tiktok')) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M11.6 3.5v8.8a3.1 3.1 0 1 1-2.4-3v2.3a1.3 1.3 0 1 0 .8 1.2V3.5h1.6Zm0 0c.6 1.8 2.1 3 4 3.2V5c-1.1-.2-2-.9-2.4-1.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (key.includes('facebook')) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M11.7 7h-1c-.7 0-1 .4-1 1.1v6M8 10.2h3.4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3.2" y="3.2" width="13.6" height="13.6" rx="2.6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.8 8.8v4.6M6.8 6.4v.2M10 13.4V8.8m0 1.4a2.2 2.2 0 0 1 3.5 1.7v1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function FooterCornerDrape({ position }: { position: 'tr' | 'bl' }) {
  const isTopRight = position === 'tr';
  const clipId = isTopRight ? 'footer-drape-tr' : 'footer-drape-bl';

  return (
    <svg
      className={`footer__drape footer__drape--${position}`}
      viewBox="0 0 280 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          {isTopRight ? (
            <path d="M18 0H280V192C205 144 134 72 18 0Z" />
          ) : (
            <path d="M0 8C80 76 168 144 268 200H0V8Z" />
          )}
        </clipPath>
      </defs>

      <image
        href={songketPanelImg}
        x="0"
        y="0"
        width="280"
        height="200"
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />

      {isTopRight ? (
        <>
          <path
            d="M18 0C134 72 205 144 280 192"
            stroke="#f4d98d"
            strokeWidth="2.6"
            fill="none"
          />
          <path
            d="M35 0C144 68 210 135 280 179"
            stroke="#d7a43b"
            strokeWidth="1.15"
            strokeOpacity="0.82"
            fill="none"
          />
        </>
      ) : (
        <>
          <path
            d="M0 8C80 76 168 144 268 200"
            stroke="#f4d98d"
            strokeWidth="2.6"
            fill="none"
          />
          <path
            d="M0 24C74 88 156 150 248 200"
            stroke="#d7a43b"
            strokeWidth="1.15"
            strokeOpacity="0.82"
            fill="none"
          />
        </>
      )}
    </svg>
  );
}

export function FooterSection({ onNotice }: FooterSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const socialEntries = Object.entries(content.contact.social).filter(
    ([key]) => key !== '_note',
  );
  const contactEmails = [content.contact.email, content.contact.festival_email];

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(null), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

  const handleEmailClick = (email: string) => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopiedEmail(email);
    onNotice?.(`Copied ${email} (demo contact).`);
  };

  const handleSocialClick = (network: string, handle: string) => {
    onNotice?.(`${network}: ${handle} (demo link).`);
  };

  return (
    <footer className="site-footer" id="contact">
      <FooterCornerDrape position="tr" />
      <FooterCornerDrape position="bl" />

      <img
        src={watermarkHibiscusImg}
        alt=""
        className="footer__watermark-hibiscus"
        loading="lazy"
        decoding="async"
        aria-hidden="true"
      />

      <div className="section-wrap site-footer__inner">
        <div className="site-footer__top">
          <div className="footer__lead" data-reveal="fade-up">
            <div className="footer__eyebrow-row">
              <p className="eyebrow eyebrow--gold">Arrival: home</p>
              <span className="footer__eyebrow-rule" aria-hidden="true" />
            </div>

            <h2>You’ve arrived.</h2>

            <svg
              className="footer__swoosh"
              viewBox="0 0 220 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 13C66 2.5 148 2 216 10c-54-1.8-136 1.2-212 3Z"
                fill="#d7a43b"
                fillOpacity="0.9"
              />
            </svg>

            <p className="footer__tagline">
              Wherever you began, there’s a place for you here.
            </p>
          </div>

          <div className="footer__art-cluster" aria-hidden="true">
            <img
              src={aboutWauImg}
              alt=""
              className="footer__wau-art"
              loading="lazy"
              decoding="async"
            />
            <img
              src={hibiscusImg}
              alt=""
              className="footer__hibiscus-art"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="footer__divider" aria-hidden="true" />

        <div className="site-footer__info">
          <div className="footer__col" data-reveal="fade-up" data-delay="0">
            <div className="footer__col-head">
              <span className="footer__badge" aria-hidden="true">
                <FooterBadgeIcon kind="mail" />
              </span>
              <p className="eyebrow">Say hello</p>
            </div>
            <div className="footer__col-body">
              {contactEmails.map((email) => (
                <button
                  type="button"
                  key={email}
                  className="footer__link footer__link--action"
                  onClick={() => handleEmailClick(email)}
                >
                  <span>{email}</span>
                  {copiedEmail === email && (
                    <span className="footer__copied">Copied</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="footer__col" data-reveal="fade-up" data-delay="1">
            <div className="footer__col-head">
              <span className="footer__badge" aria-hidden="true">
                <FooterBadgeIcon kind="phone" />
              </span>
              <p className="eyebrow">Need a hand?</p>
            </div>
            <div className="footer__col-body">
              <span className="footer__meta-text">
                {content.contact.helpline}
              </span>
              <span className="footer__address">
                <FooterPinIcon />
                <span>{content.contact.address}</span>
              </span>
            </div>
          </div>

          <div className="footer__col" data-reveal="fade-up" data-delay="2">
            <div className="footer__col-head">
              <span className="footer__badge" aria-hidden="true">
                <FooterBadgeIcon kind="share" />
              </span>
              <p className="eyebrow">Find us</p>
            </div>
            <div className="social-links">
              {socialEntries.map(([network, handle]) => (
                <button
                  type="button"
                  className="social-links__item"
                  key={network}
                  onClick={() => handleSocialClick(network, handle)}
                >
                  <span className="social-links__icon" aria-hidden="true">
                    <SocialNetworkIcon network={network} />
                  </span>
                  <strong className="social-links__name">{network}</strong>
                  <span className="social-links__handle">{handle}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__divider" aria-hidden="true" />

        <div className="site-footer__bottom">
          <span>Demo content — fictional organisation</span>
          <span>{content.footer.text}</span>
        </div>
      </div>
    </footer>
  );
}
