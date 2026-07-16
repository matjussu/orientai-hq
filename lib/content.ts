import { readFileSync } from "node:fs"
import { join } from "node:path"

/**
 * Le dossier content/ est LA source canonique partagee du projet
 * (decision 16/07) : le vault Jarvis pointe ici, pas l'inverse.
 * Toute mise a jour passe par un commit (traçabilite git).
 */
export function loadContent<T>(file: string): T {
  const raw = readFileSync(join(process.cwd(), "content", file), "utf-8")
  return JSON.parse(raw) as T
}

export type Projet = {
  phase: string
  jalon_central: string
  maj: string
  metriques: { label: string; valeur: string; note?: string }[]
  attentes: { qui: string; quoi: string }[]
}

export type Decision = {
  date: string
  titre: string
  statut: "acte" | "ouvert"
  qui: string
  pourquoi: string
}

export type Chantier = {
  nom: string
  statut: "termine" | "en_cours" | "a_venir" | "attente"
  horizon: string
  resume: string
  liens?: { label: string; url: string }[]
}

export type VisionSection = { titre: string; paragraphes: string[] }

export type Nom = {
  nom: string
  evocation: string
  fr: string
  com: string
  collisions: string
  avis: string
  top?: number
}

export type ActivityItem = {
  repo: string
  number: number
  title: string
  state: string
  mergedAt: string | null
  url: string
}

export type Activity = { genere_le: string; prs: ActivityItem[] }
