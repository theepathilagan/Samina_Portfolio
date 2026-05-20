"use client"

import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "theepathilaganss@gmail.com",
      href: "mailto:theepathilaganss@gmail.com",
    },
    {
      icon: Phone,
      label: "Téléphone",
      value: "06 59 16 21 78",
      href: "tel:+33659162178",
    },
    {
      icon: MapPin,
      label: "Localisation",
      value: "Noisy le Grand, France",
      href: null,
    },
  ]

  return (
    <section id="contact" ref={sectionRef} className="px-6 py-20 md:py-32">
      <div className="max-w-4xl mx-auto">
        <div className={`space-y-4 mb-12 text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-4xl font-bold">Contactez-moi</h2>
          <p className="text-lg text-muted-foreground">Disponible immédiatement pour de nouvelles opportunités en Freelance</p>
        </div>

        <Card
          className={`p-8 md:p-12 space-y-8 bg-card hover:shadow-2xl transition-shadow duration-300 ${isVisible ? "animate-scale-in" : "opacity-0"}`}
          style={{ animationDelay: "0.2s" }}
        >
          <div className="grid md:grid-cols-3 gap-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="space-y-2 group">
                <div className="flex items-center gap-2 text-primary">
                  <info.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">{info.label}</span>
                </div>
                {info.href ? (
                  <a href={info.href} className="text-muted-foreground hover:text-foreground transition-colors block">
                    {info.value}
                  </a>
                ) : (
                  <p className="text-muted-foreground">{info.value}</p>
                )}
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-border">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-muted-foreground">Télétravail ou présentiel · Permis B · Véhicule personnel</p>
              <div className="flex gap-3">
                <Button
                  size="icon"
                  variant="outline"
                  asChild
                  className="hover:scale-110 transition-transform bg-transparent"
                >
                  <a href="https://github.com/theepathilagan?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  asChild
                  className="hover:scale-110 transition-transform bg-transparent"
                >
                  <a href="https://www.linkedin.com/in/samina-theepathilagan-78a645216/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <div
          className={`mt-12 text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.4s" }}
        >
          <Button size="lg" asChild className="group">
            <a href="mailto:theepathilaganss@gmail.com">
              Envoyer un message
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
