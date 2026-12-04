import { useEffect, useState, type MouseEvent } from 'react';
import content from '../data/content.json';
import { FooterBadgeIcon, FooterPinIcon, SocialNetworkIcon } from './icons';
import aboutWauImg from '../assets/generated/about-wau.webp';
import hibiscusImg from '../assets/generated/about-hibiscus.webp';
import watermarkHibiscusImg from '../assets/generated/brand-hibiscus.webp';
import songketPanelImg from '../assets/generated/songket-panel.webp';

/** Brand names as each network writes them; the content keys stay lowercase. */
const SOCIAL_LABELS: Record<string, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
};

const socialLabel = (network: string) =>
  SOCIAL_LABELS[network.toLowerCase()] ?? network.charAt(0).toUpperCase() + network.slice(1);

interface FooterSectionProps {
  onNotice?: (message: string) => void;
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

  const handleSocialClick = (event: MouseEvent<HTMLAnchorElement>, network: string, handle: string) => {
    // The brief asks for '#' links; stay put and show the demo notice instead of jumping to the top
    event.preventDefault();
    onNotice?.(`${socialLabel(network)}: ${handle} (demo link).`);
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
              width={440}
              height={462}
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
                <a
                  href="#"
                  className="social-links__item"
                  key={network}
                  onClick={(event) => handleSocialClick(event, network, handle)}
                >
                  <span className="social-links__icon" aria-hidden="true">
                    <SocialNetworkIcon network={network} />
                  </span>
                  <strong className="social-links__name">{socialLabel(network)}</strong>
                  <span className="social-links__handle">{handle}</span>
                </a>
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
