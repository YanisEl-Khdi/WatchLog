import {BrowserRouter, Link, Route, Routes} from "react-router-dom";
import './assets/App.css'
import LoginPage from "./login/LoginPage.tsx";

export default function App() {
    return (
        <BrowserRouter>
            <Link to='/login'>Connexion</Link>
            
            <Routes>
                <Route path='/' element={<h1>Page d'acceuil</h1>}/>
                <Route path='/login' element={<LoginPage/>}/>
            </Routes>
        </BrowserRouter>
    );
}
