import React, {useState} from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const {login} = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            //Το FastAPI OAuth2 endpoint περιμένει Form Data
            const formData = new URLSearchParams();
            formData.append('username',email); //Το OAuth2 του FastAPI θέλει το πεδίο username
            formData.append('password',password);

            //Κληση στο backend me to native Fetch
            const response = await fetch('http://127.0.0.1:8000/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Aποτυχία σύνδεσης');
            }

            //Αποθηκεύει το access_token στο AuthCoontext
            login(data.access_token);
            alert('EΠΙΤΥΧΗΣ ΣΥΝΔΕΣΗ!');
        } catch(err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className = "min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className ="bg-slate-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-slate-700">
                <h2 className = "text-3xl font-bold text-amber-400 mb-6 text-center">
                    Guitar App Login
                </h2>
                {error && (
                    <div className = "bg-red-500/10 border-red-500 text-red-400 p-4 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className = "space-y-4">
                    <div>
                        <label className = "block text-slate-300 text-sm font-medium mb-1">Email</label>
                        <input
                         type = "email"
                         value = {email}
                         onChange = {(e) => setEmail(e.target.value)}
                         required
                         className = "w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                         placeholder = "user@example.com"
                        />
                    </div>

                    <div>
                        <label className = "block text-slate-300 text-sm font-medium mb-1">Password</label>
                        <input
                         type = "password"
                         value = {password}
                         onChange={(e) => setPassword(e.target.value)}
                         required
                         className = "w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500"
                         placeholder = "........"
                        />
                    </div>

                    <button
                        type = "submit"
                        disabled = {loading}
                        className = "w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 rounded-lg transition duration-200 cursor-pointer disabled:opacity-50 mt-2"
                    >
                        {loading ? 'Συνδεση...' : 'Συνδεση'}
                    </button>
                </form>
            </div>
        </div>    
    );
 }