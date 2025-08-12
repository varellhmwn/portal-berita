import React, { createContext, useState, useContext, useEffect } from 'react';
import apiClient from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem('authToken'));
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const initializeAuth = async () => {
            const storedToken = localStorage.getItem('authToken');
            
            if (!storedToken) {
                setUser(null);
                setToken(null);
                setLoading(false);
                return;
            }

            try {
                // Set token in axios headers
                apiClient.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
                
                // Verify token by fetching user data
                const response = await apiClient.get('/user');
                setUser(response.data);
                setToken(storedToken);
            } catch (error) {
                console.error('Token validation failed:', error);
                // Clear invalid token
                localStorage.removeItem('authToken');
                setUser(null);
                setToken(null);
                delete apiClient.defaults.headers.common['Authorization'];
            } finally {
                setLoading(false);
            }
        };

        initializeAuth();
    }, []);

    const login = async (credentials) => {
        try {
            const response = await apiClient.post('/login', credentials);
            const newToken = response.data.access_token;
            
            // Store token
            localStorage.setItem('authToken', newToken);
            
            // Set token in axios headers
            apiClient.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
            
            setToken(newToken);
            
            // Fetch user data
            const userResponse = await apiClient.get('/user');
            setUser(userResponse.data);
            
            navigate('/');
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    };

    const register = async (data) => {
        try {
            await apiClient.post('/register', data);
            navigate('/login');
        } catch (error) {
            console.error('Registration failed:', error);
            throw error;
        }
    };

    const logout = async () => {
        try {
            if (token) {
                await apiClient.post('/logout');
            }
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

    const value = { user, token, loading, login, register, logout };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
