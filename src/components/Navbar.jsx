import { NavLink } from 'react-router-dom'
import { Sun, Moon } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { SITE_NAME } from '../config'
import styles from './Navbar.module.css'

const LANGUAGES = ['en', 'fr']

export default function Navbar({ dark, onToggleTheme }) {
  const { language, setLanguage, t } = useLanguage()

  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link

  return (
    <header className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.brandName}>{SITE_NAME}</span>
      </div>

      <nav className={styles.nav}>
        <NavLink to="/" end className={linkClass}>{t.nav.home}</NavLink>
        <NavLink to="/submit-job" className={linkClass}>{t.nav.submitJob}</NavLink>
        <NavLink to="/guide" className={linkClass}>{t.nav.guide}</NavLink>
      </nav>

      <div className={styles.controls}>
        <div className={styles.langToggle} role="group" aria-label={t.nav.languageLabel}>
          {LANGUAGES.map(lang => (
            <button
              key={lang}
              className={lang === language ? `${styles.langBtn} ${styles.langActive}` : styles.langBtn}
              onClick={() => setLanguage(lang)}
              aria-pressed={lang === language}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          className={styles.themeToggle}
          onClick={onToggleTheme}
          aria-label={t.nav.themeLabel}
          title={dark ? t.nav.toLight : t.nav.toDark}
        >
          {dark
          ? <Sun size={17} strokeWidth={1.75} aria-hidden="true" />
          : <Moon size={17} strokeWidth={1.75} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
