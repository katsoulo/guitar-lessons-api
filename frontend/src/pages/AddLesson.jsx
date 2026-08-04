import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { lessonService } from "../services/lessonService";

export default function AddLesson() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: "Beginner",
    video_url: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await lessonService.createLesson(formData);
      navigate("/lessons");
    } catch (err) {
      setError(err.message || "Αποτυχία δημιουργίας μαθήματος.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Link to="/lessons" className="text-slate-400 hover:text-amber-400 text-sm mb-4 inline-block">
        ← Πίσω στα μαθήματα
      </Link>
      
      <h1 className="text-3xl font-extrabold text-amber-400 mb-6">Προσθήκη Νέου Μαθήματος</h1>
      
      {error && (
        <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-slate-800 border border-slate-700 p-6 rounded-2xl flex flex-col gap-4">
        <div>
          <label className="block text-slate-300 mb-2 font-medium">Τίτλος Μαθήματος</label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500"
            placeholder="π.χ. Intro to Guitar Chords"
          />
        </div>

        <div>
          <label className="block text-slate-300 mb-2 font-medium">Επίπεδο Δυσκολίας</label>
          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div>
          <label className="block text-slate-300 mb-2 font-medium">YouTube Video URL</label>
          <input
            type="url"
            name="video_url"
            value={formData.video_url}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500"
            placeholder="https://www.youtube.com/watch?v=..."
          />
        </div>

        <div>
          <label className="block text-slate-300 mb-2 font-medium">Περιγραφή</label>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-amber-500"
            placeholder="Γράψε λίγα λόγια για το μάθημα..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-lg transition mt-2 disabled:opacity-50"
        >
          {loading ? "Αποθήκευση..." : "Δημιουργία Μαθήματος"}
        </button>
      </form>
    </div>
  );
}