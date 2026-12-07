// Correction Bon a tirer

// E1 · Afficher une carte par dossier

// ______________________________________________________________________
// src/components/ProofCard.tsx

// Proof décrit les propriétés d’un dossier pour TypeScript. Les valeurs arrivent par la prop proof.
import type { Proof } from '../data/epreuves'

type ProofCardProps = {
    proof: Proof
}

// Les accolades extraient la prop proof. ProofCardProps précise que sa valeur est un dossier.
export function ProofCard({ proof }: ProofCardProps) {
    // Ce test vaut true pour un dossier à relire. Il sert à choisir le texte à afficher.
    const inReview = proof.status === 'review'

    return (
        <li className="card">
            <div>
                <p className="reference">BAT {proof.id}</p>
                <h3>{proof.title}</h3>
                <p className="client">{proof.client}</p>
            </div>
            {/* Le ternaire choisit « Tirage à confirmer » si copies vaut null, sinon le nombre suivi de « ex. ». */}
            <p className="copies">{proof.copies === null ? 'Tirage à confirmer' : `${proof.copies} ex.`}</p>
            {/* Le statut complète la classe badge. Pour BAT 101 au départ, le span porte les classes badge et review. */}
            <span className={`badge ${proof.status}`}>{inReview ? 'À relire' : 'Validée'}</span>
        </li>
    )
}



src/App.tsx

import { ProofCard } from './components/ProofCard'
import { initialProofs } from './data/epreuves'

export default function App() {
    return (
        <main className="shell">
            <header className="masthead">
                <div>
                    <h1>Bon à tirer</h1>
                    <p>Atelier prépresse</p>
                </div>
            </header>
            <h2>Registre des épreuves</h2>
            <ul className="cards">
                {/* À chaque passage, proof désigne un dossier. map renvoie ici un tableau de cartes. */}
                {/* La clé suit le numéro du dossier, même si les cartes changent de place. */}
                {initialProofs.map((proof) => <ProofCard key={proof.id} proof={proof} />)}
            </ul>
        </main>
    )
}


// ----------------------------------------------------------------------------------------



// E2 · Valider un dossier et filtrer la liste

// src/components/ProofCard.tsx

// Proof décrit les propriétés d’un dossier pour TypeScript. Les valeurs arrivent par la prop proof.
import type { Proof } from '../data/epreuves'

type ProofCardProps = {
    proof: Proof
    // La carte peut appeler cette fonction avec un numéro. Elle utilise le nouveau statut au rendu suivant.
    onToggle: (id: number) => void
}

// Les accolades extraient les propriétés reçues. ProofCardProps décrit leurs types.
export function ProofCard({ proof, onToggle }: ProofCardProps) {
    // Ce test vaut true pour un dossier à relire. Il sert à choisir le texte à afficher.
    const inReview = proof.status === 'review'

    return (
        <li className="card">
            <div>
                <p className="reference">BAT {proof.id}</p>
                <h3>{proof.title}</h3>
                <p className="client">{proof.client}</p>
            </div>
            {/* Le ternaire choisit « Tirage à confirmer » si copies vaut null, sinon le nombre suivi de « ex. ». */}
            <p className="copies">{proof.copies === null ? 'Tirage à confirmer' : `${proof.copies} ex.`}</p>
            {/* Le statut complète la classe badge. Pour BAT 101 au départ, le span porte les classes badge et review. */}
            <span className={`badge ${proof.status}`}>{inReview ? 'À relire' : 'Validée'}</span>
            <div className="actions">
                {/* React appelle la fonction fléchée au clic. Elle transmet alors le numéro de cette carte. */}
                <button type="button" onClick={() => onToggle(proof.id)}>{inReview ? 'Valider' : 'Rouvrir'}</button>
            </div>
        </li>
    )
}

// ______________________________________________________________________


// ______________________________________________________________________
// src/App.tsx

import { useState } from 'react'
import { initialProofs } from './data/epreuves'
import { RegisterPage } from './pages/RegisterPage'

