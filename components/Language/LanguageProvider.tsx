"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { Language, translations } from "./translations"

const LanguageContext = createContext<Language>("sv")

export default function LanguageProvider({
  rotationTime,
  children,
}: {
  rotationTime: number
  children: React.ReactNode
}) {
  const [language, setLanguage] = useState<Language>("sv")

  useEffect(() => {
    const interval = setInterval(() => {
      setLanguage((current) => (current === "sv" ? "ar" : "sv"))
    }, rotationTime * 1000)

    return () => clearInterval(interval)
  }, [rotationTime])

  return (
    <LanguageContext.Provider value={language}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const language = useContext(LanguageContext)

  return {
    language,
    t: translations[language],
    // Spread onto text elements. Only the text changes direction, so the
    // layout stays in place when the language rotates.
    textProps: {
      lang: language,
      dir: language === "ar" ? ("rtl" as const) : ("ltr" as const),
    },
  }
}
