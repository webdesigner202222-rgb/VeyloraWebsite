"use client"

import { useState } from "react"

const industries = [
  "Gabinet medyczny",
  "Restauracja",
  "Barbershop",
  "Detailing",
  "Kancelaria",
  "Siłownia",
  "Inna",
]

const projectTypes = [
  "Nowa strona od zera",
  "Redesign istniejącej",
  "Landing page",
  "Nie wiem jeszcze",
]

const budgetOptions = [
  "Do 1 500 zł",
  "1 500 - 3 000 zł",
  "Powyżej 3 000 zł",
  "Nie wiem jeszcze",
]

export function Contact() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1
    name: "",
    companyName: "",
    industry: "",
    // Step 2
    hasWebsite: "",
    projectType: "",
    budget: "",
    // Step 3
    email: "",
    phone: "",
    additionalInfo: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("https://formspree.io/f/xdabbpjo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          companyName: formData.companyName,
          industry: formData.industry,
          hasWebsite: formData.hasWebsite,
          projectType: formData.projectType,
          budget: formData.budget,
          email: formData.email,
          phone: formData.phone,
          additionalInfo: formData.additionalInfo,
        }),
      })

      if (response.ok) {
        setSubmitStatus("success")
      } else {
        setSubmitStatus("error")
      }
    } catch {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const canProceedStep1 = formData.name && formData.companyName && formData.industry
  const canProceedStep2 = formData.hasWebsite && formData.projectType && formData.budget
  const canSubmit = formData.email

  // Success state
  if (submitStatus === "success") {
    return (
      <section id="kontakt" className="border-y border-foreground bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left */}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                — Kontakt
              </p>
              <h2 className="mt-6 font-serif text-4xl font-bold italic text-foreground md:text-5xl">
                Porozmawiajmy.
              </h2>
            </div>

            {/* Right - Success Message */}
            <div className="flex flex-col justify-center">
              <div className="border border-foreground bg-background p-8">
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  Dziękujemy!
                </h3>
                <p className="mt-4 text-muted-foreground">
                  Odezwiemy się w ciągu 24h z bezpłatnym demo dla Twojej branży.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="kontakt" className="border-y border-foreground bg-secondary py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left */}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              — Kontakt
            </p>
            <h2 className="mt-6 font-serif text-4xl font-bold italic text-foreground md:text-5xl">
              Porozmawiajmy.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Odpiszemy w 24h. Demo gotowe w 48h. Zero zobowiązań.
            </p>

            {/* Contact info */}
            <div className="mt-8 space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">lub napisz bezpośrednio</p>
                <a
                  href="mailto:kontakt.veylora@outlook.com"
                  className="text-sm font-medium text-foreground transition-opacity hover:opacity-70"
                >
                  kontakt.veylora@outlook.com
                </a>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">lub zadzwoń/napisz na WhatsApp:</p>
                <a
                  href="https://wa.me/48733994419"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-foreground transition-opacity hover:opacity-70"
                >
                  +48 733 994 419
                </a>
              </div>
            </div>
          </div>

          {/* Right - Multi-step Form */}
          <div>
            {/* Progress Indicator */}
            <div className="mb-8 flex items-center justify-center gap-0">
              {[1, 2, 3].map((step, index) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`flex h-8 w-8 items-center justify-center text-sm font-medium ${
                      currentStep >= step
                        ? "bg-foreground text-background"
                        : "border border-foreground bg-transparent text-foreground"
                    }`}
                  >
                    {step}
                  </div>
                  {index < 2 && (
                    <div
                      className={`h-px w-12 ${
                        currentStep > step ? "bg-foreground" : "bg-foreground/30"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1 */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-foreground">Opowiedz nam o sobie</h3>
                
                <div>
                  <input
                    type="text"
                    placeholder="Imię i nazwisko"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-4 text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
                
                <div>
                  <input
                    type="text"
                    placeholder="Nazwa firmy"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-4 text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
                
                <div>
                  <select
                    required
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-4 text-foreground focus:outline-none"
                  >
                    <option value="" disabled className="text-muted-foreground">
                      Branża
                    </option>
                    {industries.map((industry) => (
                      <option key={industry} value={industry} className="bg-background text-foreground">
                        {industry}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!canProceedStep1}
                  className="bg-foreground px-8 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  Dalej →
                </button>
              </div>
            )}

            {/* Step 2 */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-foreground">O Twojej stronie</h3>
                
                <div>
                  <p className="mb-3 text-sm text-muted-foreground">Czy masz już stronę internetową?</p>
                  <div className="flex gap-6">
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        name="hasWebsite"
                        value="Tak"
                        checked={formData.hasWebsite === "Tak"}
                        onChange={(e) => setFormData({ ...formData, hasWebsite: e.target.value })}
                        className="h-4 w-4 accent-foreground"
                      />
                      <span className="text-foreground">Tak</span>
                    </label>
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        name="hasWebsite"
                        value="Nie"
                        checked={formData.hasWebsite === "Nie"}
                        onChange={(e) => setFormData({ ...formData, hasWebsite: e.target.value })}
                        className="h-4 w-4 accent-foreground"
                      />
                      <span className="text-foreground">Nie</span>
                    </label>
                  </div>
                </div>
                
                <div>
                  <select
                    required
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-4 text-foreground focus:outline-none"
                  >
                    <option value="" disabled className="text-muted-foreground">
                      Czego potrzebujesz?
                    </option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-background text-foreground">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <select
                    required
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-4 text-foreground focus:outline-none"
                  >
                    <option value="" disabled className="text-muted-foreground">
                      Budżet
                    </option>
                    {budgetOptions.map((option) => (
                      <option key={option} value={option} className="bg-background text-foreground">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="border border-foreground bg-transparent px-8 py-4 text-sm font-medium text-foreground transition-opacity hover:opacity-70"
                  >
                    ← Wstecz
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!canProceedStep2}
                    className="bg-foreground px-8 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    Dalej →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-foreground">Kontakt</h3>
                
                <div>
                  <input
                    type="email"
                    placeholder="Adres email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-4 text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
                
                <div>
                  <input
                    type="tel"
                    placeholder="Numer telefonu (opcjonalnie)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border-b border-foreground bg-transparent py-4 text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
                
                <div>
                  <textarea
                    placeholder="Cokolwiek chcesz dodać..."
                    rows={3}
                    value={formData.additionalInfo}
                    onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                    className="w-full resize-none border-b border-foreground bg-transparent py-4 text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="border border-foreground bg-transparent px-8 py-4 text-sm font-medium text-foreground transition-opacity hover:opacity-70"
                  >
                    ← Wstecz
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!canSubmit || isSubmitting}
                    className="bg-foreground px-8 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {isSubmitting ? "Wysyłanie..." : "Wyślij zapytanie →"}
                  </button>
                </div>

                {submitStatus === "error" && (
                  <p className="mt-4 text-sm text-red-600">
                    Coś poszło nie tak. Napisz na kontakt.veylora@outlook.com
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
