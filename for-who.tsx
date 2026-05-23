"use client"

export function FinalCTA() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("kontakt")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="bg-foreground py-24">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <h2 className="font-serif text-4xl font-bold text-background md:text-5xl">
          Zamów bezpłatne demo.
        </h2>
        <p className="mt-4 text-background/70">
          Bez zobowiązań. Bez zaliczki.
        </p>
        <button
          onClick={scrollToContact}
          className="mt-10 inline-block border border-background px-10 py-4 text-sm font-medium text-background transition-opacity hover:opacity-80"
        >
          Napisz do nas →
        </button>
      </div>
    </section>
  )
}
