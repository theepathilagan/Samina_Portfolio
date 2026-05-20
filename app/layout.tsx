import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Samina Theepathilagan - Développeuse Front-end & QA Automation",
  description:
    "Portfolio de Samina Theepathilagan, Développeuse Front-end spécialisée React / Next.js et QA Automation avec Playwright",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={`${geist.className} antialiased overflow-x-hidden`}>
        <div className="w-full min-h-screen">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </div>

        <Analytics />
      </body>
    </html>
  )
}