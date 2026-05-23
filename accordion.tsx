const testimonials = [
  {
    quote: "Strona przyciąga klientów od pierwszego dnia. Profesjonalne podejście i szybka realizacja.",
    name: "Anna K.",
    business: "Gabinet Kosmetyczny",
    city: "Kraków",
  },
  {
    quote: "W końcu mamy stronę, która oddaje charakter naszej restauracji. Polecam każdemu.",
    name: "Marek W.",
    business: "Restauracja Primo",
    city: "Warszawa",
  },
  {
    quote: "Świetna komunikacja i efekt końcowy powyżej oczekiwań. Klienci chwalą nową stronę.",
    name: "Tomasz B.",
    business: "Barbershop Kings",
    city: "Wrocław",
  },
]

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Label */}
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          — Opinie
        </p>

        {/* Headline */}
        <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
          Co mówią klienci
        </h2>

        {/* Testimonial Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="flex flex-col border border-foreground bg-background p-8"
            >
              {/* Quote mark */}
              <span className="font-serif text-4xl text-foreground/20">&ldquo;</span>
              
              {/* Quote text */}
              <p className="mt-2 flex-1 font-serif text-lg italic leading-relaxed text-foreground">
                {testimonial.quote}
              </p>

              {/* Author info */}
              <div className="mt-6 border-t border-foreground/20 pt-4">
                <p className="text-sm font-medium text-foreground">
                  {testimonial.name}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {testimonial.business}, {testimonial.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