export default function App() {
    // React fournit la valeur actuelle et la fonction pour la mettre à jour.
    // Le tableau de départ sert de première valeur à cet état.
    const [proofs, setProofs] = useState(initialProofs)

    function toggleProof(id: number) {
        // React fournit dans current le dernier tableau disponible pour calculer la mise à jour.
        // map construit un nouveau tableau. Chaque dossier dont le numéro diffère est repris tel quel.
        setProofs((current) => current.map((proof) => {
            if (proof.id !== id) return proof
            // Pour le numéro demandé, les trois points copient les propriétés du dossier.
            // Le statut écrit après la copie remplace la valeur précédente.
            return { ...proof, status: proof.status === 'review' ? 'approved' : 'review' }
        }))
    }

    return (
        <main className="shell">
            <header className="masthead">
                <div>
                    <h1>Bon à tirer</h1>
                    <p>Atelier prépresse</p>
                </div>
            </header>
            {/* La prop onToggle transmet la fonction toggleProof. Le clic sur une carte déclenchera son appel. */}
            <RegisterPage proofs={proofs} onToggle={toggleProof} />
        </main>
    )
}

// ______________________________________________________________________


// ______________________________________________________________________
// src/pages/RegisterPage.tsx

import { useState } from 'react'
import { ProofCard } from '../components/ProofCard'
import type { Proof } from '../data/epreuves'

// Proof[] indique un tableau de dossiers. La page reçoit aussi la fonction de changement de statut.
type RegisterPageProps = {
    proofs: Proof[]
    onToggle: (id: number) => void
}

export function RegisterPage({ proofs, onToggle }: RegisterPageProps) {
    // La page mémorise la saisie et le choix du menu entre deux affichages.
    const [query, setQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    // On prépare le texte à comparer en gardant la saisie originale dans le champ.
    const search = query.trim().toLowerCase()
    // Le compteur examine tous les dossiers. length compte ceux qui restent après le filtre.
    const reviewCount = proofs.filter((proof) => proof.status === 'review').length
    // Les deux conditions reliées par && doivent être vraies pour garder cette carte.
    // Le symbole || accepte le choix all ou un statut identique. Une recherche vide convient à tous les titres.
    const visibleProofs = proofs.filter((proof) =>
        proof.title.toLowerCase().includes(search) && (statusFilter === 'all' || proof.status === statusFilter),
    )

    return (
        <>
            <h2>Registre des épreuves</h2>
            <p className="count">À relire : {reviewCount} / {proofs.length}</p>
            <div className="tools">
                <label>Rechercher un titre
                    {/* value montre la saisie mémorisée. onChange lit le nouveau texte à chaque modification. */}
                    <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
                </label>
                <label>Statut
                    {/* Le menu fournit la valeur de l’option choisie, par exemple review pour « À relire ». */}
                    <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                        <option value="all">Toutes</option>
                        <option value="review">À relire</option>
                        <option value="approved">Validées</option>
                    </select>
                </label>
            </div>
            {/* Quand la condition à gauche de && est vraie, React affiche le paragraphe à droite. */}
            {visibleProofs.length === 0 && <p className="empty" role="status">Aucune épreuve ne correspond.</p>}
            <ul className="cards">
                {/* La page crée une carte par résultat et lui transmet la fonction reçue d’App. */}
                {visibleProofs.map((proof) => <ProofCard key={proof.id} proof={proof} onToggle={onToggle} />)}
            </ul>
        </>
    )
}


// ==================================================================================


// E3 · Ajouter, sauvegarder et retrouver une épreuve

// src/components/ProofForm.tsx

import { useState, type FormEvent } from 'react'

type ProofFormProps = {
    // Le formulaire transmet les deux textes dans cet ordre à la fonction du parent.
    onAdd: (title: string, client: string) => void
}

export function ProofForm({ onAdd }: ProofFormProps) {
    // React garde la valeur de chaque champ et le message éventuel entre les frappes.
    const [title, setTitle] = useState('')
    const [client, setClient] = useState('')
    const [error, setError] = useState('')

    // Le type FormEvent précise que l’événement provient ici d’un formulaire HTML.
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        // Le bouton et la touche Entrée déclenchent tous deux cet envoi.
        // On empêche la navigation habituelle du navigateur pour traiter la saisie dans React.
        event.preventDefault()
        // Après trim(), un champ rempli uniquement d’espaces devient une chaîne vide.
        const cleanTitle = title.trim()
        const cleanClient = client.trim()
        // Le symbole || signifie « ou ». Un seul champ vide suffit pour refuser l’ajout.
        // Le return arrête la fonction avant l’ajout et laisse les deux champs remplis comme à la saisie.
        if (cleanTitle === '' || cleanClient === '') {
            setError('Renseignez le titre et le client.')
            return
        }
        // Les deux textes sont acceptés. App ajoute le dossier, puis le formulaire efface le brouillon et le message.
        onAdd(cleanTitle, cleanClient)
        setTitle('')
        setClient('')
        setError('')
    }

    return (
        <form className="entry" onSubmit={handleSubmit}>
            <label>Titre
                {/* Ce champ affiche title. À chaque frappe, setTitle reçoit le contenu actuel du champ. */}
                <input value={title} onChange={(event) => setTitle(event.target.value)} />
            </label>
            <label>Client
                <input value={client} onChange={(event) => setClient(event.target.value)} />
            </label>
            <button className="primary" type="submit">Ajouter l’épreuve</button>
            {/* Si error contient du texte, ce paragraphe apparaît sous les champs. */}
            {error && <p className="error" role="alert">{error}</p>}
        </form>
    )
}

