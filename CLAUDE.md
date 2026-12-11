# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Objet du dossier

Ce dossier rassemble les skills, les scripts et les prompts personnels de l'utilisateur pour Claude. Ce n'est pas une application : il n'y a ni build, ni suite de tests globale. Chaque outil est autonome.

Il est encore en démarrage. Complétez ce fichier dès que des conventions réelles apparaissent (arborescence, langage des scripts, façon de tester), et supprimez ce paragraphe à ce moment-là.

## Skills

- Un skill est un dossier qui contient un `SKILL.md`. Son frontmatter YAML porte `name` et `description`. La `description` sert au déclenchement : elle doit dire quand utiliser le skill, avec les formulations que l'utilisateur emploie réellement.
- Pour créer ou modifier un skill, utilisez les skills `anthropic-skills:skill-creator` ou `superpowers:writing-skills`.
- Les skills chargés par Claude Code se trouvent dans `~/.claude/skills/`. Ce dossier en est la source de travail : copier ou lier un skill à cet emplacement reste une action explicite, à ne faire qu'à la demande de l'utilisateur.

## Scripts

- Environnement : Windows 11, PowerShell 7 et Git Bash. Les scripts ne doivent dépendre d'aucun chemin propre à une session.
- Un script qui modifie des fichiers ou des services externes doit être lu et compris avant d'être exécuté.

## Prompts

- `prompts/` contient des textes que l'utilisateur colle en entier dans une session Claude Code ouverte dans un autre projet. Ils s'adressent à cette session, pas à celle qui travaille ici : ne les exécutez jamais depuis ce dépôt.
- Un prompt est autonome : il ne suppose rien du projet cible et peut embarquer le contenu complet de ce qu'il installe (skill, code de mod). Ce contenu embarqué est la seule source : modifiez-le dans le prompt lui-même.
- Le code d'un mod embarqué dans un prompt porte un numéro de `version` dans son `plugin.json`. Incrémentez-le à chaque modification du code : c'est en le comparant que le prompt décide de mettre à jour un mod déjà installé.
- Tout nouveau prompt doit aussi être ajouté au tableau « Prompts » du [README.md](README.md).
