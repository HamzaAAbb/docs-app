import MarkdownRenderer from '../components/MarkdownRenderer'
import TableOfContents from '../components/TableOfContents'
import { useLanguage } from '../i18n/LanguageContext'
import guideEn from '../docs/usage-guide.md?raw'
import guideFr from '../docs/usage-guide-french.md?raw' // TODO: point to the French file (e.g. guide.fr.md) once it exists
import styles from './Guide.module.css'

const GUIDES = { en: guideEn, fr: guideFr }

export default function Guide() {
  const { language } = useLanguage()
  const content = GUIDES[language]

  return (
    <main className={styles.page}>
      <aside className={styles.sidebar}>
        <TableOfContents content={content} />
      </aside>
      <div className={styles.content}>
        <div className={styles.contentInner}>
          <MarkdownRenderer content={content} />
        </div>
      </div>
    </main>
  )
}
