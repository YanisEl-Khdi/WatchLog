import api from '../api/axios';
import type {LoginCredentials, RegisterData, User} from "./types.ts";


export const authService = {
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
        const response = await api.post<{ user: User }>('/login', credentials);
        return response.data.user;
    },


    /**
     * Initialise le cookie CSRF puis crée un nouveau compte et connecte l'utilisateur.
     */
    async register(data: RegisterData): Promise<User> {
        await api.get('/sanctum/csrf-cookie');
        const response = await api.post<{ user: User }>('/register', data);
        return response.data.user;
    },


    /**
     * Déconnecte l'utilisateur côté serveur et détruit sa session.
     */
    async logout(): Promise<void> {
        await api.post('/logout');
    },
};
