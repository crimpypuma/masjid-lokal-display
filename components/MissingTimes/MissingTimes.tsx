"use client"

import { useLanguage } from "@/components/Language/LanguageProvider"

export default function MissingTimes() {
  const { t, textProps } = useLanguage()

  return (
    <p
      {...textProps}
      className="text-white text-center text-2xl md:text-5xl font-bold p-8"
    >
      {t.missingTimes}
    </p>
  )
}
