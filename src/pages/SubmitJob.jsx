import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { PLACEHOLDERS } from '../formPlaceholders'
import styles from './SubmitJob.module.css'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5 MB

const EMPTY_FORM = {
  fullName: '',
  email: '',
  supervisorEmail: '',
  description: '',
  time: '',
  software: '',
  storage: '',
}

// Field order and types; labels come from translations.js,
// placeholders from src/formPlaceholders.js
const FIELDS = [
  { name: 'fullName',        type: 'text',  required: true },
  { name: 'email',           type: 'email', required: true },
  { name: 'supervisorEmail', type: 'email', required: false },
  { name: 'description',     multiline: true, required: true },
  { name: 'time',            type: 'text',  required: true },
  { name: 'software',        multiline: true, required: true },
  { name: 'storage',         type: 'text',  required: true },
]

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function SubmitJob() {
  const { language, t: { submitJob: t } } = useLanguage()
  const [form, setForm] = useState(EMPTY_FORM)
  const [files, setFiles] = useState([])
  const [fileError, setFileError] = useState('')
  const [step, setStep] = useState('form') // 'form' | 'review' | 'done'

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFiles = (e) => {
    const picked = Array.from(e.target.files)
    const tooBig = picked.filter(f => f.size > MAX_FILE_SIZE)
    const ok = picked.filter(f => f.size <= MAX_FILE_SIZE)

    setFileError(tooBig.map(f => f.name).join(', '))
    // Add to the list, skipping files already attached with the same name
    setFiles(prev => [...prev, ...ok.filter(f => !prev.some(p => p.name === f.name))])
    // Clear the input so the same file can be picked again after removing it
    e.target.value = ''
  }

  const removeFile = (name) => {
    setFiles(prev => prev.filter(f => f.name !== name))
  }

  const reset = () => {
    setForm(EMPTY_FORM)
    setFiles([])
    setFileError('')
    setStep('form')
  }

  // ── Step 3: confirmation ──
  if (step === 'done') {
    return (
      <main className={styles.page}>
        <div className={`${styles.card} ${styles.doneCard}`}>
          <span className={styles.doneCheck} aria-hidden="true">✓</span>
          <h2 className={styles.successTitle}>{t.doneTitle}</h2>
          <p className={styles.successText}>
            {t.doneThanks} <strong>{form.fullName}</strong>. {t.doneContact}{' '}
            <strong>{form.email}</strong>.
          </p>
          <button className={styles.btn} onClick={reset}>
            {t.submitAnother}
          </button>
        </div>
      </main>
    )
  }

  // ── Step 2: summary / review ──
  if (step === 'review') {
    return (
      <main className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.title}>{t.reviewTitle}</h1>
          <p className={styles.subtitle}>{t.reviewSubtitle}</p>

          <dl className={styles.summary}>
            {FIELDS.map(f => (
              <div key={f.name} className={styles.summaryRow}>
                <dt className={styles.summaryLabel}>{t.fields[f.name].label}</dt>
                <dd className={f.multiline ? `${styles.summaryValue} ${styles.multiline}` : styles.summaryValue}>
                  {form[f.name] || <span className={styles.empty}>{t.notProvided}</span>}
                </dd>
              </div>
            ))}
            <div className={styles.summaryRow}>
              <dt className={styles.summaryLabel}>{t.documents}</dt>
              <dd className={styles.summaryValue}>
                {files.length === 0
                  ? <span className={styles.empty}>{t.none}</span>
                  : (
                    <ul className={styles.summaryFiles}>
                      {files.map(f => (
                        <li key={f.name}>{f.name} <span className={styles.fileSize}>({formatSize(f.size)})</span></li>
                      ))}
                    </ul>
                  )}
              </dd>
            </div>
          </dl>

          <div className={styles.actions}>
            <button className={styles.btnSecondary} onClick={() => setStep('form')}>
              {t.edit}
            </button>
            <button className={styles.btn} onClick={() => setStep('done')}>
              {t.submit}
            </button>
          </div>
        </div>
      </main>
    )
  }

  // ── Step 1: form ──
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>{t.title}</h1>
        <p className={styles.subtitle}>{t.subtitle}</p>

        <form
          onSubmit={(e) => { e.preventDefault(); setStep('review') }}
          className={styles.form}
        >
          {FIELDS.map(f => (
            <div key={f.name} className={styles.field}>
              <label htmlFor={f.name} className={styles.label}>
                {t.fields[f.name].label}
                {!f.required && <span className={styles.optional}> ({t.optional})</span>}
              </label>
              {f.multiline ? (
                <textarea
                  id={f.name}
                  name={f.name}
                  rows={5}
                  required={f.required}
                  placeholder={PLACEHOLDERS[f.name][language]}
                  value={form[f.name]}
                  onChange={handleChange}
                  className={`${styles.input} ${styles.textarea}`}
                />
              ) : (
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  required={f.required}
                  placeholder={PLACEHOLDERS[f.name][language]}
                  value={form[f.name]}
                  onChange={handleChange}
                  className={styles.input}
                />
              )}
            </div>
          ))}

          <div className={styles.field}>
            <label htmlFor="documents" className={styles.label}>
              {t.documents}<span className={styles.optional}> ({t.documentsHint})</span>
            </label>
            <input
              id="documents"
              type="file"
              multiple
              onChange={handleFiles}
              className={styles.fileInput}
            />
            {fileError && <p className={styles.error}>{t.tooBig} {fileError}</p>}
            {files.length > 0 && (
              <ul className={styles.fileList}>
                {files.map(f => (
                  <li key={f.name} className={styles.fileItem}>
                    <span className={styles.fileName}>{f.name}</span>
                    <span className={styles.fileSize}>{formatSize(f.size)}</span>
                    <button
                      type="button"
                      className={styles.removeBtn}
                      onClick={() => removeFile(f.name)}
                      aria-label={`${t.remove} ${f.name}`}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button type="submit" className={styles.btn}>
            {t.review}
          </button>
        </form>
      </div>
    </main>
  )
}
