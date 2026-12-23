import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import api from '../api/axios.ts';
import type {AuthContextType, LoginCredentials, RegisterData, User} from './types.ts';


const AuthContext = createContext<AuthContextType | null>(null);


const authService = {
	/**
	 * Récupère l'utilisateur actuellement connecté via le cookie de session.
	 */
	async getUser(): Promise<User> {
		const response = await api.get<User>('/api/user');
		return response.data;
	},
	
	
	/**
	 * Initialise le cookie CSRF puis connecte l'utilisateur.
	 */
	async login(credentials: LoginCredentials): Promise<User> {
		await api.get('/sanctum/csrf-cookie');
		const response = await api.post<{user: User}>('/login', credentials);
		return response.data.user;
	},
	
	
	/**
	 * Initialise le cookie CSRF puis crée un nouveau compte et connecte l'utilisateur.
	 */
	async register(data: RegisterData): Promise<User> {
		await api.get('/sanctum/csrf-cookie');
		const response = await api.post<{user: User}>('/register', data);
		return response.data.user;
	},
	
	
	/**
	 * Déconnecte l'utilisateur côté serveur et détruit sa session.
	 */
	async logout(): Promise<void> {
		await api.post('/logout');
	}
};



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
