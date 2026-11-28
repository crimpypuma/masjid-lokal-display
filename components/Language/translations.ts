export type Language = "sv" | "ar"

export const translations = {
  sv: {
    locale: "sv-SE",
    prayers: {
      fajr: "Fajr",
      sunrise: "Shuruk",
      zuhr: "Dhohr",
      asr: "Asr",
      maghrib: "Magrib",
      isha: "Ishaa",
      jumuah: "Jumu'ah",
    },
    prayerTime: "Bön",
    adhan: "Adhan",
    jamaah: "Jama'ah",
    tomorrow: "Imorgon",
    jamaahTimes: "Jama'ah-tider",
    silencePhone:
      "Se till att din mobiltelefon är på ljudlöst i bönerummet.",
    missingTimes: "Bönetider saknas för idag.",
    hijriMonths: [
      "Muharram",
      "Safar",
      "Rabi al-awwal",
      "Rabi al-thani",
      "Jumada al-ula",
      "Jumada al-akhira",
      "Rajab",
      "Sha'ban",
      "Ramadan",
      "Shawwal",
      "Dhu al-qi'da",
      "Dhu al-hijja",
    ],
  },
  ar: {
    // Western digits, so dates match the prayer times
    locale: "ar-u-nu-latn",
    prayers: {
      fajr: "الفجر",
      sunrise: "الشروق",
      zuhr: "الظهر",
      asr: "العصر",
      maghrib: "المغرب",
      isha: "العشاء",
      jumuah: "الجمعة",
    },
    prayerTime: "الصلاة",
    adhan: "الأذان",
    jamaah: "الإقامة",
    tomorrow: "غدًا",
    jamaahTimes: "أوقات الإقامة",
    silencePhone: "يرجى وضع الهاتف المحمول على الوضع الصامت في المصلى.",
    missingTimes: "لا تتوفر أوقات الصلاة لهذا اليوم.",
    hijriMonths: [
      "محرم",
      "صفر",
      "ربيع الأول",
      "ربيع الآخر",
      "جمادى الأولى",
      "جمادى الآخرة",
      "رجب",
      "شعبان",
      "رمضان",
      "شوال",
      "ذو القعدة",
      "ذو الحجة",
    ],
  },
}

// date is a calendar date as YYYY-MM-DD, formatted without time zone shifts
export function formatDate(
  date: string,
  language: Language,
  options: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat(translations[language].locale, {
    ...options,
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`))
}
