# QG OrientAI

Quartier general interne du projet (Matteo / Ella / Jarvis) : vision, journal des decisions, chantiers, activite GitHub, shortlist de noms.

## Principe

Le dossier `content/` est LA source canonique partagee du projet (decision du 16/07/2026). Le vault de Jarvis pointe ici, pas l'inverse. Toute mise a jour passe par un commit : la trace est garantie par git.

- `content/projet.json` : phase, jalon central, metriques, actions attendues
- `content/decisions.json` : journal des decisions (date, qui, statut, pourquoi)
- `content/chantiers.json` : roadmap vivante
- `content/vision.json` : la vision fondateur (interview 15-16/07)
- `content/noms.json` : shortlist de noms verifies
- `content/activity.json` : PRs des 2 depots, regenere par `pnpm refresh` (gh CLI requis)

## Acces

Site prive, HTTP Basic via middleware. Identifiants dans les env Vercel `QG_USER` / `QG_PASSWORD` (fail-closed si absents).

## Dev

pnpm install, pnpm dev. Build : pnpm build (ou ./node_modules/.bin/next build sans TTY).

## Mise a jour type (Jarvis)

1. Editer le JSON concerne dans content/
2. `pnpm refresh` si l'activite doit etre resynchronisee
3. Commit + push : Vercel redeploie automatiquement (ou `vercel --prod`)
