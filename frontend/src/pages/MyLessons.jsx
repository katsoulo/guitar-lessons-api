import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { enrollmentService } from "../services/enrollmentService";

export default function MyLessons() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMyEnrollments = async () => {
      try {
        setLoading(true);
        const data = await enrollmentService.getMyEnrollments();
        setEnrollments(data);
      } catch (err) {
        setError(err.message || "Αποτυχία φόρτωσης εγγραφών.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyEnrollments();
  }, []);

  if (loading) {
    return <div className="text-center text-amber-400 py-12">Φόρτωση των μαθημάτων σου...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold text-amber-400 mb-6">🎓 Τα Μαθήματά μου</h1>

      {error && (
        <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl mb-6">
          {error}
        </div>
      )}

      {enrollments.length === 0 ? (
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 text-center">
          <p className="text-slate-400 mb-4">Δεν έχεις εγγραφεί σε κάποιο μάθημα ακόμα.</p>
          <Link
            to="/lessons"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl transition"
          >
            Εξερεύνηση Μαθημάτων
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map((item) => {
            const lesson = item.lesson || item; // Προσαρμογή ανάλογα με τη δομή του response

            return (
              <div key={item.id || lesson.id} className="bg-slate-800 border border-slate-700 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {lesson.difficulty || "Beginner"}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-3 mb-2">{lesson.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2">{lesson.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-between items-center">
                  <Link
                    to={`/lessons/${lesson.id}`}
                    className="text-amber-400 hover:text-amber-300 font-semibold text-sm"
                  >
                    Προβολή Μαθήματος →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}