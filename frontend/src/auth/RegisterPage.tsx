import * as React from "react";
import api from "../api/axios.ts";
import {useState} from "react";
import {type NavigateFunction, useNavigate} from "react-router-dom";
import axios from "axios";


export default function RegisterPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<FormData>(initialForm);
    
    return (
        <form onSubmit={e => onSubmit(e,  formData, navigate)}>
            <div>
                <label htmlFor={'name'}>Nom d'utilisateur</label>
                <input required
                    id={'name'} type={'text'} name={'name'} 
                    value={formData.name} onChange={e => handleChange(e, setFormData)}
                />
            </div>

            <div>
                <label htmlFor={'email'}>Email</label>
                <input required
                       id={'email'} type={'text'} name={'email'}
                       value={formData.email} onChange={e => handleChange(e, setFormData)}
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
                <label htmlFor={'passwordConfirmation'}>Confirmation du mot de passe</label>
                <input required
                       id={'passwordConfirmation'} type={'password'} name={'password_confirmation'}
                       value={formData.password_confirmation} onChange={e => handleChange(e, setFormData)}
                />
            </div>
            
            <div>
                <input type={'submit'}/>
            </div>
        </form>
    );
}




const initialForm = {
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
}

type FormData = typeof initialForm;



function handleChange(
    e: React.ChangeEvent<HTMLInputElement>,
    setFormData: React.Dispatch<React.SetStateAction<FormData>>
){
    setFormData(prev => ({
        ...prev,
        [e.target.name]: e.target.value
    }));
}



async function onSubmit(
    e: React.SubmitEvent<HTMLFormElement>,
    formData: FormData,
    navigate: NavigateFunction
) {
    e.preventDefault();
    
    try {
        await api.get('/sanctum/csrf-cookie');
        
        await api.post('/register', formData);
        navigate('/');
    }
    catch (err) {
        if (axios.isAxiosError(err)) {
            if (err.response) {
                const data = err.response.data;
                
                alert(data.message);

                for (const errorsKey in data.errors) {
                    console.log(
                        Object.values(data.errors[errorsKey])
                            .reduce(
                                ((prev, curr) => prev + '\n\t' + curr), 
                                `${errorsKey}:`
                            )
                    )
                }
            }
        }
        else {
            alert("Erreur interne");
            console.log(err);
        }
    }
}
