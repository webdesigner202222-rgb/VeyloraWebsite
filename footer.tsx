"use client"

import { useState } from "react"

const faqItems = [
  {
    question: "Czy mogę sam edytować treść strony?",
    answer: "Aktualizacje treści realizujemy na życzenie w ramach pakietu support lub jako płatna usługa dodatkowa (99 zł/h). Dzięki temu strona zawsze wygląda profesjonalnie.",
  },
  {
    question: "Co się dzieje po 12 miesiącach hostingu?",
    answer: "Po roku bezpłatnego hostingu możesz przedłużyć usługę na kolejny okres lub przenieść stronę na własny hosting. Pomożemy w obu przypadkach i zapewnimy płynne przejście.",
  },
  {
    question: "Czy strona będzie moja własnością?",
    answer: "Tak, po opłaceniu całości projektu strona przechodzi na Twoją własność. Otrzymujesz pełne prawa do projektu graficznego i kodu strony.",
  },
  {
    question: "Jak wygląda płatność?",
    answer: "Płatność dzielimy na dwie części: 50% zaliczki po akceptacji demo i 50% po wdrożeniu strony. Akceptujemy przelewy bankowe oraz płatności online.",
  },
  {
    question: "Czy robicie sklepy internetowe?",
    answer: "Obecnie specjalizujemy się w stronach wizytówkowych i landing page&apos;ach. Jeśli potrzebujesz prostego sklepu z kilkoma produktami, chętnie porozmawiamy o możliwościach.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Label */}
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          — FAQ
        </p>

        {/* Headline */}
        <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
          Częste pytania
        </h2>

        {/* FAQ Items */}
        <div className="mt-12 space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="border border-foreground bg-background"
            >
              <button
                onClick={() => toggleItem(index)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="pr-4 text-sm font-medium text-foreground">
                  {item.question}
                </span>
                <span className="shrink-0 text-lg text-foreground">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="border-t border-foreground/20 px-6 pb-6 pt-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
