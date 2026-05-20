"use client"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

export function Skills() {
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

  const skillCategories = [
  {
    category: "Front-end",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Design"
    ],
  },

  {
    category: "QA Automation",
    skills: [
    "Playwright",
    "Tests End-to-End",
    "API Testing",
    "Jira",
    "Swagger",
    "CI/CD",
    "Bug Tracking",
    "Test Scenarios"
    ],
  },

  {
    category: "Design & UI",
    skills: [
      "Figma",
      "Photoshop",
      "Illustrator",
      "UI Design",
      "Responsive Design"
    ],
  },

  {
    category: "Outils & Méthodologies",
    skills: [
      "Git",
      "Docker",
      "Linux",
      "Agile/SCRUM",
      "CI/CD",
      "VS Code",
      "IntelliJ"
    ],
  },
]
  return (
    <section id="skills" ref={sectionRef} className="px-6 py-20 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className={`space-y-4 mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-4xl font-bold">Compétences techniques</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className={`group p-6 space-y-4 bg-card hover:bg-secondary/50 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                isVisible ? "animate-scale-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-lg font-semibold text-primary">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <Badge
                    key={i}
                    variant="outline"
                    className="border-border hover:bg-primary/10 hover:border-primary transition-all cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
