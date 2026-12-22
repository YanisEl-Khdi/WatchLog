import { Navigate, Outlet } from 'react-router-dom';
import {useAuth} from "./AuthContext.tsx";


export default function GuestRoute() {
    const {user, loading} = useAuth();

    if (loading) {
        return <p>Chargement...</p>;
    }

    if (user) {
        return <Navigate to="/" replace/>;
    }

    return <Outlet/>;
}
