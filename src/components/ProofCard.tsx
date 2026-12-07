import {Link} from "react-router";
import {type Proof} from "./../data/epreuves.ts"

type ProofCardProps = {
    epreuve: Proof
    onChangeStatus: (id: number) => void
}

export default function ProofCard(props: ProofCardProps) {
    return (<>
        <div>
            <p className="reference">BAT {props.epreuve.id}</p>
            <h3>{props.epreuve.title}</h3>
            <p className="client">{props.epreuve.client}</p>
        </div>

        <p className="copies">
            {props.epreuve.copies === null ? 'Tirage à confirmer' : `${props.epreuve.copies} ex.`}
        </p>
        <span className={`badge ${props.epreuve.status}`}>
            {props.epreuve.status === 'approved' ? 'Validée' : 'À relire'}
        </span>
        <div className="actions">
            <button onClick={()=>props.onChangeStatus(props.epreuve.id)}>
                {props.epreuve.status === 'approved' ? 'Rouvrir' : 'Valider'}
            </button>
            <Link to={`/epreuves/${props.epreuve.id}`}>Voir la fiche</Link>
        </div>
    </>)
}
