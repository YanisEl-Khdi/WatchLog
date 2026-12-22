import {useEffect, useRef} from "react";
import {authService} from "../auth/authService.tsx";
import {useNavigate} from "react-router-dom";


export default function HomePage() {
    const ref = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        authService.getUser()
            .then(r => ref.current!.innerText = Object.values(r).toString())
            .catch(() => ref.current!.innerText = "erreur");
    }, []);
    
    const navigate = useNavigate();
    const handleLogout = async () => {
        await authService.logout();
        navigate('/login');
    }
    

    return (
        <>
            <button onClick={handleLogout}>Déconnexion</button>
            
            <p>Page principale</p>
            
            <p ref={ref}>
            </p>
            
        </>
    );
}
