import ProofCard from "../components/ProofCard.tsx";
import type {FiltersStatusType, Proof} from "../data/epreuves.ts";
import {useState} from "react";

type RegisterPageProps = {
    listeEpreuve: Proof[]
    onChangeStatus: (id: number) => void
}

export default function RegisterPage(props: RegisterPageProps) {
    const [recherche, setRecherche] = useState('');
    const [filtreStatut, setFiltreStatut] = useState<FiltersStatusType>('all');

    function countToReview(): number {
        let count = 0;
        for (const epreuve of props.listeEpreuve) {
            if(epreuve.status === 'review'){
                count++;
            }
        }
        return count;
    }


    const normalizeRequest = recherche.toLowerCase().trim();
    const listeFiltre: Proof[] = props.listeEpreuve.filter((epreuve) => {
        // 1. Le titre contient-il le texte tapé ? (sans tenir compte des majuscules)
        const nomOk = epreuve.title.toLowerCase().includes(normalizeRequest);
        // 2. Le statut correspond-il au menu ? ("all" laisse tout passer)
        const statutOk = filtreStatut === 'all' || epreuve.status === filtreStatut;
        // L'épreuve reste affichée seulement si les deux critères sont vrais
        return nomOk && statutOk;
    })

    return (
        <>
            <h2>Registre des épreuves</h2>
            <p className="count">À relire : {countToReview()} / {props.listeEpreuve.length}</p>
            <div className="tools">
                <label>
                    Rechercher un titre
                    <input
                        type="search"
                        value={recherche}
                        onChange={(event) => setRecherche(event.target.value)}
                    />
                </label>
                <label>
                    Statut
                    <select
                        value={filtreStatut}
                        onChange={(event) => setFiltreStatut(event.target.value as FiltersStatusType)}
                    >
                        <option value="all">Toutes</option>
                        <option value="review">À relire</option>
                        <option value="approved">Validées</option>
                    </select>
                </label>
            </div>
            {listeFiltre.length === 0 ? (
                <p className="empty">Aucune épreuve ne correspond.</p>
            ) : (
                <ul className="cards">
                    {listeFiltre.map((proof) => (
                        <li key={proof.id} className="card">
                            <ProofCard epreuve={proof} onChangeStatus={props.onChangeStatus}/>
                        </li>
                    ))}
                </ul>
            )}
        </>
    )
}