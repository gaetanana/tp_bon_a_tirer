import {initialProofs} from "./data/epreuves.ts";
import ProofCard from "./components/ProofCard.tsx";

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
                {initialProofs.map((proof) => (
                    <li  key={proof.id} className="card"><ProofCard epreuve={proof}/></li>))}
            </ul>


        </main>
    )
}