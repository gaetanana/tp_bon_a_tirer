import {Link} from "react-router";

export default function NotFoundPage() {
    return (
        <section className="detail">
            <h2>Page introuvable</h2>
            <Link className="back" to="/">Retour au registre</Link>
        </section>
    )
}
