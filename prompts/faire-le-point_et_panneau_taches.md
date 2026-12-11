Tu es lancé dans un projet dont tu ne sais rien au départ : déduis tout de ce dossier. Ce message contient quatre choses : l'installation du skill /faire-le-point (étape 0), l'installation du panneau « Tâches » (étape 0 bis, avec le code du mod à créer), l'organisation du projet (étape 1), et le contenu du skill (étapes A à D, entre les lignes « ===== DÉBUT DU SKILL ===== » et « ===== FIN DU SKILL ===== »).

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

ÉTAPE 0 bis — Installer le panneau « Tâches » (mod projet-taches)
Le panneau est un mod Claude Code (plugin à module de hooks) : il affiche, à côté de la conversation, la liste de la session, les agents lancés, le temps restant, les échéances et le backlog du projet, avec un bouton « Faire le point » qui lance le skill. Le code est donné plus bas ; il sert à tous les projets de la machine, et chaque projet ne fait que l'activer.
1. Le mod existe-t-il déjà ? Cherche un plugin `projet-taches` avec `claude plugin list` et `claude plugin marketplace list`. S'il n'existe pas, passe au point 2. S'il existe, compare la `version` de son .claude-plugin/plugin.json avec celle donnée plus bas :
   - même version : ne le recrée pas, passe au point 4 ;
   - version installée plus récente : n'y touche pas, dis-le, passe au point 4 ;
   - version installée plus ancienne, ou absente : s'il est dans marketplace-locale, montre-moi les différences fichier par fichier et attends ma décision. Avec mon accord, remplace les fichiers de projet-taches/ par ceux donnés plus bas, fais le point 3, puis mets à jour l'installation : `claude plugin update projet-taches@marketplace-locale` si `claude plugin --help` propose cette commande, sinon désinstalle et réinstalle-le avec la même portée ; puis passe au point 4. S'il est dans une autre place de marché, ne le modifie pas : signale l'écart de version et passe au point 4.
2. Sinon, crée-le dans la place de marché locale `marketplace-locale`, dossier <dossier personnel>/.claude/marketplace-locale (chemin absolu, ~ résolu) :
   - si ce dossier a déjà un .claude-plugin/marketplace.json, ajoute seulement l'entrée de projet-taches à sa liste `plugins` sans toucher aux autres ; sinon crée-le tel que donné plus bas ;
   - crée les fichiers du dossier projet-taches/ exactement comme donnés plus bas, sans rien reformuler ni « améliorer » ;
   - si un dossier projet-taches existe déjà là avec un autre contenu, ne l'écrase pas : montre-moi les différences et attends ma décision.
3. Vérifie le mod, et arrête-toi en me montrant la sortie si l'une des deux commandes échoue :
   - `claude plugin validate <marketplace-locale>/projet-taches` : les avertissements sur la licence et l'icône ne concernent que la publication dans l'annuaire public, ils ne bloquent pas ;
   - `claude plugin test <marketplace-locale>/projet-taches` : les 5 tests doivent passer.
   Puis déclare la place de marché : `claude plugin marketplace add <marketplace-locale>` si elle n'est pas encore listée, sinon `claude plugin marketplace update marketplace-locale`.
