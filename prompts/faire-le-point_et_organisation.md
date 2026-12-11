Tu es lancé dans un projet dont tu ne sais rien au départ : déduis tout de ce dossier. Ce message contient quatre choses : l'installation du skill /faire-le-point (étape 0), l'organisation du projet (étape 1), un plan unique soumis à mon accord puis le premier point (étape 2), et le contenu du skill (étapes A à D, entre les lignes « ===== DÉBUT DU SKILL ===== » et « ===== FIN DU SKILL ===== »).

ÉTAPE 0 — Installer le skill /faire-le-point dans ce projet
1. Racine du projet : la racine du dépôt git (`git rev-parse --show-toplevel`), sinon le dossier courant. Si tu es dans un worktree, installe dans le worktree : le skill rejoindra la branche principale avec le reste au moment de la fusion.
2. Cible : <racine>/.claude/skills/faire-le-point/SKILL.md.
3. Si le fichier existe déjà : ne l'écrase pas. Montre-moi les différences avec le contenu ci-dessous et attends ma décision.
4. Sinon, crée-le avec exactement ce contenu :
   - un en-tête YAML :
     ---
     name: faire-le-point
     description: Fait le point sur le projet courant à partir de son backlog (état, temps restant, échéances, décisions attendues, prochaine étape) ; contrôle d'abord la structure du backlog et propose de la compléter, puis propose de ranger et d'archiver ce qui est terminé. À utiliser quand l'utilisateur dit « fais le point », « où en est-on », « état du projet », « /faire-le-point ».
     ---
   - puis, tel quel, le texte situé entre les deux lignes de délimitation (sans les lignes elles-mêmes).
5. Vérifie : relis le fichier, contrôle que l'en-tête s'ouvre et se ferme par « --- » et que les étapes A, B, C et D y sont entières.
6. Si le projet a un .gitignore qui exclut .claude/, dis-le (le skill ne serait pas versionné) sans le modifier. S'il est versionné, ne commite pas : signale seulement le nouveau fichier.
7. Dis-moi en une ligne que /faire-le-point est installé : il ne sera visible que dans une nouvelle session. Le panneau « Tâches », qui affiche le backlog à côté de la conversation, s'installe à part avec le prompt `panneau_taches.md`.

ÉTAPE 1 — Vérifier et optimiser l'organisation du projet
But : que chaque information ait une seule place, connue de CLAUDE.md, et que rien d'utile au projet ne vive hors de son dossier. Si CLAUDE.md fixe déjà une organisation, elle prime : garde ses noms et n'applique ci-dessous que ce qui manque.
1. Inventaire, en lecture seule : arborescence du projet sur trois niveaux (sans node_modules, .git, dist, build, .venv), rôle de chaque dossier, fichiers de suivi existants (backlog, todo, reste à faire, demandes, état des lieux, notes de séance) et doublons entre eux.
2. Organisation cible, à adapter au projet :
   - 00_Pilotage/backlog.md : la seule liste des actions, au format de l'étape B. Le reste à faire, ce sont ses lignes ⏳, 🔄 et ⛔ : pas d'autre liste. Une liste de tâches trouvée ailleurs (note, README, TODO.md) y est fusionnée, et l'original remplacé par un renvoi.
   - 00_Pilotage/backlog_archive.md : les lignes terminées archivées (étape D), avec le même en-tête de tableau. Le panneau la lit pour compter les heures faites.
   - 00_Pilotage/demandes.md : les demandes de l'utilisateur, une par ligne, dans un tableau | Date | Demande | Lignes du backlog |. La demande est résumée dans ses mots ; chacune renvoie à au moins un ID du backlog, qui seul porte l'état d'avancement.
   - 00_Pilotage/etat_des_lieux.md : la photographie actuelle du projet (ce qui existe et où, ce qui marche, versions, environnements, limites connues), avec « Dernière mise à jour : JJ/MM/AAAA ». On la réécrit pour qu'elle reste vraie ; on n'y empile pas d'historique.
   - 00_Pilotage/journal/AAAA-MM-JJ.md : une note par séance (fait, décidé, reste à voir), qu'on ne réécrit pas ensuite.
   - outils/ (ou le dossier de scripts que le projet a déjà) : les scripts et outils dont le projet a besoin, chacun avec une ligne d'usage en tête.
   - CLAUDE.md : l'index. Il cite ces chemins entre accents graves, à commencer par `00_Pilotage/backlog.md`, et donne les règles du projet ; il ne recopie pas leur contenu.
