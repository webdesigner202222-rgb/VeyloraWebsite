const steps = [
  { 
    number: "01", 
    title: "Kontakt w 24h",
    description: "Odpowiadamy na każde zapytanie w ciągu doby. Omawiamy Twoje potrzeby i dobieramy najlepsze rozwiązanie."
  },
  { 
    number: "02", 
    title: "Demo w 48h",
    description: "Przygotowujemy wstępny projekt strony bez zobowiązań. Zobaczysz jak może wyglądać Twoja strona zanim zapłacisz."
  },
  { 
    number: "03", 
    title: "Zaliczka 50%",
    description: "Po akceptacji demo wpłacasz połowę kwoty. Reszta płatna dopiero po wdrożeniu i Twojej finalnej akceptacji."
  },
  { 
    number: "04", 
    title: "Live w 14 dni",
    description: "Realizujemy projekt i wdrażamy stronę. Otrzymujesz działającą stronę gotową do pozyskiwania klientów."
  },
]

export function Process() {
  return (
    <section id="proces" className="border-y border-foreground bg-secondary py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Label */}
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          — Proces
        </p>

        {/* Headline */}
        <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
          Jak pracujemy
        </h2>

        {/* Steps */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div 
                  className="absolute top-6 hidden h-px bg-foreground/30 lg:block" 
                  style={{ left: "4rem", right: "-1.5rem" }} 
                />
              )}
              
              <div className="border border-foreground bg-background p-6">
                <span className="font-serif text-3xl font-bold text-foreground">
                  {step.number}
                </span>
                <p className="mt-4 text-sm font-medium text-foreground">
                  {step.title}
                </p>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
