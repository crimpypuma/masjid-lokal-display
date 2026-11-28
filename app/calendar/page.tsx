import Calendar from "@/components/Calendar/Calendar"
import {
  getAllPrayerTimes,
  getMetaData,
  getMosqueToday,
  getTimetableSource,
} from "@/services/MosqueDataService"
import { Metadata } from "next"

// Render on every request so that today's row stays highlighted
export const dynamic = "force-dynamic"

export function generateMetadata(): Metadata {
  const mosque = getMetaData()

  return {
    title: "Bönetidstabell",
    description: `Bönetidstabell för ${mosque.name}, ${mosque.address}`,
  }
}

export default function CalendarPage() {
  return (
    <div className="bg-white min-w-full min-h-screen">
      <Calendar
        prayerTimes={getAllPrayerTimes()}
        metadata={getMetaData()}
        today={getMosqueToday().format("YYYY-MM-DD")}
        source={getTimetableSource()}
      />
    </div>
  )
}
