import React from "react";
import { Link, useNavigate} from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar() {
    const {isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className = "bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between text-white">
            {/* Logo / Brand */}
            <Link to = "/" className = "text-xl font-bold text-amber-400 flex items-center gap-2">
            <span>Guitar App</span>
            </Link>

            {/*Naavigation Links*/}
            <div className="flex items-center gap-6">
                {isAuthenticated ? (
                    <>
                    <Link to = "/" className = "text-slate-300 hover:text-amber-400 transition duration-200">
                       Αρχική
                    </Link>
                    <Link to ="/lessons" className= "text-slate-300 hover:text-amber-400 transition">
                        Mαθήματα
                    </Link>
                    <Link to = "/my-lessons" className= "hover:text-amber-400 transition">
                        Τα Μαθήματά μου
                    </Link>
                    <button
                        onClick= {handleLogout}
                        className= "bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg font-medium transition duration-200 cursor-pointer text-sm"
                        >
                         Aποσύνδεση   
                        </button>
                        </>
                ) : (
                    <Link to = "/login"
                        className = "bg-amber-500 hover:bg-amber-600 text-slate-950 px-4 py-1.5 rounded-lg font-bold transition duration-200">
                           Σύνδεση 
                    </Link>
                )}
            </div>
        </nav>
    );
}