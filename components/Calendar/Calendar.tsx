import { DailyPrayerTime } from "@/types/DailyPrayerTimeType"
import { MosqueMetadataType } from "@/types/MosqueDataType"
import moment from "moment"
import { Fragment } from "react"

const COLUMNS = [
  { sv: "Fajr", ar: "الفجر", prayer: "fajr" },
  { sv: "Shuruk", ar: "الشروق", prayer: "sunrise" },
  { sv: "Dhohr", ar: "الظهر", prayer: "zuhr" },
  { sv: "Asr", ar: "العصر", prayer: "asr" },
  { sv: "Magrib", ar: "المغرب", prayer: "maghrib" },
  { sv: "Ishaa", ar: "العشاء", prayer: "isha" },
] as const

function formatMonth(date: string) {
  const month = new Intl.DateTimeFormat("sv-SE", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`))

  return month.charAt(0).toUpperCase() + month.slice(1)
}

export default function Calendar({
  prayerTimes,
  metadata,
  today,
  source,
}: {
  prayerTimes: DailyPrayerTime[]
  metadata: MosqueMetadataType
  today: string
  source: string
}) {
  const cell = "border-b border-gray-200 whitespace-nowrap p-2 text-center"

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 text-gray-900">
      <h1 className="text-2xl font-semibold leading-6">
        {metadata.name} – Bönetidstabell
      </h1>
      <p className="mt-2 text-sm text-gray-700">{metadata.address}</p>
      <p className="mt-1 text-sm text-gray-700">
        Varje tid är adhan, med jama&apos;ah under. Källa: {source}
      </p>

      <table className="mt-8 min-w-full border-separate border-spacing-0 text-sm font-medium">
        <thead>
          <tr>
            <th className="sticky top-0 bg-white border-b border-gray-300 py-3 text-left">
              Datum
            </th>
            {COLUMNS.map((column) => (
              <th
                key={column.prayer}
                className="sticky top-0 bg-white border-b border-gray-300 px-2 py-3 text-center"
              >
                {column.sv}
                <span lang="ar" dir="rtl" className="block">
                  {column.ar}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {prayerTimes.map((day, index) => (
            <Fragment key={day.date}>
              {index === 0 || day.date.endsWith("-01") ? (
                <tr>
                  <th
                    colSpan={COLUMNS.length + 1}
                    scope="colgroup"
                    className="bg-mosqueGreen py-2 pl-4 text-left text-white"
                  >
                    {formatMonth(day.date)}
                  </th>
                </tr>
              ) : null}
              <tr
                id={day.date}
                className={
                  day.date === today
                    ? "bg-mosqueGreen-highlight text-white"
                    : ""
                }
              >
                <td className="border-b border-gray-200 whitespace-nowrap text-left">
                  <a href={`#${day.date}`}>
                    {moment(day.date, "YYYY-MM-DD").format("D/M")}
                  </a>
                </td>
                {COLUMNS.map(({ prayer }) => (
                  <td key={prayer} className={cell}>
                    {prayer === "sunrise" ? (
                      day.sunrise_start
                    ) : (
                      <>
                        {day[prayer].start}
                        <span className="block font-bold">
                          {day[prayer].congregation_start}
                        </span>
                      </>
                    )}
                  </td>
                ))}
              </tr>
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}
