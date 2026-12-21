import {BrowserRouter, Link, Route, Routes} from "react-router-dom";
import './assets/App.css'
import LoginPage from "./auth/LoginPage.tsx";
import RegisterPage from "./auth/RegisterPage.tsx";

export default function App() {
    return (
        <BrowserRouter>
            <Link to='/login'>Connexion</Link>
            <Link to='/register'>Inscription</Link>
            
            <Routes>
                <Route path='/' element={<h1>Page d'acceuil</h1>}/>
                <Route path='/login' element={<LoginPage/>}/>
                <Route path='/register' element={<RegisterPage/>}/>
            </Routes>
        </BrowserRouter>
    );
}
