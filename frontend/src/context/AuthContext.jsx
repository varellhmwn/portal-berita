import React, { createContext, useState, useContext, useEffect } from 'react';
import apiClient from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem('authToken'));
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) {
            setUser(null);
            delete apiClient.defaults.headers.common['Authorization'];
            return;
        }
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        apiClient.get('/user')
            .then(response => setUser(response.data))
            .catch(() => {
                localStorage.removeItem('authToken');
                setToken(null);
                setUser(null);
                delete apiClient.defaults.headers.common['Authorization'];
            });
    }, [token]);

    const login = async (credentials) => {
        const response = await apiClient.post('/login', credentials);
        const newToken = response.data.access_token;
        localStorage.setItem('authToken', newToken);
        setToken(newToken);
        navigate('/');
    };

    const register = async (data) => {
        await apiClient.post('/register', data);
        navigate('/login');
    };

    const logout = async () => {
        try {
            await apiClient.post('/logout');
        } catch (error) {
            console.error('Logout failed:', error);
        } finally {
            setUser(null);
            setToken(null);
            localStorage.removeItem('authToken');
            delete apiClient.defaults.headers.common['Authorization'];
            navigate('/login');
        }
    };

    const value = { user, token, login, register, logout };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
