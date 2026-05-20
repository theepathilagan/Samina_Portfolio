"use client"

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useEffect, useState } from "react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float"
          style={{ animationDuration: "8s" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDuration: "10s", animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className={`order-2 md:order-1 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-3xl opacity-20 animate-float" />
            <div className="relative rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <Image
                src="/22669880-5673-4C18-8A84-AAC39F53719D_1_105_c.jpeg"
                alt="Samina Theepathilagan"
                width={500}
                height={500}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>

        <div className={`space-y-8 order-1 md:order-2 ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent animate-gradient">
              Samina Theepathilagan
            </h1>

            <p className="text-xl md:text-2xl text-primary font-semibold">
              Développeuse Front-end & QA Automation 
            </p>

            <p className="text-sm text-muted-foreground">
              React • Next.js • TypeScript • Tailwind • Playwright • Git
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                Disponible pour missions freelance
              </span>
            </div>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Je développe des applications web modernes avec React et Next.js, et j’automatise les tests
            end-to-end avec Playwright afin de garantir des interfaces fiables, performantes et sans bugs.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              size="icon"
              variant="outline"
              className="rounded-full hover:bg-primary/10 hover:border-primary transition-all bg-transparent"
            >
              <a href="mailto:theepathilagans@gmail.com" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="rounded-full hover:bg-primary/10 hover:border-primary transition-all bg-transparent"
            >
              <a
                href="https://www.linkedin.com/in/samina-theepathilagan-78a645216/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="rounded-full hover:bg-primary/10 hover:border-primary transition-all bg-transparent"
            >
              <a
                href="https://github.com/theepathilagan?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild className="group">
              <a href="#contact">
                Me contacter
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="group bg-transparent">
              <a href="#projects">
                Voir mes projets
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </Button>
          </div>

          <div className="pt-12">
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <span className="text-sm">Découvrir</span>
              <ArrowDown className="h-4 w-4 animate-bounce group-hover:translate-y-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
