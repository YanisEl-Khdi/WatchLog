import * as React from "react";
import axios from "axios";


export function handleChange<T>(
    e: React.ChangeEvent<HTMLInputElement>,
    setFormData: React.Dispatch<React.SetStateAction<T>>
) {
    const value = (e.target.type === 'checkbox')
        ? e.target.checked
        : e.target.value;

    setFormData(
        prev => ({
            ...prev,
            [e.target.name]: value
        })
    );
}


export function extractErrors(err: unknown): string[] {
    if (axios.isAxiosError(err)) {
        if (err.response) {
            return [err.response.data.message, err.response.data.errors];
        }
        
        if (err.request) {
            return ['Serveur injoignable', err.request]
        }
        
        return ['Erreur de configuration Axios', err.message];
    }
    
    if (err instanceof Error) {
        return ['Erreur interne JS', err.toString()];
    }
    
    return ['Erreur inconnue', ''];
}
