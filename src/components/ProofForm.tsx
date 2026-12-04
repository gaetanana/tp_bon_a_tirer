import {useState} from "react";

type FormProof = {
    onAdd : (title:string, client:string) => void
}

export default function ProofForm() {
    const [titre,setTitre] = useState("");
    const [client,setClient] = useState("");
    const [erreur,setErreur] = useState("");


    return (
        <>

            <form className="entry" onSubmit={e => e.preventDefault()}>
                <label>Titre</label>
                <input
                type="text"/>


            </form>

        </>
    )
}