import Blackout from "@/components/Blackout/Blackout"
import Clock from "@/components/Clock/Clock"
import DateDisplay from "@/components/Date/Date"
import LanguageProvider from "@/components/Language/LanguageProvider"
import MissingTimes from "@/components/MissingTimes/MissingTimes"
import MosqueMetadata from "@/components/MosqueMetadata/MosqueMetadata"
import Notice from "@/components/Notice/Notice"
import PrayerTimes from "@/components/PrayerTimes/PrayerTimes"
import ServiceWorker from "@/components/ServiceWorker/ServiceWorker"
import SlidingBanner from "@/components/SlidingBanner/SlidingBanner"
import SunriseJummahTiles from "@/components/SunriseJummahTiles/SunriseJummahTiles"
import UpcomingPrayerDayTiles from "@/components/UpcomingPrayerDayTiles/UpcomingPrayerDayTiles"
import {
  getMetaData,
  getMosqueToday,
  getNextJumuahTime,
  getPrayerTimesForToday,
  getPrayerTimesForTomorrow,
  getPrayerTimesForUpcomingDays,
} from "@/services/MosqueDataService"
import type { Metadata } from "next"

// Render on every request. A page built ahead of time would keep showing
// the build day's times.
export const dynamic = "force-dynamic"

export function generateMetadata(): Metadata {
  const mosque = getMetaData()

  return {
    title: `${mosque.name} – Bönetider`,
    description: `Bönetider för ${mosque.name}, ${mosque.address}`,
  }
}

export default function Home() {
  // Read here, on the server, and passed to the browser components
  const blackoutPeriod = parseInt(process.env.BLACKOUT_PERIOD ?? "13") // minutes
  const slideTime = parseInt(process.env.SLIDE_TRANSITION_TIME ?? "7") // seconds
  const languageTime = parseInt(process.env.LANGUAGE_ROTATION_TIME ?? "15") // seconds

  const today = getPrayerTimesForToday()
  const tomorrow = getPrayerTimesForTomorrow()
  const mosqueMetadata = getMetaData()

  const slides = today
    ? [
        <SunriseJummahTiles
          sunrise={today.sunrise_start}
          jumuah={getNextJumuahTime()}
          key="sunrise_jumuah"
        />,
        ...getPrayerTimesForUpcomingDays().map((times) => (
          <UpcomingPrayerDayTiles times={times} key={times.date} />
        )),
      ]
    : []

  return (
    <LanguageProvider rotationTime={languageTime}>
      <main className="md:p-5">
        <div className="md:grid md:grid-cols-8">
          <div className="md:col-span-3">
            <div className="p-4 md:p-6">
              <Clock />
            </div>
            <div className="p-4 md:p-6">
              <DateDisplay today={getMosqueToday().format("YYYY-MM-DD")} />
            </div>
            <div className="p-4 md:p-6">
              <MosqueMetadata metadata={mosqueMetadata} />
            </div>
            <div className="hidden md:p-6 md:block">
              <Notice />
            </div>
          </div>
          <div className="p-4 md:p-6 md:col-span-5">
            {today ? (
              <PrayerTimes today={today} tomorrow={tomorrow} />
            ) : (
              <MissingTimes />
            )}
          </div>
        </div>
        {slides.length > 0 ? (
          <div className="p-4 md:p-6">
            <SlidingBanner slides={slides} transitionTime={slideTime} />
          </div>
        ) : null}
        <ServiceWorker />
      </main>
      {today ? (
        <Blackout prayerTimeToday={today} blackoutPeriod={blackoutPeriod} />
      ) : null}
    </LanguageProvider>
  )
}