3. Outils hors du projet : les dossiers temporaires (%TEMP%, AppData\Local\Temp, /tmp, le dossier de travail temporaire de la session) peuvent être vidés à tout moment. Cherche leurs chemins dans CLAUDE.md, le backlog, les notes, les skills, .claude/settings*.json et ta mémoire. Pour chaque fichier référencé qui existe encore, propose de le copier dans outils/ et de corriger la référence ; s'il a disparu, signale-le (à recréer, ou référence à retirer). Les fichiers temporaires ne servent qu'aux résultats intermédiaires, jamais à un outil qu'on réutilise.
4. Mémoire : si tu disposes d'une mémoire persistante (par exemple les fichiers mémoire de Claude Code et leur index MEMORY.md), elle ne garde que ce qui n'a pas sa place dans le projet : préférences et corrections de l'utilisateur, pointeurs vers des ressources externes. Une tâche, un état ou une décision du projet va dans le backlog, l'état des lieux ou CLAUDE.md. Repère les entrées en double, périmées, contredites par les fichiers du projet (le fichier l'emporte) ou qui citent un chemin déplacé.
5. Règles de suivi : pour que l'organisation tienne après cette séance, CLAUDE.md doit contenir une section « Règles de suivi », adaptée aux noms retenus. Si elle existe déjà, complète-la sans en retirer de règle. Sinon, propose celle-ci :
   ## Règles de suivi
   - Nouvelle demande de l'utilisateur : une ligne dans `00_Pilotage/demandes.md` et au moins une ligne ⏳ dans `00_Pilotage/backlog.md`, qui la cite par son ID.
   - Avancement : on change le statut dans le backlog, et nulle part ailleurs. Une ligne terminée porte « Fait le JJ/MM/AAAA » dans sa note.
   - Fin de séance : une note `00_Pilotage/journal/AAAA-MM-JJ.md` (fait, décidé, reste à voir) ; `00_Pilotage/etat_des_lieux.md` mis à jour si ce qui existe ou marche a changé.
   - Outils : tout script réutilisé va dans `outils/`, jamais dans un dossier temporaire.
   - Rangement : /faire-le-point propose d'archiver les lignes terminées depuis plus de 30 jours.
6. Prépare le plan d'organisation, sans rien modifier et sans le présenter encore (il rejoint le plan unique de l'étape 2) : un tableau | Avant | Après | Raison | pour les déplacements, fusions et créations ; les références à corriger (liens, CLAUDE.md, scripts, réglages) ; la section « Règles de suivi » ; les corrections de mémoire. Ne déplace pas ce dont l'emplacement est imposé (manifestes, .github, .claude, configuration à la racine, arborescence du code attendue par les outils de build).

ÉTAPE 2 — Un seul plan, un seul accord, puis le premier point
Cette première fois, ne t'arrête pas à chaque étape pour demander mon accord : rassemble tout dans un seul plan.
1. Exécute les étapes A et B du skill en lecture seule, sur le backlog tel qu'il sera après le plan d'organisation (son chemin cible). Garde leurs propositions (création ou restructuration du backlog, valeurs déduites, « ? ») sans les présenter encore.
2. Si le backlog a déjà la structure de l'étape B, ajoute aussi les propositions de l'étape D (archivage, doublons, découpage, ordre). Sinon, laisse l'étape D au prochain /faire-le-point : elle se juge sur un backlog déjà restructuré.
3. Présente le plan unique, en trois parties numérotées : organisation (étape 1), backlog (étapes A et B), rangement (étape D, s'il y en a). Termine par une seule question : j'accepte tout, ou je retire des points par leur numéro. Attends ma réponse.
4. Applique ce que j'ai accepté, dans cet ordre :
   a. Organisation : déplace avec `git mv` si le projet est versionné, crée les fichiers manquants (vides, à part leur en-tête), écris la section « Règles de suivi », corrige les références, puis cherche les anciens chemins dans tout le projet : il ne doit plus en rester.
   b. Backlog : applique l'étape B comme elle le prévoit une fois l'accord donné (copie de sauvegarde d'abord, aucun contenu supprimé).
   c. Rangement : applique l'étape D comme elle le prévoit une fois l'accord donné.
   Ne commite pas : liste ce qui a changé.
5. Exécute l'étape C (le point) sur le backlog obtenu.
Les fois suivantes, /faire-le-point s'exécute seul, étape par étape, comme le skill le décrit.


===== DÉBUT DU SKILL =====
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
===== FIN DU SKILL =====
