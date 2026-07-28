import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";  
import Home from "./pages/Home";
import Lessons  from "./pages/Lessons";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <div className = "min-h-screen bg-slate-900 text-white flex flex-col">
         <NavBar />
         <div className = "flex-1">
            <Routes>
              <Route path = "/login" element = {<Login />} />
              <Route path = "/register" element = {<Register/>} />
            
              <Route
               path ="/"
               element = {
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
               }
              />
              {/* Σελίδα Μαθημάτων (Προστέθηκε!) */}
            <Route
              path="/lessons"
              element={
                <ProtectedRoute>
                  <Lessons />
                </ProtectedRoute>
              }
            />
             {/* Ανακατεύθυνση στην Αρχική για οποιοδήποτε άγνωστο URL */}
             <Route path = "*" element = {<Navigate to = "/" replace />} />
            </Routes>
          </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
         