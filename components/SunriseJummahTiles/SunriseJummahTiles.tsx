"use client"

import { useLanguage } from "@/components/Language/LanguageProvider"

export default function SunriseJummahTiles({
  sunrise,
  jumuah,
}: {
  sunrise: string
  jumuah?: string
}) {
  const { t, textProps } = useLanguage()

  const tiles = [{ label: t.prayers.sunrise, time: sunrise }]

  if (jumuah) tiles.push({ label: t.prayers.jumuah, time: jumuah })

  return (
    <dl
      className={`grid justify-items-stretch ${
        jumuah ? "lg:grid-cols-2" : "lg:grid-cols-1"
      } text-center gap-0 md:gap-3`}
    >
      {tiles.map((tile) => (
        <div
          className="bg-mosqueGreen-dark text-white p-4 lg:p-6 lg:col-auto"
          key={tile.label}
        >
          <dt {...textProps} className="text-sm lg:text-2xl font-medium">
            {tile.label}
          </dt>
          <dd className="mt-1 text-xl lg:text-5xl font-bold tracking-tight">
            {tile.time}
          </dd>
        </div>
      ))}
    </dl>
  )
}
