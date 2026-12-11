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
