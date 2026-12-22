import {Link} from "react-router-dom";


export default function NotFoundPage() {
    return (
        <>
            <p>Erreur 404: Page inexistante</p>
            
            <p>Cliquez <Link to='/'>ici</Link> pour revenir vers l'accueil</p>
        </>
    );
}