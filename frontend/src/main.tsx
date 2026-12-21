import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Link, Route, Routes} from "react-router-dom";
import LoginPage from "./auth/pages/LoginPage.tsx";
import RegisterPage from "./auth/pages/RegisterPage.tsx";
import ProtectedRoute from "./auth/ProtectedRoute.tsx";
import HomePage from "./home/HomePage.tsx";
import {AuthProvider} from "./auth/AuthContext.tsx";
import './assets/index.css';


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AuthProvider>
            <BrowserRouter>
                <Link to='/login'>Connexion</Link>
                <Link to='/register'>Inscription</Link>
    
                <Routes>
                    <Route element={<ProtectedRoute/>}>
                        <Route path='/' element={<HomePage/>}/>
                    </Route>
    
                    <Route path='/login' element={<LoginPage/>}/>
                    <Route path='/register' element={<RegisterPage/>}/>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    </StrictMode>
);
