"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/components/Language/LanguageProvider"
import { getNextPrayer } from "@/services/PrayerTimeService"
import { DailyPrayerTime } from "@/types/DailyPrayerTimeType"

const PRAYERS = ["fajr", "zuhr", "asr", "maghrib", "isha"] as const

export default function PrayerTimes({
  today,
  tomorrow,
}: {
  today: DailyPrayerTime
  tomorrow?: DailyPrayerTime
}) {
  const { t, textProps } = useLanguage()
  const isFriday = new Date(`${today.date}T00:00:00Z`).getUTCDay() === 5

  // Set in the browser, which knows the local time
  const [nextPrayerTime, setNextPrayerTime] = useState({
    today: false,
    prayerIndex: -1,
  })

  useEffect(() => {
    setNextPrayerTime(getNextPrayer(today))

    const interval = setInterval(() => {
      setNextPrayerTime(getNextPrayer(today))
    }, 60 * 1000)

    return () => clearInterval(interval)
  }, [today])

  const underline =
    "underline decoration-mosqueGreen-highlight underline-offset-8"

  return (
    <table className="text-white mx-auto table-fixed border-collapse border-none w-full">
      <thead>
        <tr
          className="text-center [&>*]:p-2 md:[&>*]:p-8
          md:[&>*]:border [&>*]:border-mosqueGreen-dark
          [&>th]:border-t-0 [&>th:last-of-type]:border-r-0"
        >
          <th>
            <span className="sr-only">{t.prayerTime}</span>
          </th>
          <th {...textProps} className="md:text-5xl text-center">
            {t.adhan}
          </th>
          <th {...textProps} className="md:text-5xl text-center">
            {t.jamaah}
          </th>
          <th {...textProps} className="md:text-5xl text-center">
            {t.tomorrow}
          </th>
        </tr>
      </thead>
      <tbody>
        {PRAYERS.map((name, index) => (
          <tr
            key={name}
            className="
              text-center
              [&>*]:p-4
              md:[&>*]:p-8
              md:[&>*]:border md:[&>*]:border-b-0 [&>*]:border-mosqueGreen-dark
              [&>th]:border-l-0
              [&>td:last-of-type]:border-r-0
              border border-mosqueGreen-dark border-l-0 border-r-0
              last-of-type:border-b-0"
          >
            <th
              {...textProps}
              className="text-left text-xl md:text-5xl md:text-right"
            >
              {name === "zuhr" && isFriday
                ? t.prayers.jumuah
                : t.prayers[name]}
            </th>
            <td className="text-xl md:text-6xl">{today[name].start}</td>
            <td className="font-bold text-xl md:text-6xl">
              <span
                className={
                  nextPrayerTime.today && nextPrayerTime.prayerIndex === index
                    ? underline
                    : ""
                }
              >
                {today[name].congregation_start}
              </span>
            </td>
            <td className="text-xl md:text-6xl">
              <span
                className={
                  !nextPrayerTime.today && nextPrayerTime.prayerIndex === index
                    ? underline
                    : ""
                }
              >
                {tomorrow ? tomorrow[name].congregation_start : "–"}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
