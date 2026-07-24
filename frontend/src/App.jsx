import React from "react";
import Login from "./pages/Login";
import { useAuth } from "./context/AuthContext";

function App() {
  const { isAuthenticated, logout } =useAuth();

  if (isAuthenticated){

    return (
     <div className = "min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
        <h1 className = "text-3xl font-bold text-amber-400 mb-4">
          Καλως ήρθες στην Εφαρμογή!
        </h1>
        <p className = "text-slate-300 text-lg mb-6">
         Είσαι συνδεμένος επιτυχώς.
        </p>
        <button
          onClick = {logout}
          className = "bg-red-500 hover:bg-amber-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200 cursor-pointer"
          >
           Αποσύνδεση (Logout)
        </button>
      </div>
    );
  }
  return <Login />;
}  
export default App;
