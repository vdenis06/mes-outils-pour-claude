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

// Lignes à identifiant (T-01, G-02, SITE-15…) de chaque tableau précédé d'un en-tête
// reconnu. Une note « hors total » retire la ligne du calcul du temps. Avec
// `prefixes`, seules les lignes de ces préfixes sont gardées (sous-projet).
export const lireBacklog = (texte: string, prefixes?: string[]): Backlog => {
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
    if (!col || !/^[A-Z]{1,6}-\d+[a-z]?$/.test(id)) continue
    if (prefixes && !prefixes.includes(id.split('-')[0]!)) continue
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

// Préfixes d'ID de la ligne « Préfixes du panneau … : `LI-`, `ART-` » de CLAUDE.md ; absente : tous.
export const prefixesDansClaude = (claude: string): string[] | undefined => {
  const ligne = claude.match(/^.*préfixes du panneau.*$/im)?.[0] ?? ''
  const p = [...ligne.matchAll(/`([A-Z]{1,6})-`/g)].map(m => m[1]!)

  return p.length ? p : undefined
}

export const nomDossier = (racine: string) => racine.replace(/\\/g, '/').replace(/\/+$/, '').split('/').pop() ?? racine

type Trouve = { chemin: string; texte: string; prefixes?: string[] }

export const register: Register = on => {
  // Premier backlog lisible : celui que désigne CLAUDE.md, puis les emplacements habituels.
  const trouver = async (lire: (p: string) => Promise<string>, racine: string): Promise<Trouve | undefined> => {
    const claude = await lire(`${racine}/CLAUDE.md`).catch(() => '')
    const designe = cheminDansClaude(claude)
    for (const chemin of [...(designe ? [designe] : []), ...CANDIDATS]) {
      const texte = await lire(`${racine}/${chemin}`).catch(() => undefined)
      // Un fichier sans tableau à colonne « ID » n'est pas un backlog lisible.
      if (texte !== undefined && /^\s*\|\s*ID\s*\|/im.test(texte)) {
        return { chemin, texte, prefixes: prefixesDansClaude(claude) }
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
  }).catch(($, e, next) => next(e)) // en cas d'échec, /taches suit son cours normal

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
  }).catch(($, e, next) => next(e)) // un échec du suivi ne doit jamais bloquer l'outil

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
      backlog = lireBacklog(`${trouve.texte}\n${archive}`, trouve.prefixes)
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
        {backlog && (
          <Text dimColor>
            {trouve?.chemin}
            {trouve?.prefixes ? ` (préfixes ${trouve.prefixes.join(', ')})` : ''}
          </Text>
        )}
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
