import type { Metadata } from "next"
import Link from "next/link"
import "./globals.css"

export const metadata: Metadata = {
  title: "QG - OrientAI",
  description: "Quartier general du projet : vision, decisions, chantiers, activite.",
  robots: { index: false, follow: false },
}

const NAV = [
  { href: "/", label: "Tableau de bord" },
  { href: "/vision", label: "Vision" },
  { href: "/decisions", label: "Décisions" },
  { href: "/chantiers", label: "Chantiers" },
  { href: "/activite", label: "Activité" },
  { href: "/noms", label: "Noms" },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <div className="shell">
          <header className="topbar">
            <div className="wordmark">QG <span>OrientAI</span></div>
            <nav>
              {NAV.map((item) => (
                <Link key={item.href} href={item.href}>{item.label}</Link>
              ))}
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
