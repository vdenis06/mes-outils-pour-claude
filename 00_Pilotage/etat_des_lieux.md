# État des lieux

Dernière mise à jour : 11/12/2026

## Ce qui existe et où

- **Prompts** (`prompts/`)
  - `faire-le-point_et_organisation.md` : installe le skill /faire-le-point, organise le projet cible, fait valider un plan unique, puis fait un premier point.
  - `panneau_taches.md` : installe le panneau « Tâches » (mod `projet-taches`) depuis la place de marché.
- **Mod** `projet-taches` (`mods/projet-taches/`) : version 0.1.1 (hooks `command.run` et `tool.call` protégés par un `.catch`), étiquettes `projet-taches--v0.1.0` et `projet-taches--v0.1.1` sur GitHub, 7 tests.
- **Place de marché** `mes-outils-pour-claude` (`.claude-plugin/marketplace.json`), publiée par le dépôt GitHub privé `vdenis06/mes-outils-pour-claude`, branche `main`. Elle livre ce qui est sur `main`.
- **Scripts** (`scripts/`) : `installer_skill.py`, qui installe le skill d'un prompt dans un projet.
- **Pilotage** (`00_Pilotage/`) : backlog, demandes, cet état des lieux, journal.

## Ce qui marche (vérifié le 11/12/2026)

- `claude plugin validate` et `claude plugin test` passent (avertissements d'icône et de licence seulement).
- Ajout de la place de marché depuis GitHub par HTTPS, malgré le dépôt privé.
- Installation de `projet-taches@mes-outils-pour-claude` en portée locale dans ce dépôt.

## Installé dans ce dépôt

- Skill `.claude/skills/faire-le-point/SKILL.md` : copie générée du skill du prompt, versionnée ; elle se régénère avec `scripts/installer_skill.py` (règle dans CLAUDE.md).
- Panneau `projet-taches@mes-outils-pour-claude`, actif en portée locale (`.claude/settings.local.json`, ignoré par git).

## Limites connues

- L'affichage du panneau n'a pas encore été vu dans une session (T-09).
- La place de marché livre `main` : une version poussée part chez tous les projets au prochain `claude plugin update`.
- Le dépôt est privé : chaque machine doit pouvoir le lire avec git.
- Environnement : Claude Code 2.1.326 au moment des essais.
