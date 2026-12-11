# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Objet du dossier

Ce dossier rassemble les skills, les scripts, les prompts et les mods personnels de l'utilisateur pour Claude. Ce n'est pas une application : il n'y a ni build, ni suite de tests globale. Chaque outil est autonome ; seuls les mods ont des tests (voir « Mods »).

Arborescence : `prompts/` pour les prompts, `mods/<mod>/` pour les mods, `.claude-plugin/marketplace.json` pour la place de marché qui les publie, `scripts/` pour les scripts, `00_Pilotage/` pour le suivi du dépôt. Les skills n'ont pas encore de dossier : créez `skills/` au premier besoin, et ajoutez-le ici.

## Pilotage

`00_Pilotage/` reste en local : il est ignoré par git et n'est donc ni versionné ni publié. Il n'existe que sur cette machine.

- `00_Pilotage/backlog.md` : la seule liste des actions (format de l'étape B du skill /faire-le-point). Le reste à faire, ce sont ses lignes ⏳, 🔄 et ⛔.
- `00_Pilotage/backlog_archive.md` : les lignes terminées archivées par /faire-le-point.
- `00_Pilotage/demandes.md` : les demandes de l'utilisateur, chacune reliée à des ID du backlog.
- `00_Pilotage/etat_des_lieux.md` : ce qui existe, ce qui marche, les limites connues ; réécrit pour rester vrai.
- `00_Pilotage/journal/AAAA-MM-JJ.md` : une note par séance.

## Règles de suivi

- Nouvelle demande de l'utilisateur : une ligne dans `00_Pilotage/demandes.md` et au moins une ligne ⏳ dans `00_Pilotage/backlog.md`, qui la cite par son ID.
- Avancement : on change le statut dans le backlog, et nulle part ailleurs. Une ligne terminée porte « Fait le JJ/MM/AAAA » dans sa note.
- Fin de séance : une note `00_Pilotage/journal/AAAA-MM-JJ.md` (fait, décidé, reste à voir) ; `00_Pilotage/etat_des_lieux.md` mis à jour si ce qui existe ou marche a changé.
- Outils : tout script réutilisé va dans `scripts/`, jamais dans un dossier temporaire.
- Rangement : /faire-le-point propose d'archiver les lignes terminées depuis plus de 30 jours.

## Skills

- Un skill est un dossier qui contient un `SKILL.md`. Son frontmatter YAML porte `name` et `description`. La `description` sert au déclenchement : elle doit dire quand utiliser le skill, avec les formulations que l'utilisateur emploie réellement.
- Pour créer ou modifier un skill, utilisez les skills `anthropic-skills:skill-creator` ou `superpowers:writing-skills`.
- Les skills chargés par Claude Code se trouvent dans `~/.claude/skills/`. Ce dossier en est la source de travail : copier ou lier un skill à cet emplacement reste une action explicite, à ne faire qu'à la demande de l'utilisateur.

## Scripts

- Environnement : Windows 11, PowerShell 7 et Git Bash. Les scripts ne doivent dépendre d'aucun chemin propre à une session.
- Un script qui modifie des fichiers ou des services externes doit être lu et compris avant d'être exécuté.

## Prompts

- `prompts/` contient des textes que l'utilisateur colle en entier dans une session Claude Code ouverte dans un autre projet. Ils s'adressent à cette session, pas à celle qui travaille ici : ne les exécutez pas depuis ce dépôt, sauf si l'utilisateur le demande explicitement pour les tester ici.
- Un prompt est autonome : il ne suppose rien du projet cible. Il peut embarquer le texte d'un skill, qui n'a alors pas d'autre source : modifiez-le dans le prompt lui-même.
- `.claude/skills/faire-le-point/SKILL.md` est une copie générée du skill de `prompts/faire-le-point_et_organisation.md`, versionnée pour ce dépôt : ne la modifiez jamais à la main. Après toute modification du skill dans le prompt, régénérez-la en supprimant le fichier puis en lançant `python scripts/installer_skill.py prompts/faire-le-point_et_organisation.md .claude/skills/faire-le-point/SKILL.md`, et commitez les deux ensemble. Il n'embarque jamais le code d'un mod : il l'installe depuis la place de marché de ce dépôt.
- Tout nouveau prompt doit aussi être ajouté au tableau « Contenu du dépôt » du [README.md](README.md), avec sa méthode d'installation.

## Mods

- Ce dépôt est une place de marché Claude Code : `.claude-plugin/marketplace.json` (nom `mes-outils-pour-claude`) liste les mods de `mods/`. Les projets l'ajoutent par `claude plugin marketplace add vdenis06/mes-outils-pour-claude` ; elle ne voit que ce qui est poussé sur GitHub.
- Après toute modification d'un mod, depuis la racine du dépôt :
  - `claude plugin validate .` puis `claude plugin validate mods/<mod>` : l'absence d'icône et de licence est un simple avertissement ;
  - `claude plugin test mods/<mod>` : tous les tests doivent passer.
- Incrémentez la `version` de `mods/<mod>/.claude-plugin/plugin.json` à chaque modification du code : `claude plugin update` s'en sert pour livrer la nouvelle version aux projets.
- Une fois la nouvelle version commitée et poussée, étiquetez-la : `claude plugin tag mods/<mod> --push` crée et pousse `<mod>--v<version>`. L'étiquette repère ce qui a été livré et permet d'y revenir ; elle ne retient rien : la place de marché livre ce qui est sur `main`, donc n'y poussez qu'un mod validé et testé.
- Tout nouveau mod doit être ajouté à `marketplace.json` et au tableau des outils en tête du [README.md](README.md), avec sa méthode d'installation.
