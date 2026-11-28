"use client"

import { useEffect, useState } from "react"

export default function SlidingBanner({
  slides,
  transitionTime,
}: {
  slides: any
  transitionTime: number
}) {
  const [currentSlide, setCurrentSlide] = useState(0)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1)
    }, transitionTime * 1000)

    return () => clearInterval(interval)
  }, [currentSlide, slides, transitionTime])

  return <>{slides[currentSlide]}</>
}
