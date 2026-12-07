import {Link, useParams} from "react-router";
import type {Proof} from "../data/epreuves.ts";

type ProofPageProps = {
    listeEpreuve: Proof[]
}

export default function ProofPage(props: ProofPageProps) {
    // useParams donne du texte ("101") : on le convertit en nombre pour le comparer à id
    const {id} = useParams();
    const epreuve = props.listeEpreuve.find((proof) => proof.id === Number(id));

    if (epreuve === undefined) {
        return (
            <section className="detail">
                <h2>Épreuve introuvable</h2>
                <Link className="back" to="/">Retour au registre</Link>
            </section>
        )
    }

    return (
        <section className="detail">
            <p className="reference">BAT {epreuve.id}</p>
            <h2>{epreuve.title}</h2>
            <dl>
                <dt>Client</dt>
                <dd>{epreuve.client}</dd>
                <dt>Tirage</dt>
                <dd>{epreuve.copies === null ? 'Tirage à confirmer' : `${epreuve.copies} ex.`}</dd>
                <dt>Statut</dt>
                <dd>{epreuve.status === 'approved' ? 'Validée' : 'À relire'}</dd>
            </dl>
            <Link className="back" to="/">Retour au registre</Link>
        </section>
    )
}
