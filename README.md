# Mes outils pour Claude

Skills et scripts personnels pour Claude Code.

## Contenu

- **Skills** : chaque skill tient dans un dossier qui contient un `SKILL.md`. Le frontmatter de ce fichier porte `name` et `description`.
- **Scripts** (`scripts/`) : outils autonomes, pour Windows avec PowerShell 7, Git Bash ou Python. `installer_skill.py` extrait le skill embarqué dans un prompt et l'installe dans un projet.
- **Pilotage** (`00_Pilotage/`) : suivi de ce dépôt (backlog, demandes, état des lieux, journal de séance), lu par le panneau « Tâches ».
- **Prompts** (`prompts/`) : textes à coller dans une session Claude Code ouverte dans un projet.
- **Mods** (`mods/`) : plugins Claude Code à module de hooks, distribués par la place de marché de ce dépôt (`.claude-plugin/marketplace.json`, nom `mes-outils-pour-claude`).

## Prompts

| Fichier | Rôle |
|---|---|
| `prompts/faire-le-point_et_organisation.md` | Installe dans le projet courant le skill `/faire-le-point` (bilan du backlog : état, temps restant, échéances, prochaine étape, puis rangement et archivage des lignes terminées), vérifie et réorganise le projet (pilotage dans `00_Pilotage/`, outils dans le projet et non dans un dossier temporaire, rôle de la mémoire, règles de suivi dans CLAUDE.md), puis fait un premier point. |
| `prompts/panneau_taches.md` | Installe et active dans le projet courant le panneau « Tâches » (mod `projet-taches`) depuis la place de marché de ce dépôt, en remplaçant une ancienne installation si besoin. Demande une version de Claude Code qui gère les mods. |

Chaque prompt se colle en entier dans une session ouverte dans le projet. Ils sont indépendants ; le bouton « Faire le point » du panneau se sert du skill quand il est installé.

## Mods

| Mod | Rôle |
|---|---|
| `projet-taches` | Panneau « Tâches » : liste de la session, agents lancés, backlog du projet (colonnes lues par leur en-tête), temps restant et échéances. S'ouvre au démarrage d'une session dans un projet qui a un backlog, ou par `/taches`. |

Installation à la main, depuis la racine du projet :

```powershell
claude plugin marketplace add vdenis06/mes-outils-pour-claude
```

```powershell
claude plugin install projet-taches@mes-outils-pour-claude --scope local
```

Le dépôt est privé : git doit pouvoir le lire (par exemple après `gh auth setup-git`).

## Utiliser un skill

Claude Code charge les skills depuis `~/.claude/skills/`. Pour activer un skill de ce dépôt, copiez son dossier à cet emplacement ou créez-y un lien vers lui.
