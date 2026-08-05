import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, PlayCircle, GraduationCap } from "lucide-react";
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
    <div className="min-h-screen bg-slate-950 text-white p-6 max-w-7xl mx-auto">
      {/* HEADER ΜΕ GRADIENT ΤΙΤΛΟ */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent flex items-center gap-3">
          <BookOpen className="w-9 h-9 text-violet-400" /> Τα Μαθήματά μου
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Δείτε τα μαθήματα στα οποία έχετε εγγραφεί και συνεχίστε την εκμάθηση.
        </p>
      </div>

      {/* STATE: LOADING */}
      {loading && (
        <div className="text-center text-cyan-400 text-xl py-12">
          Φόρτωση των μαθημάτων σου...
        </div>
      )}

      {/* STATE: ERROR */}
      {error && (
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl mb-6 text-center">
          {error}
        </div>
      )}

      {/* ΛΙΣΤΑ ΕΓΓΕΓΡΑΜΜΕΝΩΝ ΜΑΘΗΜΑΤΩΝ */}
      {!loading && !error && (
        <>
          {enrollments.length === 0 ? (
            <div className="text-center text-slate-400 py-16 bg-slate-900/50 rounded-2xl border border-slate-800 shadow-xl">
              <GraduationCap className="w-14 h-14 text-slate-600 mx-auto mb-3" />
              <p className="text-lg font-medium text-slate-300">
                Δεν έχεις εγγραφεί σε κάποιο μάθημα ακόμα.
              </p>
              <p className="text-sm text-slate-500 mt-1 mb-6">
                Εξερεύνησε τη συλλογή μας και ξεκίνα το ταξίδι σου στην κιθάρα!
              </p>
              <Link
                to="/lessons"
                className="bg-gradient-to-r from-violet-500 to-indigo-600 hover:from-violet-600 hover:to-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl transition shadow-lg shadow-violet-500/20 inline-block"
              >
                Εξερεύνηση Μαθημάτων
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrollments.map((item) => {
                const lesson = item.lesson || item; //Προσαρμογη αναλογα με τη δομή του response

                return (
                  <div
                    key={item.id || lesson.id}
                    className="bg-slate-900/90 border border-slate-800 hover:border-violet-500/40 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-violet-500/5"
                  >
                    <div>
                      {/* TOP BAR ΚΑΡΤΑΣ: Δυσκολία & Status Badge */}
                      <div className="flex justify-between items-center mb-4">
                        <span className="bg-violet-500/10 text-violet-300 text-xs px-2.5 py-1 rounded-full border border-violet-500/20">
                          {lesson.difficulty || "General"}
                        </span>
                        <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-medium">
                          Ενεργό
                        </span>
                      </div>

                      {/* ΤΙΤΛΟΣ & ΠΕΡΙΓΡΑΦΗ */}
                      <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-cyan-300 transition">
                        {lesson.title}
                      </h3>
                      <p className="text-slate-400 text-sm line-clamp-3 mb-6 leading-relaxed">
                        {lesson.description}
                      </p>
                    </div>

                    {/* ΚΟΥΜΠΙ ΣΥΝΕΧΙΣΗΣ ΜΑΘΗΜΑΤΟΣ */}
                    <Link
                      to={`/lessons/${lesson.id}`}
                      className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold py-2.5 rounded-xl border border-slate-700/80 transition"
                    >
                      <PlayCircle className="w-5 h-5 text-cyan-400" /> Συνέχεια Μαθήματος
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}