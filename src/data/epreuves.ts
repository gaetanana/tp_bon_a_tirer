// null indique que l’atelier ne connaît pas encore le tirage commandé.
export type FiltersStatusType = 'review' | 'approved' | 'all'

export type Proof = {
  id: number
  title: string
  client: string
  copies: number | null
  status: 'review' | 'approved'
}

// Le registre commence dans cet ordre. Chaque numéro identifie une épreuve, même si son titre change.
export const initialProofs: Proof[] = [
  { id: 101, title: 'Atlas des marées', client: 'Musée du large', copies: 400, status: 'review' },
  { id: 102, title: 'Saison de chambre', client: 'Ensemble Orée', copies: 600, status: 'approved' },
  { id: 103, title: 'Herbiers de nuit', client: 'Jardin des Serres', copies: 300, status: 'review' },
  { id: 104, title: 'Lignes de fuite', client: 'Galerie du Passage', copies: 200, status: 'approved' },
]
