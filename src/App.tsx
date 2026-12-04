import {useState} from "react";
import {initialProofs} from "./data/epreuves.ts";
import RegisterPage from "./pages/RegisterPage.tsx";


export default function App() {
    const [proofs, setProofs] = useState(initialProofs);

    function changeStatus(id: number) {
        setProofs(proofs.map((proof) =>
            proof.id === id
                ? {...proof, status: (proof.status === 'approved' ? 'review' : 'approved')}
                : proof
        ))
    }

    return (
        <main className="shell">
            <header className="masthead">
                <div>
                    <h1>Bon à tirer</h1>
                    <p>Atelier prépresse</p>
                </div>
            </header>
            <RegisterPage listeEpreuve={proofs} onChangeStatus={changeStatus}/>
        </main>
    )
}