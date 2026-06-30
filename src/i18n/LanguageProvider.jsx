import { createContext, useContext, useEffect, useState } from 'react'

import { ui } from '@/i18n/ui'

const LanguageContext = createContext(undefined)

export function LanguageProvider({
  children,
  defaultLang = 'es',
  storageKey = 'portfolio-lang',
}) {
  const [lang, setLangState] = useState(
    () => localStorage.getItem(storageKey) || defaultLang,
  )

  useEffect(() => {
    localStorage.setItem(storageKey, lang)
    document.documentElement.lang = lang
  }, [lang, storageKey])

  const value = {
    lang,
    setLang: setLangState,
    toggle: () => setLangState((l) => (l === 'es' ? 'en' : 'es')),
    // Texto de UI por clave.
    t: (key) => ui[lang]?.[key] ?? ui.es[key] ?? key,
    // Contenido traducible: { es, en } -> string/array del idioma actual.
    // Si recibe un valor plano (string/array), lo devuelve tal cual.
    tr: (field) => {
      if (field && typeof field === 'object' && !Array.isArray(field)) {
        return field[lang] ?? field.es ?? ''
      }
      return field
    },
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined)
    throw new Error('useLanguage debe usarse dentro de un LanguageProvider')
  return context
}
