export interface DailyPrayerTime {
  date: string // YYYY-MM-DD
  sunrise_start: string
  fajr: PrayerTime
  zuhr: PrayerTime
  asr: PrayerTime
  maghrib: PrayerTime
  isha: PrayerTime
}

export interface PrayerTime {
  start: string
  congregation_start: string
}
