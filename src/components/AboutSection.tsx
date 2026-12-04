import content from '../data/content.json'
import aboutWestminster from '../assets/generated/about-westminster.webp'
import aboutHibiscus from '../assets/generated/about-hibiscus.webp'
import aboutWau from '../assets/generated/about-wau.webp'
import { CountUpNumber } from './CountUpNumber'
import { HibiscusCrest, KlLondonSkyline, SongketCorner, SongketRailSvg } from './AboutIcons'
import { FactIcon, MapPinIcon } from './icons'

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']

/** "Seven" for 7, so the heading follows the chapter list in content.json; digits past twelve. */
function countInWords(count: number) {
  return NUMBER_WORDS[count] ?? String(count)
}

function renderLeadMeaning(meaning: string) {
  const splitIndex = meaning.indexOf('. ')
  const firstSentence = splitIndex === -1 ? meaning : meaning.slice(0, splitIndex + 1)
  const secondSentence = splitIndex === -1 ? '' : meaning.slice(splitIndex + 2)

  const [beforeTerm, afterTerm] = firstSentence.split("'merantau'")

  return (
    <div className="about__meaning">
      <p className="about__lead-primary">
        {afterTerm !== undefined ? (
          <>
            {beforeTerm}
            <em>‘merantau’</em>
            {afterTerm}
          </>
        ) : (
          firstSentence
        )}
      </p>
      {secondSentence && <p className="about__lead-secondary">{secondSentence}</p>}
    </div>
  )
}

export function AboutSection() {
  return (
    <section className="about section section--cream" id="about" aria-labelledby="about-title">
      <SongketRailSvg />

      <div className="about__inner">
        <div className="about__grid">
          <div className="about__backdrop" data-reveal="fade" aria-hidden="true">
            <img className="about__westminster" src={aboutWestminster} alt="" loading="lazy" decoding="async" />
          </div>

          <div className="about__copy" data-reveal="fade-up">
            <p className="about__eyebrow">
              <span className="about__eyebrow-rule" aria-hidden="true" />
              <span>01 — A network with heart</span>
              <span className="about__eyebrow-rule" aria-hidden="true" />
            </p>

            <div className="about__heading-row">
              <h2 id="about-title" className="about__title">
                Rantau <span>UK</span>
              </h2>
              <img className="about__wau" src={aboutWau} alt="" width={440} height={462} loading="lazy" decoding="async" aria-hidden="true" />
            </div>

            <p className="about__full-name">
              <span>{content.about.full_name}</span>
              <i aria-hidden="true">·</i>
              <span>{content.about.full_name_malay}</span>
              <span className="about__based-in">{content.about.based_in}</span>
            </p>

            {renderLeadMeaning(content.about.name_meaning)}

            <span className="about__rule" aria-hidden="true" />

            <p className="about__description">{content.about.description}</p>
          </div>

          <aside className="about__chapters" data-reveal="slide-left" aria-labelledby="chapters-title">
            <SongketCorner className="about__chapters-corner about__chapters-corner--tr" />
            <SongketCorner className="about__chapters-corner about__chapters-corner--br" />

            <p className="about__chapters-eyebrow" id="chapters-title">
              <HibiscusCrest />
              <span>Across the country</span>
            </p>

            <h3>
              {countInWords(content.about.chapters.length)} chapters, one shared sense of <em>home.</em>
            </h3>

            <ul>
              {content.about.chapters.map((chapter, index) => (
                <li key={chapter} data-delay={String(index)}>
                  <MapPinIcon />
                  <span>{chapter}</span>
                </li>
              ))}
            </ul>
          </aside>

          <div className="about__foreground" data-reveal="fade" aria-hidden="true">
            <div className="about__hibiscus-frame">
              <img className="about__hibiscus" src={aboutHibiscus} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>

        <div className="fact-strip fact-strip--about" data-reveal="fade-up" role="group" aria-label="Rantau UK key facts">
          <SongketCorner className="fact-strip__corner fact-strip__corner--left" />
          <SongketCorner className="fact-strip__corner fact-strip__corner--right" />

          {content.about.key_facts.map((fact, index) => (
            <div className="fact" key={fact.label}>
              <FactIcon index={index} />
              <div className="fact__text">
                <strong>
                  <CountUpNumber value={fact.value} startFrom={index === 0 ? 1980 : 0} />
                </strong>
                <span>{fact.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <KlLondonSkyline />
    </section>
  )
}
