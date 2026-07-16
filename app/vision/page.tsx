import { loadContent, type VisionSection } from "@/lib/content"

export default function VisionPage() {
  const sections = loadContent<VisionSection[]>("vision.json")
  return (
    <main>
      <h1>La vision</h1>
      <p className="lede">
        Issue de l&apos;interview fondateur des 15-16 juillet 2026. C&apos;est la référence : tout choix
        produit ou technique s&apos;aligne dessus. Amendements : Matteo (après relecture Ella).
      </p>
      {sections.map((s) => (
        <div className="section-block" key={s.titre}>
          <h2>{s.titre}</h2>
          {s.paragraphes.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      ))}
    </main>
  )
}
