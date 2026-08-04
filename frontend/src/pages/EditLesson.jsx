import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { lessonService } from "../services/lessonService";

export default function EditLesson() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    difficulty: "Beginner",
    video_url: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        setLoading(true);
        const data = await lessonService.getLessonById(id);
        setFormData({
          title: data.title || "",
          description: data.description || data.content || "",
          difficulty: data.difficulty || "Beginner",
          video_url: data.video_url || data.videoUrl || "",
        });
      } catch (err) {
        setError(err.message || "Αποτυχία φόρτωσης μαθήματος.");
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError(null);
      await lessonService.updateLesson(id, formData);
      alert("Το μάθημα ενημερώθηκε επιτυχώς!");
      navigate(`/lessons/${id}`);
    } catch (err) {
      setError(err.message || "Αποτυχία ενημέρωσης.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center text-amber-400 text-xl py-12">Φόρτωση...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Link to={`/lessons/${id}`} className="text-slate-400 hover:text-amber-400 transition mb-6 inline-block">
        ← Πίσω στο μάθημα
      </Link>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-xl">
        <h1 className="text-3xl font-extrabold text-amber-400 mb-6">✏️ Επεξεργασία Μαθήματος</h1>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Τίτλος Μαθήματος</label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Επίπεδο</label>
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">URL Βίντεο</label>
            <input
              type="url"
              name="video_url"
              value={formData.video_url}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Περιγραφή</label>
            <textarea
              name="description"
              rows="5"
              required
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl transition disabled:opacity-50"
            >
              {submitting ? "Αποθήκευση..." : "Ενημέρωση Μαθήματος"}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/lessons/${id}`)}
              className="bg-slate-700 hover:bg-slate-600 text-white font-semibold px-6 py-3 rounded-xl transition"
            >
              Ακύρωση
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}