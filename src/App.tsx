import {useState} from "react";
import {initialProofs, type Proof} from "./data/epreuves.ts";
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

    function onAdd(titre: string, client: string) {
        const nouvelId = proofs.length > 0
            ? Math.max(...proofs.map(item => item.id)) + 1
            : 1;
        const newProof: Proof = {
            id: nouvelId,
            title: titre
            , client: client
            , copies: 0
            , status: "review"
        }
        setProofs((prevProofs) => [...prevProofs, newProof]);
    }

    return (
        <main className="shell">
            <header className="masthead">
                <div>
                    <h1>Bon à tirer</h1>
                    <p>Atelier prépresse</p>
                </div>
            </header>
            <RegisterPage listeEpreuve={proofs} onChangeStatus={changeStatus}
                          onAdd={onAdd}/>
        </main>
    )
}