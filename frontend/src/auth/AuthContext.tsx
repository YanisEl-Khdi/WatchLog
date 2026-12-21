import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import type {AuthContextType, LoginCredentials, RegisterData, User} from "./types.ts";
import {authService} from "./authService.tsx";


const AuthContext = createContext<AuthContextType | null>(null);


export function AuthProvider({children}: {children: ReactNode}) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        authService.getUser()
            .then((userData) => setUser(userData))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    const login = async (credentials: LoginCredentials) => {
        const userData = await authService.login(credentials);
        setUser(userData);
    };

    const register = async (data: RegisterData) => {
        const userData = await authService.register(data);
        setUser(userData);
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
    };

    
    return (
        <AuthContext.Provider value={{user, loading, login, register, logout}}>
            {children}
        </AuthContext.Provider>
    );
}



export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth doit être utilisé à l’intérieur de AuthProvider');
    }

    return context;
}
