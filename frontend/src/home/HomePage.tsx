import {useNavigate} from "react-router-dom";
import {useAuth} from "../auth/AuthContext.tsx";


export default function HomePage() {
    const {user, logout} = useAuth();
    const navigate = useNavigate();
    
    const handleLogout = async () => {
        await logout();
        navigate('/login');
    }
    

    return (
        <>
            <button onClick={handleLogout}>Déconnexion</button>
            
            <p>Page principale</p>
            
            <p>{Object.values(user!).toString()}</p>
            
        </>
    );
}
