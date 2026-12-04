import { initialProofs, type Proof } from './epreuves'

// Une clé propre au registre permet de réutiliser le même navigateur pour plusieurs TP.
const storageKey = 'bat-registre-v1'

// Le navigateur rend du texte. Après lecture, chaque ligne doit encore avoir la forme attendue par React.
function isProof(value: unknown): value is Proof {
  if (typeof value !== 'object' || value === null) return false
  return 'id' in value && typeof value.id === 'number' && Number.isSafeInteger(value.id) && value.id > 0
    && 'title' in value && typeof value.title === 'string' && value.title.trim().length > 0
    && 'client' in value && typeof value.client === 'string' && value.client.trim().length > 0
    && 'copies' in value && (value.copies === null || (typeof value.copies === 'number' && Number.isSafeInteger(value.copies) && value.copies > 0))
    && 'status' in value && (value.status === 'review' || value.status === 'approved')
}

export function loadProofs(): Proof[] {
  try {
    const text = localStorage.getItem(storageKey)
    if (text === null) return initialProofs
    const saved: unknown = JSON.parse(text)
    if (!Array.isArray(saved) || !saved.every(isProof)) return initialProofs
    // Une même référence ne peut pas désigner deux épreuves. Un tableau vide reste une sauvegarde valide.
    const ids = new Set(saved.map((proof) => proof.id))
    return ids.size === saved.length ? saved : initialProofs
  } catch {
    // JSON illisible ou stockage inaccessible : ouvrir le registre de départ.
    return initialProofs
  }
}

// Le composant fournit la fonction qui affichera le résultat de cette écriture sur le poste.
export function saveProofs(proofs: Proof[], onResult: (saved: boolean) => void): void {
  try {
    localStorage.setItem(storageKey, JSON.stringify(proofs))
  } catch {
    // La page reste utilisable en mémoire. Signaler que cette version ne sera pas retrouvée au rechargement.
    onResult(false)
    return
  }
  // Une écriture réussie peut aussi rétablir la sauvegarde après un incident précédent.
  onResult(true)
}
