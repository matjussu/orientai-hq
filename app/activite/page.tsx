import { loadContent, type Activity } from "@/lib/content"

export default function ActivitePage() {
  const activity = loadContent<Activity>("activity.json")
  return (
    <main>
      <h1>Activité</h1>
      <p className="lede">
        Les pull requests des deux dépôts (backend IA et plateforme), synchronisées le{" "}
        {activity.genere_le}.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Dépôt</th>
              <th>PR</th>
              <th>Titre</th>
              <th>État</th>
              <th>Mergée le</th>
            </tr>
          </thead>
          <tbody>
            {activity.prs.map((pr) => (
              <tr key={`${pr.repo}#${pr.number}`}>
                <td>{pr.repo}</td>
                <td>
                  <a href={pr.url} target="_blank" rel="noopener noreferrer">
                    #{pr.number}
                  </a>
                </td>
                <td>{pr.title}</td>
                <td>
                  <span className={`badge ${pr.state === "MERGED" ? "done" : pr.state === "OPEN" ? "doing" : "waiting"}`}>
                    {pr.state === "MERGED" ? "Mergée" : pr.state === "OPEN" ? "Ouverte" : pr.state}
                  </span>
                </td>
                <td>{pr.mergedAt ? pr.mergedAt.slice(0, 10) : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
