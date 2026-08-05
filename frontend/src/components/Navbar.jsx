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
        <nav className = "bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-50 transition-all" >
          <div className = "max-w-7xl mx-auto px-6 py-4 grid grid-cols-3 items-center">
            

            {/*Αριστερη στήλη με το λογότυπο και το όνομα της εφαρμογής*/}
            <div className = "flex justify-center">
             <Link to = "/" className = "flex items-center gap-2 group">
                <span className = "text-xl font-black bg-gradient-to-r from-violet-400 via-fuchia-400 to-cyan-400 bg-clip-text text-transparent group-hover:opacity-90 transition">
                    Guitar Academy
                </span>
             </Link>
            </div> 

            <div>   </div>

            {/*Δεξιά στήλη με τα navigation links*/}
            <div className="flex items-center justify-end gap-20 font-medium text-sm">
                {isAuthenticated ? (
                    <>
                    <Link to = "/" className = "text-slate-300 hover:text-amber-400 transition ">
                       Αρχική
                    </Link>
                    <Link to ="/lessons" className= "text-slate-300 hover:text-amber-400 transition">
                        Mαθήματα
                    </Link>
                    <Link to = "/my-lessons" className= "text-slate-300 hover:text-amber-400 transition">
                        Τα Μαθήματά μου
                    </Link>
                    <button
                        onClick= {handleLogout}
                        className= "bg-rose-500/10 hover:bg-rose-500/20 text-white-100  border border-rose-500/30 px-5 py-2 rounded-lg font-semibold  cursor-pointer"
                        >
                         Aποσύνδεση   
                        </button>
                        </>
                ) : (
                    <Link to = "/login"
                        className = "text-slate-300 hover:text-cyan-400 transition">
                           Σύνδεση 
                    </Link>
                )}
            </div>
          </div>
        </nav>
    );
}