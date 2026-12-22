import * as React from "react";
import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import type {LoginCredentials} from "../types.ts";
import {extractErrors, handleChange} from "./utils.ts";
import {useAuth} from "../AuthContext.tsx";


export default function LoginPage() {
    const initialForm: LoginCredentials  = {
        name: '',
        password: '',
        remember: false
    }
    const [formData, setFormData] = useState<LoginCredentials>(initialForm);
    
    const authContext = useAuth();
    const navigate = useNavigate();
    
    
    const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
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
    
    
    return (
        <>
            <p>Vous n'avez pas de compte ? <Link to='/register'>Inscrivez-vous</Link></p>
            
            <form onSubmit={onSubmit}>
                <legend>Se connecter</legend>
                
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
                </div>
                
                <div>
                    <label htmlFor={'password'}>Se souvenir de moi</label>
                    <input
                        type={'checkbox'} name={'remember'}
                        checked={formData.remember} onChange={e => handleChange(e, setFormData)}
                    />
                </div>
                
                <div>
                    <input type={'submit'}/>
                </div>
            </form>
        </>

    );
}
