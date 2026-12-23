export interface User {
	id: number;
	username: string;
	email: string;
}

export interface LoginCredentials {
	username: string;
	password: string;
	remember: boolean;
}

export interface RegisterData {
	username: string;
	email: string;
	password: string;
	password_confirmation: string;
}

export interface AuthContextType {
	user: User | null;
	loading: boolean;
	login: (credentials: LoginCredentials) => Promise<void>;
	register: (data: RegisterData) => Promise<void>;
	logout: () => Promise<void>;
}
