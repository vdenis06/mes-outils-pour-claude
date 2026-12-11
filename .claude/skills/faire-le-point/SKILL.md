---
name: faire-le-point
description: Fait le point sur le projet courant à partir de son backlog (état, temps restant, échéances, décisions attendues, prochaine étape) ; contrôle d'abord la structure du backlog et propose de la compléter, puis propose de ranger et d'archiver ce qui est terminé. À utiliser quand l'utilisateur dit « fais le point », « où en est-on », « état du projet », « /faire-le-point ».
---
# Faire le point sur le projet courant

Fais le point sur le projet dans lequel tu es lancé. Déduis tout de ce dossier.

## Étape A — Identifier le projet (lecture seule)
- Nom du projet : le titre de CLAUDE.md, de README ou LISEZ-MOI, ou du manifeste (package.json, pyproject.toml…), sinon le nom du dépôt git ou du dossier. Indique d'où tu le tiens.
- Règles du projet : lis CLAUDE.md (et AGENTS.md s'il existe) ; s'ils fixent une langue, une démarche ou un format de suivi, ces règles passent avant ce skill.
- Backlog : cherche un fichier de suivi des tâches. D'abord ce que CLAUDE.md désigne, sinon un fichier dont le nom contient backlog, todo, taches, tâches, roadmap, suivi ou plan (.md, en ignorant node_modules, .git, dist, build, .claude et les archives), et qui contient un tableau ou une liste de tâches. S'il y en a plusieurs, prends celui modifié le plus récemment et cite les autres.
- Notes de séance : un dossier journal, notes ou changelog daté, s'il existe (la note la plus récente suffit).
Annonce en une ligne : projet, backlog retenu, notes retenues.

Si aucun backlog n'existe : ne crée rien. Propose un fichier 00_Pilotage/backlog.md (ou l'emplacement que CLAUDE.md impose) avec la structure de l'étape B, pré-rempli avec les tâches repérées (TODO et FIXME du code, issues ouvertes si `gh` répond, reste à faire de la dernière note), puis attends l'accord de l'utilisateur. Le panneau « Tâches » lit 00_Pilotage/backlog.md, backlog.md, BACKLOG.md ou docs/backlog.md, ou le chemin que CLAUDE.md écrit entre accents graves : si le backlog est ailleurs, propose d'ajouter ce chemin à CLAUDE.md.

## Étape B — Contrôle de structure (lecture seule)
Chaque tableau de tâches doit avoir ces colonnes, dans cet ordre :
| ID | Action | Resp. | Statut | Estimation (h) | Échéance | Note |
- ID : préfixe + numéro, unique (ex. T-01) ; c'est la première colonne, intitulée exactement « ID ».
- Resp. : qui agit (initiales de l'utilisateur, C pour Claude, ou les deux).
- Statut : un seul symbole parmi ✅ fait, 🔄 en cours, ⏳ à faire, ⛔ bloqué.
- Estimation (h) : nombre décimal à virgule (0,25 ; 1,5), heures prévues pour la ligne entière.
- Échéance : JJ/MM/AAAA, ou « – » s'il n'y en a pas.
- Note : contexte ; une ligne terminée y porte « Fait le JJ/MM/AAAA » ; « hors total » retire la ligne du calcul du temps.
En tête du fichier : une ligne « Dernière mise à jour : JJ/MM/AAAA ».

Rends un constat : colonnes présentes, absentes ou nommées autrement ; statuts illisibles ou ambigus ; lignes sans estimation ; échéances écrites ailleurs (note, titre…) ; ID en double. Une liste à cases (- [ ] / - [x]) compte comme un backlog sans colonnes.

S'il manque quelque chose, ne modifie rien encore. Propose :
- les colonnes à ajouter ou renommer ;
- pour chaque ligne, les valeurs déduites (statut, estimation, échéance) avec leur source, et « ? » quand rien ne permet de déduire ;
- un aperçu de 3 lignes après modification.
Puis attends l'accord de l'utilisateur. Une fois donné : copie d'abord le backlog à côté de lui sous <nom>.avant_restructuration_AAAA-MM-JJ.md, applique sans supprimer de contenu (ce qui passe dans une colonne reste aussi dans la note), et liste les « ? » qu'il reste à remplir.

## Étape C — Le point (une fois la structure correcte)
Dans la langue du projet (français par défaut), en peu de lignes :
1. État global : nombre de lignes par statut ; ce qui est en cours ou bloqué, avec la cause du blocage.
2. Temps : heures faites (✅), heures restantes (🔄 + ⏳ + ⛔), total, pourcentage d'avancement ; signale les lignes sans estimation qui faussent le total.
3. Échéances : dates à venir triées avec le nombre de jours restants (à partir de la date du jour) ; en premier, celles qui sont dépassées et non terminées.
4. Ce qui attend une action ou une décision de l'utilisateur.
5. La prochaine étape recommandée, en une phrase, et pourquoi.
Si une valeur du backlog a pu changer depuis son écriture (état d'un service, version, date), dis-le au lieu de la donner pour vraie. Mets à jour « Dernière mise à jour » seulement si le fichier a été modifié.

## Étape D — Ranger et archiver le backlog (proposé seulement s'il y a matière)
Repère, en lecture seule :
- les lignes ✅ dont la note porte « Fait le » une date de plus de 30 jours : elles partent dans l'archive ; une ligne ✅ sans date de fin est signalée, pas archivée ;
- les doublons (même action sous deux ID), et les lignes de plus de 8 h, à découper en lignes plus petites ;
- l'ordre : dans chaque section, ⛔ puis 🔄 puis ⏳ (par échéance), puis ✅ ;
- les autres listes de tâches du projet (note, README, TODO.md) qui n'ont pas été fusionnées dans le backlog.
Propose ces changements, en liste courte, et attends l'accord de l'utilisateur. Une fois donné :
- copie d'abord le backlog sous <nom>.avant_rangement_AAAA-MM-JJ.md ;
- l'archive est <nom>_archive.md, à côté du backlog (c'est là que le panneau la cherche). Crée-la au besoin avec un titre, la ligne « Dernière mise à jour » et le même en-tête de tableau que le backlog ; ajoute-y les lignes en gardant leur section ;
- ne renumérote jamais un ID. Un nouvel ID prend le plus grand numéro de son préfixe, archive comprise, plus un. Une ligne découpée garde son ID pour la première partie, avec une estimation réduite d'autant ; les autres parties reçoivent de nouveaux ID, et sa note les cite. Le total d'heures ne compte ainsi rien deux fois ;
- vérifie : chaque ID d'avant est présent une seule fois dans le backlog ou l'archive, et les heures faites, archive comprise, n'ont pas changé ;
- mets à jour « Dernière mise à jour » dans les deux fichiers.
