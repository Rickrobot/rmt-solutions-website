'use client'

import { useEffect, useRef } from 'react'

// Silent film loop behind the home page first screen (Dec 2026).
// The still picture underneath is the real first paint; the film is only
// fetched after the page has loaded, and never for visitors who have asked
// their device for reduced motion or data saving.
export default function HeroLoop({ src }) {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = navigator.connection && navigator.connection.saveData
    if (reduce || saveData) return
    const start = () => {
      video.src = src
      const p = video.play()
      if (p && p.catch) p.catch(() => {})
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [src])

  return (
    <video
      ref={ref}
      className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-1000"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={(e) => e.currentTarget.classList.remove('opacity-0')}
    />
  )
}
