# Mes outils pour Claude

Skills et scripts personnels pour Claude Code.

## Contenu

- **Skills** : chaque skill tient dans un dossier qui contient un `SKILL.md`. Le frontmatter de ce fichier porte `name` et `description`.
- **Scripts** : outils autonomes, pour Windows avec PowerShell 7 ou Git Bash.
- **Prompts** (`prompts/`) : textes à coller dans une session Claude Code ouverte dans un projet.

## Prompts

| Fichier | Rôle |
|---|---|
| `prompts/faire-le-point_et_panneau_taches.md` | Installe dans le projet courant le skill `/faire-le-point` (bilan du backlog : état, temps restant, échéances, prochaine étape) et le panneau « Tâches » (mod `projet-taches`, dont le code est inclus), puis fait un premier point. À coller en entier dans une session du projet. Le panneau demande une version de Claude Code qui gère les mods. |

## Utiliser un skill

Claude Code charge les skills depuis `~/.claude/skills/`. Pour activer un skill de ce dépôt, copiez son dossier à cet emplacement ou créez-y un lien vers lui.
