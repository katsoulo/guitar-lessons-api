import React, {createContext, useState, useContext, useEffect} from "react";

//Δημιουργια του Context
const AuthContext = createContext(null);

export function AuthProvider({ children}) {
    //Αρχικοποίηση του token,αν υπαρχει αποθηκευμενο, απο το localStorage
    const [token, setToken] = useState(() => localStorage.getItem('token') || null);
    const [user, setUser] = useState(null);

    //Συναρτηση για το login
    const login = (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
    };

    //Συναρτηση για το Logout
    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    //Ελεγχουμε αν ειναι αυθετικοποιημένος
    const isAuthenticated = !!token;

    return (
        <AuthContext.Provider value = {{token, user, login, logout, isAuthenticated}}>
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