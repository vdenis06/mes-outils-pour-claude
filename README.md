# Mes outils pour Claude

Des outils pour piloter un projet avec [Claude Code](https://claude.com/claude-code) à partir d'un backlog en tableau Markdown. Tous les textes sont en français.

| Outil | Ce qu'il fait |
|---|---|
| Skill `/faire-le-point` | Fait le point sur le projet : état des tâches, temps restant, échéances, décisions attendues, prochaine étape. Contrôle la structure du backlog, puis propose d'archiver ce qui est terminé. |
| Mod `projet-taches` | Panneau « Tâches » affiché à côté de la conversation : liste de la session, agents lancés, backlog du projet, temps restant et échéances, avec un bouton « Faire le point ». |

Les deux outils fonctionnent séparément. Ils vont bien ensemble : le bouton du panneau lance le skill quand celui-ci est installé.

## Prérequis

- Claude Code, dans le terminal ou dans l'application de bureau.
- Pour le panneau : une version de Claude Code qui gère les mods (des plugins avec un module de hooks). Il a été testé avec Claude Code 2.1.326.
- Pour la méthode par script : Python 3.

## Le format du backlog

Les deux outils lisent un fichier `00_Pilotage/backlog.md`, ou le chemin que le `CLAUDE.md` du projet écrit entre accents graves. Le panneau cherche aussi `backlog.md`, `BACKLOG.md` et `docs/backlog.md`. Pour un sous-projet qui partage le backlog de son dossier parent, son `CLAUDE.md` désigne ce backlog (`../00_Pilotage/backlog.md`) et une ligne « Préfixes du panneau Tâches : `SITE-` » : le panneau n'affiche alors que les lignes de ces préfixes.

```markdown
# Backlog

Dernière mise à jour : 11/12/2026

| ID | Action | Resp. | Statut | Estimation (h) | Échéance | Note |
|---|---|---|---|---|---|---|
| T-01 | Écrire la spécification | C | ✅ | 1,5 | – | Fait le 10/12/2026 |
| T-02 | Relire la spécification | U | 🔄 | 0,5 | 15/12/2026 | – |
| T-03 | Mettre en ligne | U + C | ⏳ | 2 | 20/12/2026 | – |
```

- **Statut** : ✅ fait, 🔄 en cours, ⏳ à faire, ⛔ bloqué.
- **Estimation** : des heures, en nombre décimal avec une virgule.
- **Note** : « hors total » retire la ligne du calcul du temps.

Vous n'avez pas de backlog ? `/faire-le-point` propose d'en créer un. Le vôtre a une autre forme ? Il propose de le restructurer, et ne modifie rien sans votre accord.

## Installer le skill `/faire-le-point`

Choisissez l'une de ces trois méthodes.

- **Par prompt (recommandé)** : ouvrez une session Claude Code dans votre projet, puis collez-y tout le contenu de [`prompts/faire-le-point_et_organisation.md`](prompts/faire-le-point_et_organisation.md). Claude installe le skill dans `.claude/skills/faire-le-point/`. Il vous propose aussi d'organiser le suivi du projet (backlog, demandes, état des lieux, journal) en un seul plan, que vous acceptez ou non, puis il fait un premier point.
- **Par script**, depuis une copie de ce dépôt :

  ```powershell
  python scripts/installer_skill.py prompts/faire-le-point_et_organisation.md <votre-projet>/.claude/skills/faire-le-point/SKILL.md
  ```

- **Pour tous vos projets** : copiez le dossier [`.claude/skills/faire-le-point/`](.claude/skills/faire-le-point/) dans `~/.claude/skills/`.

Le skill est disponible à partir de la session suivante.

## Installer le panneau « Tâches »

Lancez ces deux commandes depuis la racine de votre projet :

```powershell
claude plugin marketplace add vdenis06/mes-outils-pour-claude
```

```powershell
claude plugin install projet-taches@mes-outils-pour-claude --scope local
```

Vous pouvez aussi coller le contenu de [`prompts/panneau_taches.md`](prompts/panneau_taches.md) dans une session ouverte dans le projet. Claude fait alors l'installation et vérifie qu'aucun autre panneau de tâches n'est déjà actif.

La portée `local` active le panneau seulement dans ce projet. Le panneau apparaît à la session suivante.

## Utilisation

- `/faire-le-point`, ou simplement « fais le point » : le bilan du projet. Toute modification du backlog (restructuration, archivage) vous est d'abord proposée, et rien n'est appliqué sans votre accord.
- Le panneau s'ouvre tout seul au démarrage d'une session, si le projet a un backlog lisible. Vous pouvez aussi l'ouvrir avec `/taches`.
- Le bouton « Faire le point » du panneau lance le skill.

## Mettre à jour et désinstaller

```powershell
claude plugin update projet-taches@mes-outils-pour-claude
```

```powershell
claude plugin uninstall projet-taches@mes-outils-pour-claude --scope local
```

Pour retirer le skill, supprimez le dossier `.claude/skills/faire-le-point/` du projet, ou celui de `~/.claude/skills/`.

## Contenu du dépôt

| Chemin | Rôle |
|---|---|
| `prompts/` | Les prompts à coller dans une session : `faire-le-point_et_organisation.md` (le skill, qu'il contient en entier, et l'organisation du projet) et `panneau_taches.md` (le panneau). |
| `mods/projet-taches/` | Le code du panneau, un mod Claude Code, avec ses tests (`claude plugin test mods/projet-taches`). |
| `.claude-plugin/marketplace.json` | La place de marché `mes-outils-pour-claude`, qui publie les mods. |
| `.claude/skills/faire-le-point/` | Le skill tel qu'il est installé, généré depuis le prompt. |
| `scripts/` | `installer_skill.py`, qui extrait le skill contenu dans un prompt. |

## Licence

[MIT](LICENSE)
