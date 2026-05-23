"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

const stats = [
  { value: 48, suffix: "h", label: "demo gotowe", benefit: "Widzisz stronę zanim zapłacisz" },
  { value: 14, suffix: " dni", label: "średni czas realizacji", benefit: "Od projektu do wdrożenia" },
  { value: 0, suffix: " zł", label: "zaliczka za demo", benefit: "Płacisz tylko gdy jesteś zadowolony" },
]

export function Hero() {
  const [mounted, setMounted] = useState(false)
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    setMounted(true)
    
    // Count up animation
    const duration = 1500
    const steps = 60
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      setCounts(stats.map((stat) => {
        const progress = Math.min(step / steps, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        return Math.round(stat.value * eased)
      }))
      if (step >= steps) clearInterval(timer)
    }, interval)

    return () => clearInterval(timer)
  }, [])

  const headlineWords = ["Strony", "które", "zamykają", "klientów."]

  return (
    <section className="relative flex min-h-screen pt-16">
      <div className="mx-auto flex w-full max-w-7xl px-6 lg:px-8">
        {/* Left Side - 55% */}
        <div className="flex w-full flex-col justify-center py-20 lg:w-[55%] lg:pr-16">
          {/* Label */}
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Studio webowe · Bielsko-Biała
          </p>

          {/* Headline with staggered fade */}
          <h1 className="mt-6 font-serif text-5xl font-bold leading-[1.1] text-foreground md:text-6xl lg:text-7xl">
            {headlineWords.map((word, i) => (
              <span
                key={i}
                className="inline-block transition-opacity duration-500"
                style={{
                  opacity: mounted ? 1 : 0,
                  transitionDelay: `${i * 100}ms`,
                }}
              >
                {word}
                {i < headlineWords.length - 1 && (
                  <span>&nbsp;</span>
                )}
                {(i === 1 || i === 2) && <br className="hidden lg:block" />}
              </span>
            ))}
          </h1>

          {/* Horizontal line */}
          <div className="mt-8 h-px w-20 bg-foreground" />

          {/* Sub text */}
          <p className="mt-6 text-base text-muted-foreground md:text-lg">
            Strony dla gabinetów, restauracji i lokalnych firm — które faktycznie przynoszą klientów.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#kontakt"
              className="bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Zamów bezpłatne demo →
            </Link>
            <Link
              href="#realizacje"
              className="text-sm font-medium text-foreground transition-opacity hover:opacity-60"
            >
              Zobacz realizacje →
            </Link>
          </div>
        </div>

        {/* Right Side - 45% */}
        <div className="relative hidden w-[45%] lg:flex">
          {/* Vertical divider */}
          <div className="absolute left-0 top-1/2 h-2/3 w-px -translate-y-1/2 bg-foreground" />

          {/* Large watermark */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 select-none font-serif text-[20rem] font-bold leading-none text-foreground/5">
            01
          </div>

          {/* Stats */}
          <div className="relative z-10 flex flex-col justify-center pl-16">
            {stats.map((stat, index) => (
              <div key={stat.label}>
                <div className="py-6">
                  <p className="font-serif text-4xl font-bold text-foreground">
                    {counts[index]}{stat.suffix}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground/70">
                    {stat.benefit}
                  </p>
                </div>
                {index < stats.length - 1 && (
                  <div className="h-px w-16 bg-foreground/20" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
