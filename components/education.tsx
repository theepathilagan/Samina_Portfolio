import { Card } from "@/components/ui/card"
import { GraduationCap, Globe, Music, Dumbbell, BookOpen, Sparkles } from "lucide-react"

export function Education() {
  const education = [
    {
      degree: "Master Développement Web",
      school: "H3 Hitema",
      location: "Issy-les-Moulineaux",
      period: "Septembre 2022 - Août 2024",
    },
    {
      degree: "Formation Chef de Projet",
      school: "Doranco",
      location: "Paris",
      period: "Octobre 2021 - Juin 2022",
    },
    {
      degree: "Formation UX/UI Designer",
      school: "Visiplus",
      location: "Paris",
      period: "Décembre 2020 - Juin 2021",
    },
  ]

  const interests = [
  { icon: Dumbbell, label: "Sport" },
  { icon: BookOpen, label: "Lecture" },
 // { icon: Music, label: "Musique" },
  { icon: Sparkles, label: "Danse traditionnelle" },
    { icon: Globe, label: "Projets web personnels" },
  ]

  return (
    <section id="education" className="px-6 py-20 md:py-32 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="space-y-4 mb-8">
              <h2 className="text-3xl md:text-4xl font-bold">Formation</h2>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="p-6 space-y-2 bg-card">
                  <div className="flex gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="h-5 w-5 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold">{edu.degree}</h3>
                      <p className="text-sm text-primary">
                        {edu.school} · {edu.location}
                      </p>
                      <p className="text-sm text-muted-foreground">{edu.period}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <div className="space-y-4 mb-8">
              <h2 className="text-3xl md:text-4xl font-bold">Centres d'intérêt</h2>
            </div>

            <Card className="p-6 space-y-4 bg-card">
              {interests.map((interest, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <interest.icon className="h-5 w-5 text-accent" />
                  </div>
                  <p className="text-muted-foreground">{interest.label}</p>
                </div>
              ))}
            </Card>

            <Card className="p-6 space-y-3 bg-card mt-6">
              <h3 className="font-semibold">Langues</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Français</span>
                  <span className="text-sm text-primary">Courant</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Anglais</span>
                  <span className="text-sm text-primary">Intermédiaire</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
