import mosque from "@/data/mosque.json"
import { DailyPrayerTime, PrayerTime } from "@/types/DailyPrayerTimeType"
import { MosqueMetadataType } from "@/types/MosqueDataType"
import moment from "moment"

const DAY_FOR_UPCOMING = parseInt(process.env.UPCOMING_PRAYER_DAY ?? "3")
const MOSQUE_TIMEZONE = process.env.MOSQUE_TIMEZONE ?? "Europe/Stockholm"
const FRIDAY = 5

const days: Record<string, string[]> = mosque.days
const delays = mosque.jamaah_minutes_after_adhan

// The calendar date at the mosque, whatever time zone the server runs in
export function getMosqueToday() {
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: MOSQUE_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())

  return moment(date, "YYYY-MM-DD")
}

function prayer(start: string, minutesToJamaah: number): PrayerTime {
  return {
    start,
    congregation_start: moment(start, "HH:mm")
      .add(minutesToJamaah, "minutes")
      .format("HH:mm"),
  }
}

// Returns undefined when the timetable has no entry for the date.
// Never substitute another day: the times would be wrong.
export function getPrayerTimesForDate(
  date: string,
): DailyPrayerTime | undefined {
  const times = days[date]

  if (!times) return undefined

  const [fajr, sunrise, zuhr, asr, maghrib, isha] = times
  const isFriday = moment(date, "YYYY-MM-DD").day() === FRIDAY

  return {
    date,
    sunrise_start: sunrise,
    fajr: prayer(fajr, delays.fajr),
    // On Fridays the congregation is Jumu'ah, at the time of the Dhuhr adhan
    zuhr: prayer(zuhr, isFriday ? 0 : delays.zuhr),
    asr: prayer(asr, delays.asr),
    maghrib: prayer(maghrib, delays.maghrib),
    isha: prayer(isha, delays.isha),
  }
}

function getDateFromToday(offset: number): string {
  return getMosqueToday().add(offset, "day").format("YYYY-MM-DD")
}

export function getPrayerTimesForToday() {
  return getPrayerTimesForDate(getDateFromToday(0))
}

export function getPrayerTimesForTomorrow() {
  return getPrayerTimesForDate(getDateFromToday(1))
}

export function getPrayerTimesForUpcomingDays(
  count: number = DAY_FOR_UPCOMING,
): DailyPrayerTime[] {
  const upcoming: DailyPrayerTime[] = []

  for (let offset = 1; offset <= count; offset++) {
    const times = getPrayerTimesForDate(getDateFromToday(offset))

    if (times) upcoming.push(times)
  }

  return upcoming
}

// Jumu'ah time for today if it is Friday, otherwise for the coming Friday
export function getNextJumuahTime(): string | undefined {
  const daysUntilFriday = (FRIDAY - getMosqueToday().day() + 7) % 7

  return getPrayerTimesForDate(getDateFromToday(daysUntilFriday))?.zuhr.start
}

export function getAllPrayerTimes(): DailyPrayerTime[] {
  return Object.keys(days)
    .sort()
    .map((date) => getPrayerTimesForDate(date) as DailyPrayerTime)
}

export function getMetaData(): MosqueMetadataType {
  return mosque.metadata
}

export function getTimetableSource(): string {
  return mosque.timetable_source
}
