import * as React from "react";
import {useState} from "react";
import type {AuthContextType, LoginCredentials} from "../types.ts";
import {extractErrors, handleChange} from "./utils.ts";
import {useAuth} from "../AuthContext.tsx";
import {type NavigateFunction, useNavigate} from "react-router-dom";


export default function LoginPage() {
    const initialForm: LoginCredentials  = {
        name: '',
        password: '',
        remember: false
    }
    const [formData, setFormData] = useState<LoginCredentials>(initialForm);
    
    const authContext = useAuth();
    const navigate = useNavigate();
    
    return (
        <form onSubmit={e => onSubmit(e, formData, authContext, navigate)}>
            <div>
                <label htmlFor={'name'}>Nom d'utilisateur</label>
                <input required
                    id={'name'} type={'text'} name={'name'} 
                    value={formData.name} onChange={e => handleChange(e, setFormData)}
                />
            </div>

            <div>
                <label htmlFor={'password'}>Mot de passe</label>
                <input required
                    id={'password'} type={'password'} name={'password'}
                    value={formData.password} onChange={e => handleChange(e, setFormData)}
                />
                
                <input 
                    type={'checkbox'} name={'remember'}
                    value={formData.remember.toString()} onChange={e => handleChange(e, setFormData)}
                />
            </div>
            
            <div>
                <input type={'submit'}/>
            </div>
        </form>
    );
}



async function onSubmit(
    e: React.SubmitEvent<HTMLFormElement>,
    formData: LoginCredentials,
    authContext: AuthContextType,
    navigate: NavigateFunction
) {
    e.preventDefault();
    
    try {
        await authContext.login(formData);
        navigate('/');
    }
    catch (err) {
        const errors = extractErrors(err);
        
        alert(errors[0]);
        console.log(errors[1]);
    }
}
