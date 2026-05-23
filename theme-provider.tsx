import Link from "next/link"

// Feature row labels - same order for all packages
const featureLabels = [
  "Liczba podstron",
  "Projekt graficzny",
  "Responsywność mobile",
  "Formularz kontaktowy",
  "Optymalizacja SEO",
  "Google Analytics",
  "Hosting",
  "Animacje custom",
  "Support po realizacji",
]

const packages = [
  {
    name: "Starter",
    price: "1 499 zł",
    highlighted: false,
    features: [
      { text: "Landing page (1-3 podstrony)", included: true },
      { text: "Projekt na sprawdzonym layoucie", included: true },
      { text: "Responsywność mobile", included: true },
      { text: "Formularz kontaktowy", included: true },
      { text: "Optymalizacja SEO", included: false },
      { text: "Google Analytics", included: false },
      { text: "Hosting 12 miesięcy", included: true },
      { text: "Animacje custom", included: false },
      { text: "Support po realizacji", included: false },
    ],
  },
  {
    name: "Standard",
    price: "2 999 zł",
    highlighted: true,
    features: [
      { text: "Do 5 podstron", included: true },
      { text: "Projekt 100% custom", included: true },
      { text: "Responsywność mobile", included: true },
      { text: "Formularz kontaktowy", included: true },
      { text: "Optymalizacja SEO", included: true },
      { text: "Google Analytics", included: true },
      { text: "Hosting 12 miesięcy", included: true },
      { text: "Animacje custom", included: false },
      { text: "Support po realizacji", included: false },
    ],
  },
  {
    name: "Premium",
    price: "od 5 499 zł",
    highlighted: false,
    features: [
      { text: "Bez limitu podstron", included: true },
      { text: "Projekt 100% custom", included: true },
      { text: "Responsywność mobile", included: true },
      { text: "Formularz kontaktowy", included: true },
      { text: "Zaawansowane SEO", included: true },
      { text: "Google Analytics", included: true },
      { text: "Hosting 24 miesiące", included: true },
      { text: "Animacje i interakcje custom", included: true },
      { text: "Support 3 miesiące", included: true },
    ],
  },
]

export function Services() {
  return (
    <section id="uslugi" className="py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Label */}
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          — Usługi
        </p>

        {/* Headline */}
        <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
          Pakiety
        </h2>

        {/* Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col bg-background p-8 ${
                pkg.highlighted 
                  ? "border-2 border-foreground" 
                  : "border border-foreground"
              }`}
            >
              {/* Popular badge */}
              {pkg.highlighted && (
                <div className="absolute -top-3 left-8 bg-foreground px-3 py-1 text-xs font-medium text-background">
                  Najpopularniejszy
                </div>
              )}

              {/* Package Name */}
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {pkg.name}
              </p>

              {/* Price */}
              <p className="mt-4 font-serif text-4xl font-bold text-foreground">
                {pkg.price}
              </p>

              {/* Divider */}
              <div className="my-6 h-px w-full bg-foreground/20" />

              {/* Features - fixed height rows for alignment */}
              <ul className="flex-1">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex h-10 items-center gap-3">
                    {feature.included ? (
                      <span className="w-4 shrink-0 text-sm text-foreground">✓</span>
                    ) : (
                      <span className="w-4 shrink-0 text-sm text-muted-foreground">✗</span>
                    )}
                    <span
                      className={`text-sm ${
                        feature.included
                          ? "text-foreground"
                          : "text-muted-foreground line-through"
                      }`}
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="#kontakt"
                className={`mt-8 block py-3 text-center text-sm font-medium transition-opacity hover:opacity-80 ${
                  pkg.highlighted
                    ? "bg-foreground text-background"
                    : "border border-foreground bg-background text-foreground"
                }`}
              >
                Wybierz
              </Link>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="mt-6 text-center text-sm font-medium text-foreground">
          Gabinet, restauracja, barbershop? Polecamy pakiet Standard.
        </p>
        <p className="mt-4 text-center text-sm italic text-muted-foreground">
          * Strony budowane na nowoczesnych platformach no-code — szybkie, stabilne i łatwe do edycji.
        </p>
      </div>
    </section>
  )
}
