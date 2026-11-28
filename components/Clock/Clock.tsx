"use client"

import moment from "moment"
import { useEffect, useState } from "react"

export default function Clock({ darkMode = false }: { darkMode?: boolean }) {
  const format = "HH:mm"
  // Filled in by the browser, so the server's clock is never shown
  const [time, setTime] = useState("")

  useEffect(() => {
    setTime(moment().format(format))

    const interval = setInterval(() => {
      setTime(moment().format(format))
    }, 1000)

    return () => clearInterval(interval)
  }, [format])

  return (
    <div
      className={`${
        !darkMode ? "bg-white" : ""
      } p-7 text-center md:text-left md:w-fit`}
    >
      <time
        className={`text-5xl md:text-8xl font-bold ${
          !darkMode ? "text-mosqueGreen" : "text-gray-500"
        }`}
      >
        {time}
      </time>
    </div>
  )
}
