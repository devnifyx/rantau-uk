import content from '../data/content.json'

export function BoardingPass() {
  return (
    <a className="boarding-pass" data-reveal="ticket" href="#festival" aria-label={`Explore ${content.flagship_event.name}`}>
      <div className="boarding-pass__ticket">
        <div className="boarding-pass__left">
          <svg
            className="boarding-pass__floral"
            viewBox="0 0 180 180"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#d7a43b" strokeLinecap="round" strokeLinejoin="round">
              <path
                d="M12 92C26 52 58 26 98 20c8 24 6 48-8 66-18 14-48 16-78 6Z"
                strokeWidth="1.5"
                opacity=".9"
              />
              <path
                d="M16 94C42 64 82 54 128 64c10 22 4 46-18 58-28 10-62 4-94-28Z"
                strokeWidth="1.5"
                opacity=".85"
              />
              <path
                d="M14 98c34 4 72 18 98 48-6 20-26 30-52 26-26-8-42-34-46-74Z"
                strokeWidth="1.5"
                opacity=".88"
              />
              <path
                d="M10 88C8 50 22 18 48 2c18 16 24 40 16 64-12 18-32 24-54 22Z"
                strokeWidth="1.4"
                opacity=".78"
              />
              <path
                d="M8 100c20 28 24 54 10 76-14-6-22-28-10-76Z"
                strokeWidth="1.3"
                opacity=".72"
              />
              <path
                d="M18 90c24-22 48-38 74-52M22 92c28-14 56-20 84-20M22 96c30 2 58 10 82 24M20 98c24 14 44 32 58 54M16 86c8-24 18-46 30-68"
                strokeWidth=".95"
                opacity=".72"
              />
              <path
                d="M34 78c18-16 36-28 54-36M38 92c24-6 48-6 72-2M36 104c24 6 46 16 64 30M26 70c8-18 16-34 26-48"
                strokeWidth=".75"
                opacity=".55"
              />
              <path d="M12 92c34-18 66-24 102-14" strokeWidth="1.6" />
              <circle cx="116" cy="78" r="2.2" fill="#d7a43b" stroke="none" />
              <circle cx="109" cy="73" r="1.7" fill="#d7a43b" stroke="none" />
              <circle cx="108" cy="83" r="1.7" fill="#d7a43b" stroke="none" />
              <circle cx="100" cy="77" r="1.4" fill="#d7a43b" stroke="none" />
            </g>
          </svg>

          <div className="boarding-pass__lead">
            <span className="boarding-pass__headline">You’ve arrived.</span>
            <span className="boarding-pass__accent" aria-hidden="true" />
          </div>
        </div>

        <div className="boarding-pass__right">
          <svg
            className="boarding-pass__scallop"
            viewBox="0 0 16 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 0H14A9 10 0 0 0 14 20A9 10 0 0 0 14 40A9 10 0 0 0 14 60A9 10 0 0 0 14 80A9 10 0 0 0 14 100A9 10 0 0 0 14 120H0Z"
              fill="#0b1535"
            />
          </svg>

          <div className="boarding-pass__event">
            <span className="boarding-pass__brand">{content.about.name.toUpperCase()} ’26</span>
            <span className="boarding-pass__sub">FESTIVAL</span>
          </div>

          <span className="boarding-pass__perf" aria-hidden="true" />

          <div className="boarding-pass__stub" aria-hidden="true">
            <svg className="boarding-pass__plane" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 12c0-.9-.7-1.5-1.6-1.5h-5.3L8.8 3.2H6.7l2.9 7.3H5.1L3.3 8.1H1.8l1 3.9-1 3.9h1.5l1.8-2.4h4.5l-2.9 7.3h2.1l5.3-7.3h5.3c.9 0 1.6-.6 1.6-1.5Z"
                fill="#b25530"
                transform="rotate(-20 12 12)"
              />
            </svg>

            <svg className="boarding-pass__barcode" viewBox="0 0 44 104" fill="none">
              <rect x="0" y="0" width="44" height="3" fill="#0d1526" />
              <rect x="0" y="5" width="44" height="1.5" fill="#0d1526" />
              <rect x="0" y="9" width="44" height="4" fill="#0d1526" />
              <rect x="0" y="15" width="44" height="1.5" fill="#0d1526" />
              <rect x="0" y="19" width="44" height="2.5" fill="#0d1526" />
              <rect x="0" y="24" width="44" height="1.2" fill="#0d1526" />
              <rect x="0" y="28" width="44" height="4.5" fill="#0d1526" />
              <rect x="0" y="35" width="44" height="1.5" fill="#0d1526" />
              <rect x="0" y="39" width="44" height="2" fill="#0d1526" />
              <rect x="0" y="43" width="44" height="3.5" fill="#0d1526" />
              <rect x="0" y="49" width="44" height="1.5" fill="#0d1526" />
              <rect x="0" y="53" width="44" height="2" fill="#0d1526" />
              <rect x="0" y="57" width="44" height="4" fill="#0d1526" />
              <rect x="0" y="63" width="44" height="1.5" fill="#0d1526" />
              <rect x="0" y="67" width="44" height="3" fill="#0d1526" />
              <rect x="0" y="72" width="44" height="1.2" fill="#0d1526" />
              <rect x="0" y="76" width="44" height="2.5" fill="#0d1526" />
              <rect x="0" y="81" width="44" height="4" fill="#0d1526" />
              <rect x="0" y="87" width="44" height="1.5" fill="#0d1526" />
              <rect x="0" y="91" width="44" height="2.5" fill="#0d1526" />
              <rect x="0" y="96" width="44" height="1.5" fill="#0d1526" />
              <rect x="0" y="100" width="44" height="3.5" fill="#0d1526" />
            </svg>
          </div>
        </div>
      </div>

      <svg className="boarding-pass__notch-rim" viewBox="0 0 12 24" fill="none" aria-hidden="true">
        <path d="M11.5 0.75A11.25 11.25 0 0 0 11.5 23.25" stroke="#c9973b" strokeWidth="1.25" />
      </svg>
    </a>
  )
}
