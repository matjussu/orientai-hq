import { loadContent, type Decision } from "@/lib/content"

export default function DecisionsPage() {
  const decisions = loadContent<Decision[]>("decisions.json")
  return (
    <main>
      <h1>Journal des décisions</h1>
      <p className="lede">
        Chaque arbitrage avec sa date, qui l&apos;a pris, et surtout son pourquoi : pour ne jamais
        re-débattre une décision déjà prise sans savoir ce qui l&apos;a motivée.
      </p>
      <ul className="plain">
        {decisions.map((d) => (
          <li key={`${d.date}-${d.titre}`}>
            <div className="row">
              <strong>{d.titre}</strong>
              <span className={`badge ${d.statut === "acte" ? "done" : "open"}`}>
                {d.statut === "acte" ? "Acté" : "Ouvert"}
              </span>
            </div>
            <p className="why">
              {d.date} · {d.qui}
            </p>
            <p className="why">{d.pourquoi}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
