"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

const projects = [
  {
    id: 1,
    category: "RESTAURACJA",
    packageName: "STANDARD",
    packagePrice: "2 999 zł",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-q5UEVDLVSGkWPNWoWJE5jjcD9cmP8S.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8keokO77Zx0Me21MgJoEEDkXkuzhvr.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-adDY5oAvzNEvYDhoTQeRBcUp2s3RvR.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-UeuPr4l7jUV0zMAQGRdqOLhZ612cxz.png",
    ],
  },
  {
    id: 2,
    category: "BARBERSHOP",
    packageName: "STARTER",
    packagePrice: "1 499 zł",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-MqZgvSAiJgowKOHb7pBxIXy9jVbHlz.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xw9njkxKgdjuhCLjpfc9KZ3IYGW0hj.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-f3rLeXU8UWvR1ncyNi5omxrLNBMOfO.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-QOJe1OBWUWcFxNrPfW4nAD7035Ud2J.png",
    ],
  },
  {
    id: 3,
    category: "DETAILING",
    packageName: "PREMIUM",
    packagePrice: "od 5 499 zł",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iTNKIy5AU0c9yj70cjQdm8t3FEwOA1.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-PhTjohhdchrOrrYsmlEccasWV8P4ai.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ek3gmWUf4LDJm9fz5dyRTAmIGO5NcE.png",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FANBYxvDPVhLNGLXPfcIAUCPEzk1Ab.png",
    ],
  },
  {
    id: 4,
    category: "GABINET",
    packageName: "STANDARD",
    packagePrice: "2 999 zł",
    images: [],
  },
]

export function Portfolio() {
  const [activeProject, setActiveProject] = useState<typeof projects[0] | null>(null)

  // Block body scroll when modal is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [activeProject])

  return (
    <>
      <section id="realizacje" className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Label */}
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            — Realizacje
          </p>

        {/* Headline */}
        <h2 className="mt-4 font-serif text-3xl font-bold text-foreground md:text-4xl">
          Przykłady stron które tworzymy
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Demo stron które możemy zbudować dla Twojej firmy
        </p>

        {/* Project Cards - 4 in a row on desktop, 2 on tablet */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => project.images.length > 0 && setActiveProject(project)}
              className={`group w-full border border-foreground text-left transition-all hover:border-2 ${project.images.length === 0 ? "cursor-default" : ""}`}
            >
              {/* Image area - 280px height */}
              <div className="relative h-[280px] w-full overflow-hidden bg-[#2A2A2A]">
                {project.images.length > 0 ? (
                  <Image
                    src={project.images[0]}
                    alt={`${project.category} preview`}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/50">
                      Wkrótce
                    </span>
                  </div>
                )}
                {/* Hover overlay */}
                {project.images.length > 0 && (
                  <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/10" />
                )}
              </div>

              {/* Bottom strip - 70px height */}
              <div className="flex h-[70px] items-center justify-between border-t border-foreground bg-background px-5">
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-foreground">
                  {project.category}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                  {project.packageName}
                </span>
              </div>
            </button>
          ))}
        </div>
        </div>
      </section>

      {/* Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative flex max-h-[85vh] w-[600px] flex-col overflow-hidden bg-background"
            style={{ borderRadius: "20px" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveProject(null)}
              className="absolute right-4 top-4 z-10 text-2xl leading-none text-foreground transition-opacity hover:opacity-70"
              style={{ fontSize: "24px" }}
            >
              ×
            </button>

            {/* Modal header - sticky */}
            <div className="shrink-0 border-b border-foreground px-6 py-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-foreground">
                {activeProject.category}
              </p>
              <p className="mt-1 text-xs italic" style={{ color: "#999" }}>
                Projekt koncepcyjny
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Pakiet {activeProject.packageName.charAt(0) + activeProject.packageName.slice(1).toLowerCase()} — {activeProject.packagePrice}
              </p>
            </div>

            {/* Modal body - scrollable gallery */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="flex flex-col gap-4">
                {/* First image - same as card thumbnail */}
                <div className="relative w-full overflow-hidden rounded-lg border border-border">
                  <Image
                    src={activeProject.images[0]}
                    alt={`${activeProject.category} screenshot 1`}
                    width={1200}
                    height={800}
                    className="h-auto w-full object-cover"
                  />
                </div>
                
                {/* Additional images from array */}
                {activeProject.images.slice(1).map((src, index) => (
                  <div
                    key={index + 1}
                    className="relative w-full overflow-hidden rounded-lg border border-border"
                  >
                    <Image
                      src={src}
                      alt={`${activeProject.category} screenshot ${index + 2}`}
                      width={1200}
                      height={800}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                ))}
                
                {/* Dark placeholders for future images - only show if fewer than 4 images */}
                {activeProject.images.length < 4 && [...Array(4 - activeProject.images.length)].map((_, index) => (
                  <div
                    key={`placeholder-${index}`}
                    className="aspect-video w-full rounded-lg bg-[#2A2A2A]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
