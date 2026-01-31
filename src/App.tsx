import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import CourseList from './components/CourseList';
import './App.css';

const App: React.FC = () => {
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {        
        const storedToken = localStorage.getItem('token');        
        if (storedToken) {
            // Aquí podrías validar el token (por ejemplo, verificar expiración)
            setToken(storedToken);
        }
        setLoading(false);
    }, []);

    const handleLogin = (newToken: string) => {        
        setToken(newToken);
        localStorage.setItem('token', newToken);
    };

    const handleLogout = () => {
        console.log('App: handleLogout');
        setToken(null);
        localStorage.removeItem('token');
    };

    if (loading) {
        return <div className="loading">Cargando...</div>;
    }

    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route 
                        path="/" 
                        element={
                            token ? <Navigate to="/cursos" /> : <Login onLogin={handleLogin} />
                        } 
                    />
                    <Route 
                        path="/cursos" 
                        element={
                            token ? (
                                <>
                                    <button onClick={handleLogout} className="logout-button">
                                        Cerrar Sesión
                                    </button>
                                    {/* Pasamos el token a CourseList, pero aseguramos que no sea null */}
                                    <CourseList token={token} />
                                </>
                            ) : (
                                <Navigate to="/" />
                            )
                        } 
                    />
                </Routes>
            </div>
        </Router>
    );
};

export default App;