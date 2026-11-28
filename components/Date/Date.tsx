"use client"

import moment from "moment-hijri"
import { useLanguage } from "@/components/Language/LanguageProvider"
import { formatDate } from "@/components/Language/translations"

// today is the date at the mosque, as YYYY-MM-DD
export default function DateDisplay({ today }: { today: string }) {
  const { language, t, textProps } = useLanguage()

  const date = formatDate(today, language, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  const hijri = moment(today, "YYYY-MM-DD").locale("en")
  const hijriDate = `${hijri.format("iD")} ${
    t.hijriMonths[Number(hijri.format("iM")) - 1]
  } ${hijri.format("iYYYY")}`

  return (
    <div className="text-white text-center md:text-left">
      <p {...textProps} className="font-bold text-2xl md:text-5xl md:text-left">
        {date.charAt(0).toUpperCase() + date.slice(1)}
      </p>
      <p {...textProps} className="mt-3 md:mt-5 text-2xl md:text-4xl md:text-left">
        {hijriDate}
      </p>
    </div>
  )
}
