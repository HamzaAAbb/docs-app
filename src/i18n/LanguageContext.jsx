import { createContext, useContext, useLayoutEffect, useState } from 'react'
import { translations } from './translations'

const STORAGE_KEY = 'language'
const DEFAULT_LANGUAGE = 'en'

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved in translations) return saved
  } catch (_) {}
  return DEFAULT_LANGUAGE
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)

  useLayoutEffect(() => {
    document.documentElement.setAttribute('lang', language)
    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch (_) {}
  }, [language])

  const value = { language, setLanguage, t: translations[language] }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// Gives { language, setLanguage, t }, where t is the text for the current language
export function useLanguage() {
  return useContext(LanguageContext)
}
