"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, TrendingUp } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function Experience() {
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

  const experiences = [
    {
    title: "QA Automation",
    company: "TTC TESTING FRANCE",
    location: "Paris",
    period: "Mars 2025 - Présent",
    description: [
      "Mise en place et maintenance de tests automatisés end-to-end avec Playwright afin de sécuriser les parcours utilisateurs critiques.",
      "Automatisation des scénarios de tests fonctionnels pour les modules de gestion des stocks, commandes et produits.",
      "Validation de la stabilité et de la fiabilité des applications avant mise en production.",
      "Détection, analyse et suivi des anomalies afin d’améliorer la qualité logicielle des livrables.",
      "Vérification des échanges de données et des intégrations API pour garantir le bon fonctionnement des systèmes.",
      "Collaboration avec les équipes produit et techniques dans un environnement Agile afin d’assurer la qualité continue des fonctionnalités.",
      "Participation à l’amélioration des processus QA et à l’intégration des tests automatisés dans le cycle de développement."
    ],
    technologies: [
      "Playwright",
      "TypeScript",
      "API REST",
      "Git",
      "Jira",
      "Docker",
      "Swagger"
    ],
    highlight: true,
    },
    {
      title: "Alternance Développement Web",
      company: "CEGID",
      location: "Boulogne-Billancourt",
      period: "Septembre 2022 - Août 2024",
      description: [
        "Développement de nouvelles fonctionnalités pour l’application interne Cegid Isie en collaboration avec les équipes produit.",
        "Analyse fonctionnelle des besoins utilisateurs et planification des tâches en méthodologie Agile (SCRUM).",
        "Maintenance corrective et évolutive des applications afin d’assurer la stabilité et le bon fonctionnement des outils internes.",    
        "Identification et correction proactive des dysfonctionnements pour améliorer les performances et la fiabilité des applications.",    
        "Application des bonnes pratiques de sécurité applicative afin de garantir la conformité aux standards de sécurité.",  
        "Participation active aux revues de code et partage des bonnes pratiques pour améliorer la qualité du code.",   
        "Documentation technique du code et des fonctionnalités pour faciliter la maintenabilité et le suivi des projets.",
        "Communication des risques et difficultés liés aux délais, performances et qualité auprès des équipes."
      ],
      technologies: [
        "TypeScript", 
        "Java", 
        "Angular", 
        "Spring Boot", 
        "Visual Studio Code",
        "IntelliJ", 
        "PostgreSQL", 
        "Git "],
      highlight: false,
    },
    {
      title: "Stage Développeuse Web",
      company: "TS CONSULTING",
      location: "Paris",
      period: "Mars 2022 - Avril 2022",
      description: [
        "Participation au développement d’un site web dédié aux énergies renouvelables produites en France.",
        "Création et intégration des interfaces web pour afficher les données liées à la production énergétique.",
        "Développement et consommation de webservices permettant de récupérer et afficher les données de production éolienne en France.",
        "Correction de bugs et amélioration du fonctionnement global des fonctionnalités existantes.",
        "Installation et configuration d’un environnement WordPress pour la création d’un site web.",
        "Création d’un thème WordPress personnalisé avec Underscore afin d’adapter le design et la structure du site aux besoins du projet.",
        "Intégration des contenus, personnalisation des pages et optimisation de l’affichage responsive.",
        "Participation à la mise en production et au déploiement du site web."
      ],
      technologies: [
        "Gitlab", 
        "Node JS (Express JS)", 
        "React",  
        "J2EE (Spring Boot)" , 
        "PHP",
        "HTML5",
        "CSS"],
      highlight: false,
    },
  {
      title: "Projets Personnels",
      company: "Visiplus & Doranco",
      location: "Paris",
      period: "Décembre 2020 - Juin 2022",
      description: [
        "Conception et réalisation d’interfaces web et mobile en responsive design.",
        "Création de maquettes UI/UX afin de définir l’organisation des pages et l’expérience utilisateur.",
        "Développement de sites web responsives adaptés aux différents supports (desktop, tablette et mobile).",
        "Intégration des contenus et mise en place des éléments visuels pour améliorer l’ergonomie des interfaces.",
        "Participation à la création de supports multimédias et réalisation de montages vidéo pour enrichir la communication visuelle des projets.",
        "Rédaction d’un cahier des charges fonctionnel afin de structurer les besoins, objectifs et fonctionnalités des projets web.",
        "Organisation des différentes étapes du projet, de la conception jusqu’à la réalisation finale du site.",
        "Amélioration progressive des compétences en intégration front-end, responsive design et gestion de projet web."
      ],
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Responsive Design",
        "Figma",
        "WordPress",
        "Montage Vidéo"
      ],
      highlight: false,
    }
  ]

  return (
    <section id="experience" ref={sectionRef} className="px-6 py-20 md:py-32 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className={`space-y-4 mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-3xl md:text-4xl font-bold">Expérience professionnelle</h2>
          <p className="text-lg text-muted-foreground">Plus de 3 ans d'expérience en développement web et en Automatisation</p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className={`group p-6 md:p-8 space-y-6 bg-card hover:shadow-xl transition-all duration-300 hover:scale-[1.02] ${
                exp.highlight ? "border-2 border-primary/50" : ""
              } ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {exp.highlight && (
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <TrendingUp className="h-4 w-4" />
                  <span>Poste actuel</span>
                </div>
              )}

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <h3 className="text-2xl font-semibold">{exp.title}</h3>
                    <span className="text-sm text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="text-lg text-primary">
                    {exp.company} · {exp.location}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 ml-16">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
                    <span className="text-primary mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

            <div className="flex flex-wrap gap-2 ml-16 max-md:ml-0">
              {exp.technologies.slice(0, 6).map((tech, i) => (
                <Badge
                  key={i}
                  variant="secondary"
                  className="text-xs bg-primary/10 text-primary hover:bg-primary/20 transition-colors whitespace-nowrap"
                >
                  {tech}
                </Badge>
              ))}

              {exp.technologies.length > 6 && (
                <span className="text-xs text-muted-foreground">
                  +{exp.technologies.length - 6}
                </span>
              )}
            </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
