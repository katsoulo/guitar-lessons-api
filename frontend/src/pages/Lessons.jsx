import React, { useEffect, useState } from "react";

export default function Lessons() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        // Παίρνουμε το token που αποθηκεύσαμε στο Login
        const token = localStorage.getItem("token");

        const response = await fetch("http://localhost:8000/lessons/", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // Στέλνουμε το JWT Token
          },
        });

        if (!response.ok) {
          throw new Error("Αποτυχία φόρτωσης μαθημάτων");
        }

        const data = await response.json();
        setLessons(data);
      } catch (err) {
        console.error("Σφάλμα:", err);
        setError("Δεν ήταν δυνατή η φόρτωση των μαθημάτων.");
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-amber-400 text-xl font-bold">
        ⏳ Φόρτωση μαθημάτων...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8 text-red-400 font-semibold">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-amber-400 mb-8 text-center flex items-center justify-center gap-3">
        📚 Τα Μαθήματά μου
      </h1>

      {lessons.length === 0 ? (
        <p className="text-center text-slate-400 text-lg">
          Δεν βρέθηκαν διαθέσιμα μαθήματα.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-lg hover:border-amber-500/50 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full border border-amber-500/20">
                    {lesson.level || "Όλα τα επίπεδα"}
                  </span>
                  {lesson.duration && (
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      ⏱️ {lesson.duration} λ.
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold text-white mb-2">
                  {lesson.title}
                </h2>

                <p className="text-slate-300 text-sm mb-4 line-clamp-3">
                  {lesson.description || "Δεν υπάρχει περιγραφή."}
                </p>
              </div>

              <button className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 px-4 rounded-lg transition duration-200 cursor-pointer text-center">
                Προβολή Μαθήματος 🎸
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}