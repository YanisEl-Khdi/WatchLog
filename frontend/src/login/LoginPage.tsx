import * as React from "react";
import api from "../api/axios.ts";
import {useState} from "react";
import {useNavigate} from "react-router-dom";


export default function LoginPage() {
    const [formData, setFormData] = useState<FormData>(initialForm);
    
    return (
        <form onSubmit={e => onSubmit(e,  formData)}>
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




const initialForm = {
    name: '',
    password: '',
    remember: false
}

type FormData = typeof initialForm;



function handleChange(
    e: React.ChangeEvent<HTMLInputElement>,
    setFormData: React.Dispatch<React.SetStateAction<FormData>>
){
    let value = (e.target.type === 'checkbox')
        ? e.target.checked
        : e.target.value;
    
    setFormData(prev => ({
        ...prev,
        [e.target.name]: value
    }));
}



async function onSubmit(e: React.SubmitEvent<HTMLFormElement>, formData: FormData) {
    e.preventDefault();
    
    await api.get('/sanctum/csrf-cookie');
    
    api.post('/login', formData)
        .then(res => res.data)
        .then(() => useNavigate()('/'))
        .catch(err => alert(err?.response?.data?.message || "Erreur de connexion"));
}