4. Contrôles avant d'activer, en lecture seule ; arrête-toi et dis-moi lequel échoue :
   a. Le projet n'a pas déjà un panneau de tâches : lis <racine>/.claude/settings.json et <racine>/.claude/settings.local.json ; si `enabledPlugins` active un autre plugin de panneau de tâches (un autre plugin qui répond à /taches ou dont le nom finit par « -taches »), n'installe pas projet-taches : il ferait un second panneau.
   b. Le backlog est lisible par le mod : le mod prend le chemin que CLAUDE.md écrit entre accents graves (un `…backlog….md` qui n'est pas une archive), sinon 00_Pilotage/backlog.md, backlog.md, BACKLOG.md ou docs/backlog.md ; et il lui faut un tableau dont la première colonne s'intitule « ID » et qui a une colonne « Statut ». Sinon, dis-le : l'étape B le corrigera, et le panneau s'affichera dès que ce sera fait.
   c. Si .claude/ est partagé avec d'autres personnes (dépôt git commun, dossier synchronisé OneDrive, SharePoint, Dropbox…), signale que settings.local.json y sera visible, mais sans effet chez quelqu'un qui n'a pas la même place de marché.
5. Activation, si a passe : depuis la racine du projet, `claude plugin install projet-taches@<nom de la place de marché qui le contient> --scope local` (jamais --scope user : le panneau s'ajouterait à ceux des projets qui ont déjà le leur).
6. Vérifie : <racine>/.claude/settings.local.json contient `"projet-taches@<place de marché>": true` dans `enabledPlugins`.
7. Dis-moi en une ligne ce qui a été installé (skill et panneau) et comment s'en servir : /faire-le-point pour le skill ; le panneau s'ouvre seul au démarrage d'une nouvelle session dans ce projet (ou par /taches). Ni le skill ni le panneau ne sont visibles dans la session en cours : il faut en ouvrir une nouvelle.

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
6. Propose un plan, sans rien modifier encore : un tableau | Avant | Après | Raison | pour les déplacements, fusions et créations ; les références à corriger (liens, CLAUDE.md, scripts, réglages) ; la section « Règles de suivi » ; les corrections de mémoire. Ne déplace pas ce dont l'emplacement est imposé (manifestes, .github, .claude, configuration à la racine, arborescence du code attendue par les outils de build). Attends l'accord de l'utilisateur.
7. Une fois l'accord donné : déplace avec `git mv` si le projet est versionné, crée les fichiers manquants (vides, à part leur en-tête), écris la section « Règles de suivi », corrige les références, puis cherche les anciens chemins dans tout le projet : il ne doit plus en rester. Ne commite pas : liste ce qui a changé.

Ensuite, exécute une première fois les étapes A à D ci-dessous.

Fichiers du mod (chemins relatifs au dossier marketplace-locale) :

.claude-plugin/marketplace.json
```json
{
  "name": "marketplace-locale",
  "owner": { "name": "local" },
  "plugins": [
    {
      "name": "projet-taches",
      "source": "./projet-taches",
      "description": "Panneau « Tâches » générique pour tout projet qui a un backlog en tableau (ID, Statut, Estimation, Échéance…), ouvert par /taches."
    }
  ]
}
```

projet-taches/.claude-plugin/plugin.json
```json
{ "name": "projet-taches", "version": "0.1.0", "description": "Panneau « Tâches » générique : liste de la session, agents, backlog du projet courant (colonnes lues par leur en-tête), temps restant et échéances, ouvert par /taches.", "types": "./types/index.d.ts" }
```

projet-taches/hooks/hooks.json
```json
{ "modules": ["./register.tsx"] }
```

projet-taches/types/index.d.ts
```ts
export type Todo = {
  content: string
  status: 'pending' | 'in_progress' | 'completed'
  activeForm: string
}

// Un agent lancé dans la session, avec le modèle et l'effort choisis à l'appel.
export type Lancement = {
  description: string
  type: string
  modele: string
  effort: string
}

declare module 'claude-code' {
  interface PluginState {
    'projet-taches': { todos: Todo[]; tick: number; lancements: Lancement[] }
  }
}
```

projet-taches/hooks/register.tsx
```tsx
import type { Register } from 'claude-code'

import type { Lancement, Todo } from '../types'

// Panneau « Tâches » pour tout projet dont le backlog est un tableau Markdown à
// colonnes nommées : liste de la session, agents lancés, temps restant et
// échéances. Les colonnes sont reconnues par leur en-tête ; l'échéance vient de
// la colonne Échéance ou, à défaut, d'un « échéance JJ/MM/AAAA » dans la note.
const PANE = 'projet-taches'
const SKILL = '.claude/skills/faire-le-point/SKILL.md'
// Emplacements essayés quand CLAUDE.md ne désigne pas le backlog.
const CANDIDATS = ['00_Pilotage/backlog.md', 'backlog.md', 'BACKLOG.md', 'docs/backlog.md']

const todos = { plugin: 'projet-taches', key: 'todos' } as const
// Compteur de rafraîchissement : agents et backlog ne sont pas dans $.state.
const tick = { plugin: 'projet-taches', key: 'tick' } as const
// Modèle et effort de chaque agent lancé : $.agent.list() ne les donne pas.
const lancements = { plugin: 'projet-taches', key: 'lancements' } as const

// Garde les 12 derniers lancements, le plus récent en tête.
export const noterLancement = (liste: Lancement[], l: Lancement): Lancement[] => [l, ...liste].slice(0, 12)

export const reglage = (l: Lancement) => `${l.modele} · effort ${l.effort}`

const PLAN = 'mcp__ccd_turn__update_plan'

type Plan = {
  items?: { content: string; status: Todo['status'] }[]
  advance?: boolean
  done?: number[]
  start?: number
}

// Rejoue un appel d'update_plan sur la liste : `items` la remplace ; `advance`
// termine l'étape en cours et lance la suivante ; `done` et `start` (1-based)
// marquent des étapes précises.
export const appliquerPlan = (liste: Todo[], p: Plan): Todo[] => {
  if (p.items) {
    return p.items.map(t => ({ content: t.content, status: t.status, activeForm: t.content }))
  }
  const enCours = liste.findIndex(t => t.status === 'in_progress')
  const prochaine = p.advance ? liste.findIndex((t, k) => k > enCours && t.status === 'pending') : -1
  const finies = new Set(p.done ?? [])

  return liste.map((t, k): Todo => {
    if (finies.has(k + 1) || (p.advance && k === enCours)) return { ...t, status: 'completed' }
    if (p.start === k + 1 || k === prochaine) return { ...t, status: 'in_progress' }

    return t
  })
}

export type Ligne = {
  id: string
  action: string
  resp: string
  statut: string
  heures: number
  sansEstimation: boolean
  horsTotal: boolean
  echeance?: string // AAAA-MM-JJ
  agent?: string
}

export type Backlog = {
  bloque: Ligne[]
  enCours: Ligne[]
  aFaire: Ligne[]
  restant: number
  fait: number
  total: number
  sansEstimation: number // lignes non terminées sans estimation : le total est sous-estimé
  majLe?: string // « Dernière mise à jour : JJ/MM/AAAA »
}

// JJ/MM/AAAA → AAAA-MM-JJ (comparable en texte).
const iso = (d?: string) => {
  const m = d?.match(/(\d{2})\/(\d{2})\/(\d{4})/)

  return m ? `${m[3]}-${m[2]}-${m[1]}` : undefined
}

const fr = (d: string) => d.split('-').reverse().join('/')

// Minuscules sans accents, pour reconnaître « Échéance », « Estimation (h) »…
const cle = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

// Cellules d'une ligne de tableau Markdown, sans les bords vides.
const cellules = (brute: string) => {
  const t = brute.trim()
  if (!t.startsWith('|')) return undefined

  return t.replace(/^\|/, '').replace(/\|$/, '').split('|').map(s => s.trim())
}

type Colonnes = Partial<Record<'action' | 'resp' | 'statut' | 'estimation' | 'echeance' | 'note' | 'agent', number>>

// Position de chaque colonne connue, d'après une ligne d'en-tête qui a « ID » et « Statut ».
export const lireEntete = (c: string[]): Colonnes | undefined => {
  const k = c.map(cle)
  if (k[0] !== 'id' || !k.some(x => x.startsWith('statut'))) return undefined
  const pos = (re: RegExp) => {
    const i = k.findIndex(x => re.test(x))

    return i < 0 ? undefined : i
  }

  return {
    action: pos(/^(action|point|tache|intitule|libelle)/) ?? 1,
    resp: pos(/^resp/),
    statut: pos(/^statut/),
    estimation: pos(/^(estimation|charge|duree|heures)/),
    echeance: pos(/^(echeance|date limite|pour le)/),
    note: pos(/^(note|commentaire|remarque)/),
    agent: pos(/^agent/),
  }
}

// Lignes à identifiant (T-01, G-02, O-15…) de chaque tableau précédé d'un en-tête
// reconnu. Une note « hors total » retire la ligne du calcul du temps.
export const lireBacklog = (texte: string): Backlog => {
  const lignes: Ligne[] = []
  let col: Colonnes | undefined
  for (const brute of texte.split(/\r?\n/)) {
    const c = cellules(brute)
    if (!c) {
      col = undefined
      continue
    }
    const entete = lireEntete(c)
    if (entete) {
      col = entete
      continue
    }
    const id = c[0] ?? ''
    if (!col || !/^[A-Z]{1,3}-\d+[a-z]?$/.test(id)) continue
    const val = (i?: number) => (i === undefined ? '' : (c[i] ?? ''))
    const note = val(col.note)
    const estimation = val(col.estimation).replace(',', '.')
    const heures = Number(estimation)
    const agent = val(col.agent)
    lignes.push({
      id,
      action: val(col.action),
      resp: val(col.resp),
      statut: val(col.statut),
      heures: estimation !== '' && Number.isFinite(heures) ? heures : 0,
      sansEstimation: estimation === '' || !Number.isFinite(heures),
      horsTotal: /hors total/i.test(note),
      echeance: iso(val(col.echeance)) ?? iso(note.match(/échéance\s+(\d{2}\/\d{2}\/\d{4})/i)?.[1]),
      agent: agent && agent !== '–' && agent !== '-' ? agent : undefined,
    })
  }
  const comptees = lignes.filter(l => !l.horsTotal)
  const somme = (ls: Ligne[]) => ls.reduce((s, l) => s + l.heures, 0)
  const fini = (l: Ligne) => l.statut.includes('✅')
  const fait = somme(comptees.filter(fini))
  const total = somme(comptees)

  return {
    bloque: lignes.filter(l => l.statut.includes('⛔')),
    enCours: lignes.filter(l => l.statut.includes('🔄')),
    aFaire: lignes.filter(l => l.statut.includes('⏳')),
    restant: total - fait,
    fait,
    total,
    sansEstimation: comptees.filter(l => !fini(l) && l.sansEstimation).length,
    majLe: texte.match(/Dernière mise à jour\s*:\s*(\d{2}\/\d{2}\/\d{4})/)?.[1],
  }
}

export const heures = (n: number): string => `${String(Math.round(n * 10) / 10).replace('.', ',')} h`

export const ligneTemps = (b: Backlog): string => {
  const pc = b.total > 0 ? Math.round((b.fait / b.total) * 100) : 0
  const manque = b.sansEstimation > 0 ? ` ; ${b.sansEstimation} ligne(s) à faire sans estimation` : ''

  return `Temps restant estimé : ${heures(b.restant)} (${heures(b.fait)} faites sur ${heures(b.total)}, ${pc} %${manque})`
}

// Jours calendaires entre deux dates AAAA-MM-JJ.
const jours = (de: string, a: string) => Math.round((Date.parse(a) - Date.parse(de)) / 86_400_000)

// La plus proche échéance à venir parmi les lignes non terminées.
export const ligneEcheance = (b: Backlog, aujourdhui: string): string | undefined => {
  const prochaines = [...b.bloque, ...b.enCours, ...b.aFaire]
    .filter(l => l.echeance !== undefined && l.echeance >= aujourdhui)
    .sort((x, y) => (x.echeance! < y.echeance! ? -1 : 1))
  const [l] = prochaines
  if (!l?.echeance) return undefined
  const n = jours(aujourdhui, l.echeance)
  const memeJour = prochaines.filter(x => x.echeance === l.echeance).map(x => x.id).join(', ')

  return `Prochaine échéance : ${fr(l.echeance)} (${memeJour}) : ${n === 0 ? "aujourd'hui" : `J-${n}`}`
}

export const enRetard = (l: Ligne, aujourdhui: string) =>
  !l.statut.includes('✅') && l.echeance !== undefined && l.echeance < aujourdhui

// Chemin du backlog désigné par CLAUDE.md (`…backlog….md` entre accents graves), hors archive.
export const cheminDansClaude = (claude: string): string | undefined =>
  [...claude.matchAll(/`([^`\s]*backlog[^`\s]*\.md)`/gi)].map(m => m[1]!).find(p => !/archive/i.test(p))

export const nomDossier = (racine: string) => racine.replace(/\\/g, '/').replace(/\/+$/, '').split('/').pop() ?? racine

type Trouve = { chemin: string; texte: string }

export const register: Register = on => {
  // Premier backlog lisible : celui que désigne CLAUDE.md, puis les emplacements habituels.
  const trouver = async (lire: (p: string) => Promise<string>, racine: string): Promise<Trouve | undefined> => {
    const claude = await lire(`${racine}/CLAUDE.md`).catch(() => '')
    const designe = cheminDansClaude(claude)
    for (const chemin of [...(designe ? [designe] : []), ...CANDIDATS]) {
      const texte = await lire(`${racine}/${chemin}`).catch(() => undefined)
      // Un fichier sans tableau à colonne « ID » n'est pas un backlog lisible.
      if (texte !== undefined && /^\s*\|\s*ID\s*\|/im.test(texte)) {
        return { chemin, texte }
      }
    }

    return undefined
  }

  on('session.start', async ($, e, next) => {
    const racine = await $.session.root()
    // Panneau seulement dans un projet qui a un backlog lisible.
    if (await trouver(p => $.fs.read(p), racine)) {
      await $.command.register({
        name: 'taches',
        description: 'Ouvre le panneau des tâches, du temps restant et des échéances du projet',
      })
      await $.ui.open({ id: PANE, title: `Tâches ${nomDossier(racine)}` })
    }

    return next(e)
  })

  on('command.run', { command: 'taches' }, async ($, e, next) => {
    const racine = await $.session.root()
    // Sans backlog, on laisse un autre mod répondre à /taches.
    if (!(await trouver(p => $.fs.read(p), racine))) return next(e)
    await $.ui.open({ id: PANE, title: `Tâches ${nomDossier(racine)}` })

    return { text: 'Panneau des tâches ouvert.' }
  })

  on('tool.call', async ($, e, next) => {
    try {
      if (e.tool === 'TodoWrite') {
        const liste: Todo[] = e.todos.map(t => ({
          content: t.content,
          status: t.status,
          activeForm: t.activeForm,
        }))
        await $.state.set(todos, liste)
      } else if (e.tool === 'Agent') {
        const { value: avant = [] } = await $.state.get(lancements)
        const l: Lancement = {
          description: e.description,
          type: e.subagent_type ?? 'general-purpose',
          modele: e.model ?? 'modèle par défaut',
          effort: e.effort ?? 'par défaut',
        }
        await $.state.set(lancements, noterLancement(avant, l))
      } else if (String(e.tool) === PLAN) {
        // L'application de bureau tient la liste par cet outil, pas par TodoWrite.
        const { value: actuelle = [] } = await $.state.get(todos)
        await $.state.set(todos, appliquerPlan(actuelle, e as unknown as Plan))
      }
    } catch (err) {
      $.ui.log(`projet-taches : liste non mise à jour (${String(err)})`, { to: 'debug' })
    }
    const ran = await next(e)
    try {
      const { value: n = 0 } = await $.state.get(tick)
      await $.state.set(tick, n + 1)
    } catch (err) {
      $.ui.log(`projet-taches : ${String(err)}`, { to: 'debug' })
    }

    return ran
  })

  on('turn.complete', async ($, e, next) => {
    const { value: n = 0 } = await $.state.get(tick)
    await $.state.set(tick, n + 1)

    return next(e)
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const { value: liste = [] } = await $.state.get(todos)
    await $.state.get(tick)
    const agents = (await $.agent.list()).filter(
      a => a.status === 'running' || a.status === 'pending' || a.status === 'waiting',
    )

    const { value: lances = [] } = await $.state.get(lancements)
    const racine = await $.session.root()
    const nom = nomDossier(racine)
    // Fichier absent ou illisible : le panneau s'affiche quand même, sans ce bloc.
    const trouve = await trouver(p => $.fs.read(p), racine)
    let backlog: Backlog | undefined
    if (trouve) {
      // Les lignes ✅ archivées comptent encore dans les heures faites ; archive absente : ignorée.
      const archive = await $.fs.read(`${racine}/${trouve.chemin.replace(/\.md$/i, '_archive.md')}`).catch(() => '')
      backlog = lireBacklog(`${trouve.texte}\n${archive}`)
    }
    const skill = await $.fs.read(`${racine}/${SKILL}`).then(() => true, () => false)
    const demande = skill
      ? 'Fais le point sur ce projet avec le skill faire-le-point.'
      : `Fais le point sur ce projet : backlog (${trouve?.chemin ?? 'à trouver'}), temps restant estimé, échéances et prochaine étape.`

    const enCours = liste.filter(t => t.status === 'in_progress')
    const enAttente = liste.filter(t => t.status === 'pending')
    const finies = liste.filter(t => t.status === 'completed').length
    const vide = enCours.length + enAttente.length + agents.length === 0
    const aujourdhui = new Date().toLocaleDateString('sv-SE')
    const ligne = (l: Ligne) => {
      const infos = [
        l.resp,
        l.heures > 0 ? heures(l.heures) : l.sansEstimation ? 'sans estimation' : '',
        l.echeance ? `pour le ${fr(l.echeance)}` : '',
        l.agent ? `agent ${l.agent}` : '',
      ]
      const retard = enRetard(l, aujourdhui) ? ' ⚠ en retard' : ''

      return `${l.id} ${l.action} (${infos.filter(Boolean).join(', ')})${retard}`
    }
    const echeance = backlog && ligneEcheance(backlog, aujourdhui)
    const retards = backlog ? [...backlog.bloque, ...backlog.enCours, ...backlog.aFaire].filter(l => enRetard(l, aujourdhui)) : []

    return (
      <Box flexDirection="column">
        {backlog && <Text bold>{ligneTemps(backlog)}</Text>}
        {echeance && <Text bold>{echeance}</Text>}
        {retards.length > 0 && <Text bold>⚠ En retard : {retards.map(l => l.id).join(', ')}</Text>}
        {backlog?.majLe && <Text dimColor>Backlog mis à jour le {backlog.majLe}</Text>}
        <Text bold>Cette session : en cours ({enCours.length + agents.filter(a => a.status === 'running').length})</Text>
        {enCours.map(t => (
          <Text>▶ {t.activeForm}</Text>
        ))}
        {agents.map(a => {
          const l = lances.find(x => x.description === a.description)

          return (
            <Text dimColor={a.status !== 'running'}>
              ◆ {a.description} ({[a.type, l ? reglage(l) : '', a.status].filter(Boolean).join(', ')})
            </Text>
          )
        })}
        {lances.length > 0 && <Text dimColor>Agents lancés dans la session : {lances.length}</Text>}
        {lances.map(l => (
          <Text dimColor>
            · {l.description} : {reglage(l)}
          </Text>
        ))}
        <Text bold>En attente ({enAttente.length})</Text>
        {enAttente.map(t => (
          <Text>○ {t.content}</Text>
        ))}
        {vide && <Text dimColor>Rien en cours ni en attente dans cette session.</Text>}
        <Text dimColor>Terminées : {finies}</Text>
        <Text bold>Backlog {nom}</Text>
        {backlog === undefined && <Text dimColor>Aucun backlog trouvé ({CANDIDATS.join(', ')}).</Text>}
        {backlog && <Text dimColor>{trouve?.chemin}</Text>}
        {backlog?.bloque.map(l => (
          <Text>⛔ {ligne(l)}</Text>
        ))}
        {backlog?.enCours.map(l => (
          <Text>🔄 {ligne(l)}</Text>
        ))}
        {backlog && backlog.aFaire.length > 0 && <Text bold>À faire ({backlog.aFaire.length})</Text>}
        {backlog?.aFaire.map(l => (
          <Text dimColor={l.horsTotal}>○ {ligne(l)}</Text>
        ))}
        <Button
          key="point"
          label="Faire le point"
          onPress={() => {
            void $.prompt.submit({ text: demande, asUser: true })
          }}
        />
      </Box>
    )
  })
}
```

projet-taches/hooks/backlog.test.ts
```ts
import { expect, test } from 'claude-code/testing'

import { appliquerPlan, cheminDansClaude, enRetard, ligneEcheance, ligneTemps, lireBacklog, nomDossier } from './register'

test('advance termine l\'étape en cours et lance la suivante', async () => {
  const items = [
    { content: 'a', status: 'in_progress' as const },
    { content: 'b', status: 'pending' as const },
  ]
  const liste = appliquerPlan(appliquerPlan([], { items }), { advance: true })
  expect(liste.map(t => t.status)).toEqual(['completed', 'in_progress'])
})

// Format du skill faire-le-point : colonne Échéance, estimations parfois « ? ».
const exemple = [
  '# Backlog',
  'Dernière mise à jour : 11/12/2026',
  '| ID | Action | Resp. | Statut | Estimation (h) | Échéance | Note |',
  '|---|---|---|---|---|---|---|',
  '| T-01 | Inventaire | C | ✅ | ? | – | Fait le 24/11/2026 |',
  '| T-09 | Remarques | U | ⏳ | 3,5 | 15/01/2027 | – |',
  '| T-15 | Intégrer | C | ⛔ | 3 | 01/12/2026 | Bloqué |',
  '| T-20 | Sans chiffre | C | ⏳ | ? | – | – |',
].join('\n')

test('format avec colonne Échéance', async () => {
  const b = lireBacklog(exemple)
  expect(b.aFaire.map(l => l.id)).toEqual(['T-09', 'T-20'])
  expect(b.bloque.map(l => l.id)).toEqual(['T-15'])
  expect(b.restant).toBe(6.5)
  expect(b.sansEstimation).toBe(1)
  expect(b.majLe).toBe('11/12/2026')
  expect(b.aFaire[0]!.echeance).toBe('2027-01-15')
  expect(enRetard(b.bloque[0]!, '2026-12-11')).toBe(true)
  expect(ligneEcheance(b, '2026-12-11')).toBe('Prochaine échéance : 15/01/2027 (T-09) : J-35')
  expect(ligneTemps(b)).toBe('Temps restant estimé : 6,5 h (0 h faites sur 6,5 h, 0 % ; 1 ligne(s) à faire sans estimation)')
})

// Variante : pas de colonne Échéance, échéance dans la note, colonne Agent.
const variante = [
  '| ID | Action | Resp. | Statut | Estimation (h) | Note | Agent (modèle · effort) |',
  '|---|---|---|---|---|---|---|',
  '| G-01 | Rangement | C | ✅ | 1,5 | Fait | – |',
  '| Z-04 | Sonnette | U + C | ⏳ | 1 | échéance 31/03/2027 | sonnet · medium |',
  '',
  '| ID | Point | Resp. | Statut | Estimation (h) | Note | Agent (modèle · effort) |',
  '|---|---|---|---|---|---|---|',
  '| O-15 | Traceurs | U | ⏳ | 0,1 | hors total | – |',
].join('\n')

test('format avec échéance dans la note et tableaux successifs', async () => {
  const b = lireBacklog(variante)
  expect(b.aFaire.map(l => [l.id, l.echeance, l.agent])).toEqual([
    ['Z-04', '2027-03-31', 'sonnet · medium'],
    ['O-15', undefined, undefined],
  ])
  expect(b.fait).toBe(1.5)
  expect(b.total).toBe(2.5)
})

test('ignore un tableau sans en-tête ID/Statut', async () => {
  expect(lireBacklog('| Rubrique | État |\n|---|---|\n| T-01 | x |').aFaire).toEqual([])
})

test('chemin du backlog dans CLAUDE.md, archive écartée', async () => {
  expect(cheminDansClaude('Voir `00_Pilotage/backlog_archive.md` et `00_Pilotage/backlog.md`.')).toBe('00_Pilotage/backlog.md')
  expect(cheminDansClaude('rien')).toBeUndefined()
  expect(nomDossier('C:\\Users\\x\\Mon projet\\')).toBe('Mon projet')
})
```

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
