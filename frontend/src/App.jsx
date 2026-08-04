import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Lessons from "./pages/Lessons";
import ProtectedRoute from "./components/ProtectedRoute";
import LessonDetails from "./pages/LessonDetails"; 
import AddLesson from "./pages/AddLesson";
import EditLesson from "./pages/EditLesson";
import MyLessons from "./pages/MyLessons";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-900 text-white flex flex-col">
        {/* Μπάρα πλοήγησης στο πάνω μέρος της εφαρμογής */}
        <NavBar />

        <div className="flex-1">
          <Routes>
            {/* Δημόσιες διαδρομές (χωρίς προστασία) */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Προστατευμένες διαδρομές (απαιτούν σύνδεση χρήστη) */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            {/* Λίστα Μαθημάτων */}
            <Route
              path="/lessons"
              element={
                <ProtectedRoute>
                  <Lessons />
                </ProtectedRoute>
              }
            />

            {/* Τα Μαθήματά μου */}
            <Route
              path="/my-lessons"
              element={
                <ProtectedRoute>
                  <MyLessons />
                </ProtectedRoute>
              }
            />
         
            
            {/* Προσθήκη Νέου Μαθήματος */}
            <Route
              path="/lessons/add"
              element={
                <ProtectedRoute>
                  <AddLesson />
                </ProtectedRoute>
              }
            />

            {/* Επεξεργασία Μαθήματος (Dynamic ID) */}
            <Route
              path="/lessons/edit/:id"
              element={
                <ProtectedRoute>
                  <EditLesson />
                </ProtectedRoute>
              }
            />

            {/* Λεπτομέρειες Συγκεκριμένου Μαθήματος (Dynamic ID) */}
            <Route
              path="/lessons/:id"
              element={
                <ProtectedRoute>
                  <LessonDetails />
                </ProtectedRoute>
              }
            />

            {/* Ανακατεύθυνση στην Αρχική για οποιοδήποτε μη έγκυρο URL */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;