"use client"

import { Code2, TestTube2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

const roles = [
  {
    icon: Code2,
    title: "Développement Front-end",
    description:
      "Je développe des interfaces web interactives et dynamiques avec React et Next.js. Je traduis des besoins fonctionnels en applications concrètes, rapides et bien structurées. Mon objectif est de créer des produits simples à utiliser, efficaces et faciles à faire évoluer dans le temps.",
    image: "/modern-web-development-code-editor-react-typescrip.jpg",
  },
  {
    icon: TestTube2, 
    title: "QA Automation (Playwright)",
    description:
      "Je mets en place des tests automatisés pour vérifier que les fonctionnalités critiques d’une application fonctionnent correctement. Avec Playwright, je simule des parcours utilisateurs réels pour détecter les bugs avant les utilisateurs et sécuriser les mises en production.",
    image: "/image.png",
  },
]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden"
      style={{ backgroundColor: "var(--secondary20)" }} // Fond bleu marine 20%
    >
      {/* Cercles flous en fond */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center">
        {/* Titre de section */}
        <div
          className={`space-y-4 mb-12 transition-all duration-700 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            À propos
          </h2>
        </div>

        {/* Carte centrée */}
        <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto">
          {roles.map((role, index) => (
            <Card
              key={index}
              className={`group overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                isVisible ? "animate-scale-in" : "opacity-0"
              }`}
              style={{
                backgroundColor: "var(--secondary20)", // Fond carte
                border: "4px solid var(--ring50)",       // Bordure verte 50%
                animationDelay: `${index * 0.2}s`,
              }}
            >
              {/* Image réduite */}
                <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl">
                  <Image
                    src={role.image || "/placeholder.svg"}
                    alt={role.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

              {/* Contenu texte */}
              <div className="p-8 space-y-4 text-center text-white">
                <div className="h-12 w-12 rounded-lg bg-green-500 flex items-center justify-center mx-auto group-hover:bg-green-400 transition-colors">
                  <role.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-3xl font-extrabold">{role.title}</h3>
                <p className="text-lg leading-relaxed">{role.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
