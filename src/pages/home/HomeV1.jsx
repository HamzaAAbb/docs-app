import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { TEXT } from './homeText'
import { LineIcon } from './icons'
import { Download, ArrowRight } from 'lucide-react'
import { useReveal } from './useReveal'
import matlabGuidePdf from '../../docs/guide_matlab_cluster.pdf?url'
import styles from './HomeV1.module.css'

// ── Home page, option 1 ──
// Long-scrolling page: hero, facts, research uses, parallel computing,
// MATLAB, getting started. Text is in homeText.js.


export default function HomeV1() {
  const { language } = useLanguage()
  const t = TEXT[language]
  const pageRef = useRef(null)
  useReveal(pageRef, [language])

  return (
    <main ref={pageRef} className={styles.page} data-home>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`${styles.heroInner} home-intro`}>
          <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
          <h1 className={styles.heroTitle}>{t.hero.title}</h1>
          <p className={styles.heroSubtitle}>{t.hero.subtitle}</p>
          <div className={styles.heroActions}>
            <Link to="/guide" className={styles.btnLight}>{t.hero.primary}</Link>
            <Link to="/submit-job" className={styles.btnOutline}>{t.hero.secondary}</Link>
          </div>
        </div>
      </section>

      {/* Facts */}
      <section className={styles.section} data-reveal>
        <h2 className={styles.sectionTitle}>{t.facts.title}</h2>
        <div className={styles.grid4}>
          {t.facts.items.map(item => (
            <div key={item.title} className={styles.factCard}>
              <span className={styles.icon}><LineIcon name={item.icon} /></span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Research */}
      <section className={`${styles.section} ${styles.alt}`}>
        <div className={styles.sectionInner} data-reveal>
          <h2 className={styles.sectionTitle}>{t.research.title}</h2>
          <p className={styles.sectionIntro}>{t.research.intro}</p>
          <div className={styles.grid3}>
            {t.research.items.map(item => (
              <div key={item.title} className={styles.card}>
                <span className={styles.icon}><LineIcon name={item.icon} /></span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parallel computing */}
      <section className={styles.section} data-reveal>
        <h2 className={styles.sectionTitle}>{t.parallel.title}</h2>
        <p className={styles.sectionIntro}>{t.parallel.intro}</p>
        <div className={styles.grid2}>
          {t.parallel.items.map(item => (
            <div key={item.title} className={styles.lineCard}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MATLAB */}
      {/* Same layout as option 2: dark band, text left, timeline right */}
      <section className={styles.matlab}>
        <div className={styles.matlabInner} data-reveal>
          <div>
            <span className={styles.badge}>{t.matlab.badge}</span>
            <h2 className={styles.matlabTitle}>{t.matlab.title}</h2>
            <p className={styles.matlabIntro}>{t.matlab.intro}</p>
            <a
              href={matlabGuidePdf}
              download="guide_matlab_cluster.pdf"
              className={`${styles.btnLight} ${styles.matlabDownload}`}
            >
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
      <section className={styles.section} data-reveal>
        <h2 className={styles.sectionTitle}>{t.start.title}</h2>
        <p className={styles.sectionIntro}>{t.start.intro}</p>
        <div className={styles.grid2}>
          {t.start.cards.map(card => (
            <Link key={card.to} to={card.to} className={styles.linkCard}>
              <span className={styles.icon}><LineIcon name={card.icon} /></span>
              <div>
                <h3 className={styles.cardTitle}>{card.title} <ArrowRight size={16} className={styles.arrow} aria-hidden="true" /></h3>
                <p className={styles.cardText}>{card.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
