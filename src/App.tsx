import {useEffect, useState} from "react";
import {type Proof} from "./data/epreuves.ts";
import {Route, Routes} from "react-router";
import RegisterPage from "./pages/RegisterPage.tsx";
import ProofPage from "./pages/ProofPage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";
import {loadProofs, saveProofs} from "./data/storage.ts";


export default function App() {
    const [proofs, setProofs] = useState(loadProofs);
    const [canSave, setCanSave] = useState<boolean>(true);

    function changeStatus(id: number) {
        setProofs(proofs.map((proof) =>
            proof.id === id
                ? {...proof, status: (proof.status === 'approved' ? 'review' : 'approved')}
                : proof
        ))
    }

    function onAdd(titre: string, client: string) {
        const nouvelId = proofs.length > 0
            ? Math.max(...proofs.map(item => item.id)) + 1 : 101;
        const newProof: Proof = {
            id: nouvelId,
            title: titre,
            client: client,
            copies: null,
            status: "review"
        }
        setProofs((prevProofs) => [newProof, ...prevProofs]);
    }

    useEffect(() => {
        saveProofs(proofs, setCanSave)
    }, [proofs])

    return (
        <main className="shell">
            <header className="masthead">
                {canSave ? '' : <p>La sauvegarde n'est pas activé</p>}
                <div>
                    <h1>Bon à tirer</h1>
                    <p>Atelier prépresse</p>
                </div>
            </header>
            <Routes>
                <Route path="/" element={
                    <RegisterPage listeEpreuve={proofs} onChangeStatus={changeStatus} onAdd={onAdd}/>
                }/>
                <Route path="/epreuves/:id" element={<ProofPage listeEpreuve={proofs}/>}/>
                <Route path="*" element={<NotFoundPage/>}/>
            </Routes>
        </main>
    )
}