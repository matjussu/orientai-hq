import { loadContent, type Chantier } from "@/lib/content"

const STATUT: Record<string, { label: string; cls: string }> = {
  termine: { label: "Terminé", cls: "done" },
  en_cours: { label: "En cours", cls: "doing" },
  a_venir: { label: "À venir", cls: "waiting" },
  attente: { label: "Attente go", cls: "waiting" },
  propose: { label: "Proposé", cls: "waiting" },
}

export default function ChantiersPage() {
  const chantiers = loadContent<Chantier[]>("chantiers.json")
  return (
    <main>
      <h1>Les chantiers</h1>
      <p className="lede">
        La roadmap vivante : ce qui est fait, ce qui tourne, ce qui attend une décision.
      </p>
      <ul className="plain">
        {chantiers.map((c) => (
          <li key={c.nom}>
            <div className="row">
              <strong>{c.nom}</strong>
              <span className={`badge ${STATUT[c.statut].cls}`}>{STATUT[c.statut].label}</span>
            </div>
            <p className="why">{c.horizon}</p>
            <p className="why">{c.resume}</p>
            {c.liens && (
              <p className="why">
                {c.liens.map((l, i) => (
                  <span key={l.url}>
                    {i > 0 && " · "}
                    <a href={l.url} target={l.url.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer">
                      {l.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
    </main>
  )
}
