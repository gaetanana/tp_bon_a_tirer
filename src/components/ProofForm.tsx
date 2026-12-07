import {useState} from "react";

type FormProof = {
    onAdd: (title: string, client: string) => void
}

export default function ProofForm(props: FormProof) {
    const [titre, setTitre] = useState("");
    const [client, setClient] = useState("");
    const [erreur, setErreur] = useState("");

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const titreClean = titre.trim();
        const clientClean = client.trim();
        // Les vérifications
        if (clientClean.length <= 0 || titreClean.length <= 0) {
            setErreur("Veillez renseigner un titre et un client");
            return;
        }
        props.onAdd(titreClean, clientClean);
        setErreur("");
    }

    return (
        <>
            <form className="entry" onSubmit={handleSubmit}>

                <label>Titre
                    <input
                        id="titre"
                        value={titre}
                        onChange={e => setTitre(e.target.value)}
                        type="text"
                    />
                </label>
                <label>
                    Client
                    <input
                        id="client"
                        value={client}
                        onChange={e => setClient(e.target.value)}
                        type="text"
                    />
                </label>
                <button className="primary">Ajouter l'épreuve</button>
                {erreur.length > 0 ? <p className="error">{erreur}</p> : ''}
            </form>

        </>
    )
}