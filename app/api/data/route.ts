import { getAllPrayerTimes, getMetaData } from "@/services/MosqueDataService"

export async function GET() {
  return Response.json({
    metadata: getMetaData(),
    prayer_times: getAllPrayerTimes(),
  })
}
