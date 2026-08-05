import React, {createContext, useState, useContext, useEffect} from "react";

//Δημιουργια του Context
const AuthContext = createContext(null);

export function AuthProvider({ children}) {
    //Αρχικοποίηση του token,αν υπαρχει αποθηκευμενο, απο το localStorage
    const [token, setToken] = useState(() => localStorage.getItem('token') || null);
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    })

    //Συναρτηση για το login
    const login = (newToken, userData) => {
        localStorage.setItem('token', newToken);
        if (userData) {
            localStorage.setItem('user', JSON.stringify(userData));
            setUser(userData);
        }
        setToken(newToken);
    };

    //Συναρτηση για το Logout
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    };

    //Ελεγχουμε αν ειναι αυθετικοποιημένος
    const isAuthenticated = !!token;

    //Ελεγχουμε αν ο χρηστης ειναι admin
    const isAdmin = Boolean(user?.is_admin || user?.role === "admin" || user?.is_superuser);

    return (
        <AuthContext.Provider value = {{token, user, isAdmin, login, logout, isAuthenticated}}>
            {children}
        </AuthContext.Provider>
    );
}

//Custom hook για ευκολη χρηση σε οποιοδηπποτε Component
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error ('Το useAuth πρεπει να χρησιμοποιείται εντος ενός AuthProvider')
    }
    return context;
}