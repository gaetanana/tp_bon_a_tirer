import ProofCard from "../components/ProofCard.tsx";
import type {Proof} from "../data/epreuves.ts";

type RegisterPageProps = {
    listeEpreuve : Proof[]
    onChangeStatus: (id:number) => void
}

export default function RegisterPage(props: RegisterPageProps) {

    return (
        <>
            <h2>Registre des épreuves</h2>
            <ul className="cards">
                {props.listeEpreuve.map((proof) => (
                    <li key={proof.id} className="card"><ProofCard epreuve={proof} onChangeStatus={props.onChangeStatus}/></li>))}
            </ul>
        </>
    )
}