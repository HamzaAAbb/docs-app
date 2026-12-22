import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { TEXT } from './homeText'
import { LineIcon } from './icons'
import { Download, ArrowRight } from 'lucide-react'
import { useReveal } from './useReveal'
import matlabGuidePdf from '../../docs/guide_matlab_cluster.pdf?url'
import styles from './HomeV2.module.css'

// ── Home page, option 2 ──
// Split hero with a resources panel, then two-column rows
// (title on the left, content on the right) and a dark MATLAB band.
// Text is in homeText.js.

export default function HomeV2() {
  const { language } = useLanguage()
  const t = TEXT[language]
  const pageRef = useRef(null)
  useReveal(pageRef, [language])

  return (
    <main ref={pageRef} className={styles.page} data-home>
      {/* Hero: text left, resources panel right */}
      <section className={styles.hero}>
        <div className={`${styles.heroText} home-intro`}>
          <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
          <h1 className={styles.heroTitle}>{t.hero.title}</h1>
          <p className={styles.heroSubtitle}>{t.hero.subtitle}</p>
          <div className={styles.actions}>
            <Link to="/guide" className={styles.btnPrimary}>{t.hero.primary}</Link>
            <Link to="/submit-job" className={styles.btnOutline}>{t.hero.secondary}</Link>
          </div>
        </div>

        <div
          className={styles.panel}
          aria-label={t.facts.title}
          data-reveal
          style={{ '--reveal-delay': '200ms' }}
        >
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>{t.facts.title}</span>
          </div>
          <ul className={styles.panelList}>
            {t.facts.items.map(item => (
              <li key={item.title} className={styles.panelItem}>
                <span className={styles.panelIcon}><LineIcon name={item.icon} size={20} /></span>
                <div>
                  <p className={styles.panelItemTitle}>{item.title}</p>
                  <p className={styles.panelItemText}>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Research */}
      <section className={styles.row} data-reveal>
        <div className={styles.rowHead}>
          <h2 className={styles.rowTitle}>{t.research.title}</h2>
          <p className={styles.rowIntro}>{t.research.intro}</p>
        </div>
        <ul className={styles.researchList}>
          {t.research.items.map(item => (
            <li key={item.title} className={styles.researchItem}>
              <span className={styles.researchIcon}><LineIcon name={item.icon} /></span>
              <div>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemText}>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <hr className={styles.divider} />

      {/* Parallel computing */}
      <section className={styles.row} data-reveal>
        <div className={styles.rowHead}>
          <h2 className={styles.rowTitle}>{t.parallel.title}</h2>
          <p className={styles.rowIntro}>{t.parallel.intro}</p>
        </div>
        <ol className={styles.parallelList}>
          {t.parallel.items.map((item, i) => (
            <li key={item.title} className={styles.parallelItem}>
              <span className={styles.parallelNumber}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemText}>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* MATLAB: dark full-width band */}
      <section className={styles.matlab}>
        <div className={styles.matlabInner} data-reveal>
          <div className={styles.matlabHead}>
            <span className={styles.badge}>{t.matlab.badge}</span>
            <h2 className={styles.matlabTitle}>{t.matlab.title}</h2>
            <p className={styles.matlabIntro}>{t.matlab.intro}</p>
            <a href={matlabGuidePdf} download="guide_matlab_cluster.pdf" className={styles.btnLight}>
              <Download size={18} aria-hidden="true" /> {t.matlab.download}
            </a>
          </div>
          <ol className={styles.timeline}>
            {t.matlab.steps.map((step, i) => (
              <li key={step.title} className={styles.timelineItem}>
                <span className={styles.timelineNumber}>{i + 1}</span>
                <div>
                  <h3 className={styles.timelineTitle}>{step.title}</h3>
                  <p className={styles.timelineText}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Getting started */}
      <section className={styles.row} data-reveal>
        <div className={styles.rowHead}>
          <h2 className={styles.rowTitle}>{t.start.title}</h2>
          <p className={styles.rowIntro}>{t.start.intro}</p>
        </div>
        <div className={styles.startCards}>
          {t.start.cards.map(card => (
            <Link key={card.to} to={card.to} className={styles.startCard}>
              <span className={styles.researchIcon}><LineIcon name={card.icon} /></span>
              <div>
                <h3 className={styles.itemTitle}>{card.title} <ArrowRight size={16} className={styles.arrow} aria-hidden="true" /></h3>
                <p className={styles.itemText}>{card.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
