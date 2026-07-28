import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authService } from "../services/authService";

export default function Register() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError]= useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
             ...prev,
         [name]: value,
        }));
    };

   const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    
    // Καθαρισμός τυχόν κενών χαρακτήρων πριν τη σύγκριση
    const pass = formData.password.trim();
    const confirmPass = formData.confirmPassword.trim();

    if (pass !== confirmPass) {
      setError("Οι κωδικοί πρόσβασης δεν ταιριάζουν!");
      return;
    }

    setLoading(true);

    try {
      await authService.register({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: pass,
      });

      navigate("/login", { 
        state: { message: "Η εγγραφή ολοκληρώθηκε! Συνδεθείτε τώρα." } 
      });
    } catch (err) {
      setError(err.message || "Αποτυχία εγγραφής");
    } finally {
      setLoading(false);
    }
  };

 return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-slate-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-slate-700">
        <h2 className="text-3xl font-bold text-amber-400 mb-6 text-center">
          Δημιουργία Λογαριασμού
        </h2>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500"
              placeholder="johndoe"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500"
              placeholder="user@example.com"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500"
              placeholder="........"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1">
              Επιβεβαίωση Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500"
              placeholder="........"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 rounded-lg transition duration-200 cursor-pointer disabled:opacity-50 mt-2"
          >
            {loading ? "Εγγραφή..." : "Εγγραφή"}
          </button>
        </form>

        <p className="text-slate-400 text-sm text-center mt-6">
          Έχετε ήδη λογαριασμό;{" "}
          <Link to="/login" className="text-amber-400 hover:underline font-medium">
            Σύνδεση
          </Link>
        </p>
      </div>
    </div>
  );
}