// ______________________________________________________________________


// ______________________________________________________________________
// src/pages/RegisterPage.tsx

import { useState } from 'react'
import { ProofForm } from '../components/ProofForm'
import { ProofCard } from '../components/ProofCard'
import type { Proof } from '../data/epreuves'

// Proof[] indique un tableau de dossiers. Les autres props décrivent les actions fournies par App.
type RegisterPageProps = {
    proofs: Proof[]
    onToggle: (id: number) => void
    onAdd: (title: string, client: string) => void
}

export function RegisterPage({ proofs, onToggle, onAdd }: RegisterPageProps) {
    // La page mémorise la saisie et le choix du menu entre deux affichages.
    const [query, setQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    // On prépare le texte à comparer en gardant la saisie originale dans le champ.
    const search = query.trim().toLowerCase()
    // Le compteur examine tous les dossiers. length compte ceux qui restent après le filtre.
    const reviewCount = proofs.filter((proof) => proof.status === 'review').length
    // Les deux conditions reliées par && doivent être vraies pour garder cette carte.
    // Le symbole || accepte le choix all ou un statut identique. Une recherche vide convient à tous les titres.
    const visibleProofs = proofs.filter((proof) =>
        proof.title.toLowerCase().includes(search) && (statusFilter === 'all' || proof.status === statusFilter),
    )

    return (
        <>
            <h2>Registre des épreuves</h2>
            {/* La page transmet au formulaire la fonction reçue d’App pour ajouter le dossier. */}
            <ProofForm onAdd={onAdd} />
            <p className="count">À relire : {reviewCount} / {proofs.length}</p>
            <div className="tools">
                <label>Rechercher un titre
                    {/* value montre la saisie mémorisée. onChange lit le nouveau texte à chaque modification. */}
                    <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
                </label>
                <label>Statut
                    {/* Le menu fournit la valeur de l’option choisie, par exemple review pour « À relire ». */}
                    <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                        <option value="all">Toutes</option>
                        <option value="review">À relire</option>
                        <option value="approved">Validées</option>
                    </select>
                </label>
            </div>
            {/* Quand la condition à gauche de && est vraie, React affiche le paragraphe à droite. */}
            {visibleProofs.length === 0 && <p className="empty" role="status">Aucune épreuve ne correspond.</p>}
            <ul className="cards">
                {/* La page crée une carte par résultat et lui transmet la fonction reçue d’App. */}
                {visibleProofs.map((proof) => <ProofCard key={proof.id} proof={proof} onToggle={onToggle} />)}
            </ul>
        </>
    )
}
// ______________________________________________________________________


// ______________________________________________________________________
// src/App.tsx

import { useEffect, useState } from 'react'
import type { Proof } from './data/epreuves'
import { loadProofs, saveProofs } from './data/storage'
import { RegisterPage } from './pages/RegisterPage'

export default function App() {
    // React appelle la fonction loadProofs pour choisir le premier registre à afficher.
    // Une sauvegarde valide est ainsi relue avant que l’effet puisse écrire dans le navigateur.
    const [proofs, setProofs] = useState(loadProofs)
    // Cet état indique si la dernière écriture a réussi. Au départ, on suppose la sauvegarde possible.
    const [canSave, setCanSave] = useState(true)

    // React exécute cet effet après le premier affichage, puis quand le tableau proofs change.
    // Une recherche modifie les filtres dans la page et conserve le même tableau dans App.
    useEffect(() => {
        // Le service reçoit le registre et une fonction. Il appelle cette fonction avec true ou false.
        // Le deuxième argument s’appelle onResult dans le fichier storage.ts.
        saveProofs(proofs, setCanSave)
    }, [proofs])

    function addProof(title: string, client: string) {
        setProofs((current) => {
            // map extrait les numéros. Les trois points les passent séparément à Math.max.
            // Pour les quatre dossiers de départ, le maximum est 104. Avec un tableau vide, il reste 100.
            const id = Math.max(100, ...current.map((proof) => proof.id)) + 1
            // Le type Proof vérifie la forme de l’objet. La propriété title prend la valeur du paramètre title.
            const proof: Proof = { id, title, client, copies: null, status: 'review' }
            // Le nouveau dossier entre en tête, suivi de tous les dossiers du tableau précédent.
            return [proof, ...current]
        })
    }

    function toggleProof(id: number) {
        // React fournit dans current le dernier tableau disponible pour calculer la mise à jour.
        // map construit un nouveau tableau. Chaque dossier dont le numéro diffère est repris tel quel.
        setProofs((current) => current.map((proof) => {
            if (proof.id !== id) return proof
            // Pour le numéro demandé, les trois points copient les propriétés du dossier.
            // Le statut écrit après la copie remplace la valeur précédente.
            return { ...proof, status: proof.status === 'review' ? 'approved' : 'review' }
        }))
    }

    return (
        <main className="shell">
            <header className="masthead">
                <div>
                    <h1>Bon à tirer</h1>
                    <p>Atelier prépresse</p>
                </div>
            </header>
            {/* Si la sauvegarde échoue, l’alerte apparaît et le registre reste utilisable en mémoire. */}
            {!canSave && <p className="error" role="alert">Sauvegarde indisponible sur ce navigateur.</p>}
            {/* La prop onToggle transmet la fonction toggleProof. Le clic sur une carte déclenchera son appel. */}
            <RegisterPage proofs={proofs} onToggle={toggleProof} onAdd={addProof} />
        </main>
    )
}

// ===========================================================================

// E4 · Retrouver un dossier à partir de son adresse

// npm install react-router@7.18.5

// src/main.tsx

import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router'
import { createRoot } from 'react-dom/client'
import App from './App'
import './style.css'

// Vite fournit une balise portant l’identifiant root dans index.html.
// React y affiche App. Le ! indique à TypeScript que cette balise existe.
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        {/* Le routeur donne accès à l’adresse à tous les composants sous App, y compris les liens. */}
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>,
)

