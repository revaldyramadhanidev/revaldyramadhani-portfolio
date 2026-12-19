
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const savedLanguage = localStorage.getItem('portfolio-language')

    return savedLanguage === 'en' ? 'en' : 'id'
  })

  // Simpan pilihan bahasa pengguna
  useEffect(() => {
    localStorage.setItem('portfolio-language', lang)
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error(
      'useLanguage harus digunakan di dalam LanguageProvider'
    )
  }

  return context
}
