import { loadContent, type Nom } from "@/lib/content"

export default function NomsPage() {
  const noms = loadContent<Nom[]>("noms.json")
  const top = noms.filter((n) => n.top).sort((a, b) => (a.top! - b.top!))
  const autres = noms.filter((n) => !n.top)

  return (
    <main>
      <h1>Le futur nom</h1>
      <p className="lede">
        Cadrage acté le 16/07 : nom de marque évocateur, en français. 16 candidats vérifiés
        (domaines en autoritaire, collisions par recherche web). Prochaine étape : Matteo et Ella
        présélectionnent 3 noms, puis recherche d&apos;antériorité INPI manuelle (classes 9, 35, 41, 42)
        avant tout dépôt.
      </p>

      <h2>Nom retenu</h2>
      <p className="why">
        <strong>Clairière</strong> pour la marque, <strong>Claire</strong> pour le modèle qui répond.
        Choisi par Matteo et Ella le 04/10/2026 (voir le journal des décisions). Les candidats
        ci-dessous restent comme trace du travail de recherche.
      </p>

      <h2>Top 5 proposé (juillet)</h2>
      <ul className="plain">
        {top.map((n) => (
          <li key={n.nom}>
            <div className="row">
              <strong>
                {n.top}. {n.nom}
              </strong>
              <span className="who">.fr {n.fr}</span>
            </div>
            <p className="why">{n.evocation}</p>
            <p className="why">{n.avis}</p>
          </li>
        ))}
      </ul>

      <h2>Les autres candidats</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Évocation</th>
              <th>.fr</th>
              <th>Collisions</th>
              <th>Avis</th>
            </tr>
          </thead>
          <tbody>
            {autres.map((n) => (
              <tr key={n.nom}>
                <td><strong>{n.nom}</strong></td>
                <td>{n.evocation}</td>
                <td>{n.fr}</td>
                <td>{n.collisions}</td>
                <td>{n.avis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="footnote">
        Aucune ligne ne constitue une recherche d&apos;antériorité INPI (la base bloque les requêtes
        automatisées) : vérification manuelle obligatoire sur les finalistes avant dépôt.
      </p>
    </main>
  )
}
