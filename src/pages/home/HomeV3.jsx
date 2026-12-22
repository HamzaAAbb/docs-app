import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { TEXT } from './homeText'
import { LineIcon } from './icons'
import { Download, Check } from 'lucide-react'
import { useReveal } from './useReveal'
import matlabGuidePdf from '../../docs/guide_matlab_cluster.pdf?url'
import styles from './HomeV3.module.css'

// ── Home page, option 3 ──
// Compact page: centred dark hero, a facts strip overlapping it,
// then tabs (research / parallel computing / MATLAB) and a closing
// call to action. Text is in homeText.js.

const TABS = ['research', 'parallel', 'matlab']

export default function HomeV3() {
  const { language } = useLanguage()
  const t = TEXT[language]
  const [tab, setTab] = useState('research')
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
          <div className={styles.actions}>
            <Link to="/guide" className={styles.btnLight}>{t.hero.primary}</Link>
            <Link to="/submit-job" className={styles.btnOutline}>{t.hero.secondary}</Link>
          </div>
        </div>
      </section>

      {/* Facts strip, overlapping the hero */}
      <section
        className={styles.strip}
        aria-label={t.facts.title}
        data-reveal
        style={{ '--reveal-delay': '250ms' }}
      >
        {t.facts.items.map(item => (
          <div key={item.title} className={styles.stripItem}>
            <span className={styles.stripIcon}><LineIcon name={item.icon} /></span>
            <h3 className={styles.stripTitle}>{item.title}</h3>
            <p className={styles.stripText}>{item.text}</p>
          </div>
        ))}
      </section>

      {/* Tabs */}
      <section className={styles.tabsSection} data-reveal>
        <div className={styles.tabList} role="tablist">
          {TABS.map(key => (
            <button
              key={key}
              role="tab"
              id={`tab-${key}`}
              aria-selected={tab === key}
              aria-controls={`panel-${key}`}
              className={tab === key ? `${styles.tab} ${styles.tabActive}` : styles.tab}
              onClick={() => setTab(key)}
            >
              {t[key].title}
            </button>
          ))}
        </div>

        <div
          key={tab}
          className={styles.tabPanel}
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
        >
          {tab === 'research' && (
            <>
              <p className={styles.panelIntro}>{t.research.intro}</p>
              <div className={styles.grid3}>
                {t.research.items.map(item => (
                  <div key={item.title} className={styles.miniCard}>
                    <span className={styles.miniIcon}><LineIcon name={item.icon} size={20} /></span>
                    <div>
                      <h3 className={styles.itemTitle}>{item.title}</h3>
                      <p className={styles.itemText}>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'parallel' && (
            <>
              <p className={styles.panelIntro}>{t.parallel.intro}</p>
              <div className={styles.grid2}>
                {t.parallel.items.map(item => (
                  <div key={item.title} className={styles.miniCard}>
                    <span className={styles.check}><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
                    <div>
                      <h3 className={styles.itemTitle}>{item.title}</h3>
                      <p className={styles.itemText}>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'matlab' && (
            <>
              <p className={styles.panelIntro}>{t.matlab.intro}</p>
              <ol className={styles.stepper}>
                {t.matlab.steps.map((step, i) => (
                  <li key={step.title} className={styles.stepperItem}>
                    <span className={styles.stepperNumber}>{i + 1}</span>
                    <h3 className={styles.itemTitle}>{step.title}</h3>
                    <p className={styles.itemText}>{step.text}</p>
                  </li>
                ))}
              </ol>
              <div className={styles.center}>
                <a href={matlabGuidePdf} download="guide_matlab_cluster.pdf" className={styles.btnPrimary}>
                  <Download size={18} aria-hidden="true" /> {t.matlab.download}
                </a>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Closing call to action */}
      <section className={styles.cta} data-reveal>
        <h2 className={styles.ctaTitle}>{t.start.title}</h2>
        <p className={styles.ctaText}>{t.start.intro}</p>
        <div className={styles.ctaCards}>
          {t.start.cards.map(card => (
            <Link key={card.to} to={card.to} className={styles.ctaCard}>
              <span className={styles.ctaIcon}><LineIcon name={card.icon} size={24} /></span>
              <h3 className={styles.itemTitle}>{card.title}</h3>
              <p className={styles.itemText}>{card.text}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
