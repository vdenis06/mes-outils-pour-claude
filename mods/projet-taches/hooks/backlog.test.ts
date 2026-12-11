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

test('done et start marquent des étapes précises (1-based)', async () => {
  const items = [
    { content: 'a', status: 'in_progress' as const },
    { content: 'b', status: 'pending' as const },
    { content: 'c', status: 'pending' as const },
  ]
  const liste = appliquerPlan(appliquerPlan([], { items }), { done: [1], start: 3 })
  expect(liste.map(t => t.status)).toEqual(['completed', 'pending', 'in_progress'])
})

// Le panneau lit le backlog suivi de son archive : les lignes archivées comptent dans les heures faites.
test('backlog et archive additionnés', async () => {
  const backlog = [
    'Dernière mise à jour : 10/12/2026',
    '| ID | Action | Resp. | Statut | Estimation (h) | Échéance | Note |',
    '|---|---|---|---|---|---|---|',
    '| T-02 | Suite | C | ⏳ | 2 | – | – |',
  ].join('\n')
  const archive = [
    '# Archive',
    'Dernière mise à jour : 01/12/2026',
    '| ID | Action | Resp. | Statut | Estimation (h) | Échéance | Note |',
    '|---|---|---|---|---|---|---|',
    '| T-01 | Début | C | ✅ | 3 | – | Fait le 01/10/2026 |',
  ].join('\n')
  const b = lireBacklog(`${backlog}\n${archive}`)
  expect([b.fait, b.total, b.restant]).toEqual([3, 5, 2])
  expect(b.aFaire.map(l => l.id)).toEqual(['T-02'])
  expect(b.majLe).toBe('10/12/2026')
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
