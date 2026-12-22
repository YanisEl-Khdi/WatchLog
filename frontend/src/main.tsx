import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import LoginPage from "./auth/pages/LoginPage.tsx";
import RegisterPage from "./auth/pages/RegisterPage.tsx";
import ProtectedRoute from "./auth/ProtectedRoute.tsx";
import HomePage from "./home/HomePage.tsx";
import {AuthProvider} from "./auth/AuthContext.tsx";
import './assets/index.css';
import GuestRoute from "./auth/GuestRoute.tsx";
import NotFoundPage from "./NotFoundPage.tsx";


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route element={<ProtectedRoute/>}>
                        <Route path='/' element={<HomePage/>}/>
                    </Route>
                    
                    <Route element={<GuestRoute/>}>
                        <Route path='/login' element={<LoginPage/>}/>
                        <Route path='/register' element={<RegisterPage/>}/>
                    </Route>
                    
                    <Route path='*' element={<NotFoundPage/>}/>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    </StrictMode>
);
