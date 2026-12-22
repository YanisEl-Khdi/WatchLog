import * as React from "react";
import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import type {RegisterData} from "../types.ts";
import {extractErrors, handleChange} from "./utils.ts";
import {useAuth} from "../AuthContext.tsx";


export default function RegisterPage() {
    const initialForm: RegisterData = {
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    }
    const [formData, setFormData] = useState<RegisterData>(initialForm);
    
    const authContext = useAuth();
    const navigate = useNavigate();


    const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            await authContext.register(formData);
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
            <p>Vous avez déjà un compte ? <Link to='/login'>Connectez-vous</Link></p>
            
            <form onSubmit={onSubmit}>
                <legend>S'inscrire</legend>
                
                <div>
                    <label htmlFor='name'>Nom d'utilisateur</label>
                    <input required
                        id='name' type='text' name='name' 
                        value={formData.name} onChange={e => handleChange(e, setFormData)}
                    />
                </div>
    
                <div>
                    <label htmlFor='email'>Email</label>
                    <input required
                           id='email' type='text' name='email'
                           value={formData.email} onChange={e => handleChange(e, setFormData)}
                    />
                </div>
    
                <div>
                    <label htmlFor='password'>Mot de passe</label>
                    <input required
                        id='password' type='password' name='password'
                        value={formData.password} onChange={e => handleChange(e, setFormData)}
                    />
                </div>
    
                <div>
                    <label htmlFor='passwordConfirmation'>Confirmation du mot de passe</label>
                    <input required
                           id='passwordConfirmation' type='password' name='password_confirmation'
                           value={formData.password_confirmation} onChange={e => handleChange(e, setFormData)}
                    />
                </div>
                
                <div>
                    <input type='submit'/>
                </div>
            </form>
        </>
    );
}
