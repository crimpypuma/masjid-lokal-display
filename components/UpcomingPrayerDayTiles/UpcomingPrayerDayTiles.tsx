"use client"

import { useLanguage } from "@/components/Language/LanguageProvider"
import { formatDate } from "@/components/Language/translations"
import { DailyPrayerTime } from "@/types/DailyPrayerTimeType"

const PRAYERS = ["fajr", "zuhr", "asr", "maghrib", "isha"] as const

export default function UpcomingPrayerDayTiles({
  times,
}: {
  times: DailyPrayerTime
}) {
  const { language, t, textProps } = useLanguage()
  const isFriday = new Date(`${times.date}T00:00:00Z`).getUTCDay() === 5

  return (
    <dl className="grid justify-items-stretch lg:grid-cols-6 text-center gap-0 md:gap-3">
      <div className="bg-mosqueGreen-dark text-white p-4 lg:p-6 lg:col-auto">
        <dt {...textProps} className="text-sm lg:text-2xl font-medium">
          {t.jamaahTimes}
        </dt>
        <dd
          {...textProps}
          className="mt-2 text-xl lg:text-3xl font-bold tracking-tight"
        >
          {formatDate(times.date, language, {
            weekday: "short",
            day: "numeric",
            month: "short",
          })}
        </dd>
      </div>
      {PRAYERS.map((name) => (
        <div
          className="bg-mosqueGreen-dark text-white p-4 lg:p-6 lg:col-auto"
          key={name}
        >
          <dt {...textProps} className="text-sm lg:text-2xl font-medium">
            {name === "zuhr" && isFriday ? t.prayers.jumuah : t.prayers[name]}
          </dt>
          <dd className="mt-2 text-xl lg:text-3xl font-bold tracking-tight">
            {times[name].congregation_start}
          </dd>
        </div>
      ))}
    </dl>
  )
}
