import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const citizen_id = localStorage.getItem('citizen_id');
        const role = localStorage.getItem('role');
        const name = localStorage.getItem('name');
        if (citizen_id && role && name) {
            setUser({ citizen_id, role, name });
        }
    }, []);

    const login = (userData) => {
        localStorage.setItem('token', userData.token);
        localStorage.setItem('citizen_id', userData.citizen_id);
        localStorage.setItem('role', userData.role);
        localStorage.setItem('name', userData.name);
        setUser({ citizen_id: userData.citizen_id, role: userData.role, name: userData.name });
    };

    const logout = () => {
        localStorage.clear();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
