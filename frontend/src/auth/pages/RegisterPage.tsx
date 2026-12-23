import * as React from 'react';
import {useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import type {RegisterData} from '../types.ts';
import {extractErrors, handleChange} from './utils.ts';
import {useAuth} from '../AuthContext.tsx';


export default function RegisterPage() {
	const initialForm: RegisterData = {
		username: '',
		email: '',
		password: '',
		password_confirmation: ''
	};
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
	};
	
	
	return (
		<>
			<p>Vous avez déjà un compte ? <Link to='/login'>Connectez-vous</Link></p>
			
			<form onSubmit={onSubmit}>
				<legend>S'inscrire</legend>
				
				<div>
					<label htmlFor='username'>Nom d'utilisateur</label>
					<input
						id='username' type='text' name='username' required
						value={formData.username} onChange={e => handleChange(e, setFormData)}
					/>
				</div>
				
				<div>
					<label htmlFor='email'>Email</label>
					<input
						id='email' type='text' name='email' required
						value={formData.email} onChange={e => handleChange(e, setFormData)}
					/>
				</div>
				
				<div>
					<label htmlFor='password'>Mot de passe</label>
					<input
						id='password' type='password' name='password' required
						value={formData.password} onChange={e => handleChange(e, setFormData)}
					/>
				</div>
				
				<div>
					<label htmlFor='passwordConfirmation'>Confirmation du mot de passe</label>
					<input
						id='passwordConfirmation' type='password' name='password_confirmation' required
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
