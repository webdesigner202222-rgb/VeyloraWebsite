const industries = [
  "Gabinety",
  "Restauracje",
  "Barbershopy",
  "Detailing",
  "Kancelarie",
  "Siłownie",
]

export function ForWho() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Label */}
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          — Dla kogo
        </p>

        {/* Headline */}
        <h2 className="mt-4 font-serif text-2xl font-bold text-foreground md:text-3xl">
          Tworzymy strony dla:
        </h2>

        {/* Industry Pills */}
        <div className="mt-8 flex flex-wrap gap-3">
          {industries.map((industry) => (
            <span
              key={industry}
              className="border border-foreground px-5 py-2 text-sm font-medium text-foreground"
            >
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