//______________________________________________________________


//______________________________________________________________
//src/components/ProofCard.tsx

import { Link } from 'react-router'
// Proof décrit les propriétés d’un dossier pour TypeScript. Les valeurs arrivent par la prop proof.
import type { Proof } from '../data/epreuves'

type ProofCardProps = {
    proof: Proof
    // La carte peut appeler cette fonction avec un numéro. Elle utilise le nouveau statut au rendu suivant.
    onToggle: (id: number) => void
}

// Les accolades extraient les propriétés reçues. ProofCardProps décrit leurs types.
export function ProofCard({ proof, onToggle }: ProofCardProps) {
    // Ce test vaut true pour un dossier à relire. Il sert à choisir le texte à afficher.
    const inReview = proof.status === 'review'

    return (
        <li className="card">
            <div>
                <p className="reference">BAT {proof.id}</p>
                <h3>{proof.title}</h3>
                <p className="client">{proof.client}</p>
            </div>
            {/* Le ternaire choisit « Tirage à confirmer » si copies vaut null, sinon le nombre suivi de « ex. ». */}
            <p className="copies">{proof.copies === null ? 'Tirage à confirmer' : `${proof.copies} ex.`}</p>
            {/* Le statut complète la classe badge. Pour BAT 101 au départ, le span porte les classes badge et review. */}
            <span className={`badge ${proof.status}`}>{inReview ? 'À relire' : 'Validée'}</span>
            <div className="actions">
                {/* Avec le numéro 101, le texte construit entre les accents graves donne /epreuves/101. */}
                <Link to={`/epreuves/${proof.id}`}>Voir la fiche</Link>
                {/* React appelle la fonction fléchée au clic. Elle transmet alors le numéro de cette carte. */}
                <button type="button" onClick={() => onToggle(proof.id)}>{inReview ? 'Valider' : 'Rouvrir'}</button>
            </div>
        </li>
    )
}
//____________________________________________________________________


//__________________________________________________________________
// src/App.tsx

import { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router'
import { ProofPage } from './pages/ProofPage'
import type { Proof } from './data/epreuves'
import { loadProofs, saveProofs } from './data/storage'
import { RegisterPage } from './pages/RegisterPage'

export default function App() {
    // React appelle la fonction loadProofs pour choisir le premier registre à afficher.
    // Une sauvegarde valide est ainsi relue avant que l’effet puisse écrire dans le navigateur.
    const [proofs, setProofs] = useState(loadProofs)
    // Cet état indique si la dernière écriture a réussi. Au départ, on suppose la sauvegarde possible.
    const [canSave, setCanSave] = useState(true)

    // React exécute cet effet après le premier affichage, puis quand le tableau proofs change.
    // Une recherche modifie les filtres dans la page et conserve le même tableau dans App.
    useEffect(() => {
        // Le service reçoit le registre et une fonction. Il appelle cette fonction avec true ou false.
        // Le deuxième argument s’appelle onResult dans le fichier storage.ts.
        saveProofs(proofs, setCanSave)
    }, [proofs])

    function addProof(title: string, client: string) {
        setProofs((current) => {
            // map extrait les numéros. Les trois points les passent séparément à Math.max.
            // Pour les quatre dossiers de départ, le maximum est 104. Avec un tableau vide, il reste 100.
            const id = Math.max(100, ...current.map((proof) => proof.id)) + 1
            // Le type Proof vérifie la forme de l’objet. La propriété title prend la valeur du paramètre title.
            const proof: Proof = { id, title, client, copies: null, status: 'review' }
            // Le nouveau dossier entre en tête, suivi de tous les dossiers du tableau précédent.
            return [proof, ...current]
        })
    }

    function toggleProof(id: number) {
        // React fournit dans current le dernier tableau disponible pour calculer la mise à jour.
        // map construit un nouveau tableau. Chaque dossier dont le numéro diffère est repris tel quel.
        setProofs((current) => current.map((proof) => {
            if (proof.id !== id) return proof
            // Pour le numéro demandé, les trois points copient les propriétés du dossier.
            // Le statut écrit après la copie remplace la valeur précédente.
            return { ...proof, status: proof.status === 'review' ? 'approved' : 'review' }
        }))
    }

    return (
        <main className="shell">
            <header className="masthead">
                <div>
                    <h1>Bon à tirer</h1>
                    <p>Atelier prépresse</p>
                </div>
            </header>
            {/* Si la sauvegarde échoue, l’alerte apparaît et le registre reste utilisable en mémoire. */}
            {!canSave && <p className="error" role="alert">Sauvegarde indisponible sur ce navigateur.</p>}
            {/* App garde son état pendant que le routeur change la page affichée. */}
            <Routes>
                <Route path="/" element={<RegisterPage proofs={proofs} onToggle={toggleProof} onAdd={addProof} />} />
                {/* La fiche reçoit tous les dossiers. Le paramètre id indique celui à chercher. */}
                <Route path="/epreuves/:id" element={<ProofPage proofs={proofs} />} />
                {/* Cette route de secours traite les autres chemins, comme /archives. */}
                <Route path="*" element={
                                     <section className="detail">
                                        <h2>Page introuvable</h2>
                                        <Link className="back" to="/">Retour au registre</Link>
                                    </section>
                                } />
            </Routes>
        </main>
    )
}

// ________________________________________________________________


//_______________________________________________________________
// src/pages/ProofPage.tsx

import { Link, useParams } from 'react-router'
import type { Proof } from '../data/epreuves'

type ProofPageProps = {
    proofs: Proof[]
}

export function ProofPage({ proofs }: ProofPageProps) {
    // Le nom id reprend le paramètre :id déclaré dans App. Pour /epreuves/101, sa valeur est le texte "101".
    const { id } = useParams()
    // String transforme le nombre 101 en texte pour que === compare des valeurs du même type.
    // find renvoie le premier dossier correspondant, ou undefined si le numéro manque.
    const proof = proofs.find((item) => String(item.id) === id)

    // La route a bien été reconnue. Ce retour termine la fonction si le registre ne contient pas ce dossier.
    if (!proof) {
        return (
            <section className="detail">
                <h2>Épreuve introuvable</h2>
                <Link className="back" to="/">Retour au registre</Link>
            </section>
        )
    }

    return (
        <section className="detail">
            <p className="reference">BAT {proof.id}</p>
            <h2>{proof.title}</h2>
            {/* Dans cette liste, chaque dt nomme une information et le dd qui suit affiche sa valeur. */}
            <dl>
                <dt>Client</dt><dd>{proof.client}</dd>
                <dt>Tirage</dt><dd>{proof.copies === null ? 'Tirage à confirmer' : `${proof.copies} ex.`}</dd>
                <dt>Statut</dt><dd>{proof.status === 'review' ? 'À relire' : 'Validée'}</dd>
            </dl>
            <Link className="back" to="/">Retour au registre</Link>
        </section>
    )
}







