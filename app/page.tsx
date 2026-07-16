import Link from "next/link"
import { loadContent, type Projet, type Decision, type Chantier, type Activity } from "@/lib/content"

const STATUT_CHANTIER: Record<string, { label: string; cls: string }> = {
  termine: { label: "Terminé", cls: "done" },
  en_cours: { label: "En cours", cls: "doing" },
  a_venir: { label: "À venir", cls: "waiting" },
  attente: { label: "Attente go", cls: "waiting" },
}

export default function Dashboard() {
  const projet = loadContent<Projet>("projet.json")
  const decisions = loadContent<Decision[]>("decisions.json")
  const chantiers = loadContent<Chantier[]>("chantiers.json")
  const activity = loadContent<Activity>("activity.json")

  const ouvertes = decisions.filter((d) => d.statut === "ouvert")
  const actifs = chantiers.filter((c) => c.statut === "en_cours")
  const dernieresPrs = activity.prs.slice(0, 5)

  return (
    <main>
      <h1>Où en est le projet</h1>
      <p className="lede">
        Phase actuelle : <strong>{projet.phase}</strong>
        <br />
        Jalon central : {projet.jalon_central}
      </p>

      <h2>Métriques clés</h2>
      <div className="grid">
        {projet.metriques.map((m) => (
          <div className="card" key={m.label}>
            <h3>{m.label}</h3>
            <div className="stat">
              {m.valeur}
              {m.note && <small>{m.note}</small>}
            </div>
          </div>
        ))}
      </div>

      <h2>En attente d&apos;une action humaine</h2>
      <ul className="plain">
        {projet.attentes.map((a) => (
          <li key={a.quoi} className="row">
            <span>{a.quoi}</span>
            <span className="who">{a.qui}</span>
          </li>
        ))}
      </ul>

      <h2>Décisions ouvertes ({ouvertes.length})</h2>
      <ul className="plain">
        {ouvertes.map((d) => (
          <li key={d.titre}>
            <div className="row">
              <strong>{d.titre}</strong>
              <span className="badge open">Ouvert</span>
            </div>
            <p className="why">{d.pourquoi}</p>
          </li>
        ))}
      </ul>
      <p className="footnote">
        Toutes les décisions et leur pourquoi : <Link href="/decisions">page Décisions</Link>.
      </p>

      <h2>Chantiers actifs</h2>
      <ul className="plain">
        {actifs.map((c) => (
          <li key={c.nom}>
            <div className="row">
              <strong>{c.nom}</strong>
              <span className={`badge ${STATUT_CHANTIER[c.statut].cls}`}>{STATUT_CHANTIER[c.statut].label}</span>
            </div>
            <p className="why">{c.resume}</p>
          </li>
        ))}
      </ul>

      <h2>Dernière activité (PRs)</h2>
      <ul className="plain">
        {dernieresPrs.map((pr) => (
          <li key={`${pr.repo}#${pr.number}`} className="row">
            <span>
              <a href={pr.url} target="_blank" rel="noopener noreferrer">
                {pr.repo} #{pr.number}
              </a>{" "}
              {pr.title}
            </span>
            <span className={`badge ${pr.state === "MERGED" ? "done" : pr.state === "OPEN" ? "doing" : "waiting"}`}>
              {pr.state === "MERGED" ? "Mergée" : pr.state === "OPEN" ? "Ouverte" : pr.state}
            </span>
          </li>
        ))}
      </ul>
      <p className="footnote">
        Fil complet : <Link href="/activite">page Activité</Link>. Dernière synchronisation GitHub : {activity.genere_le}.
      </p>
    </main>
  )
}
