import React from "react";
import { Link } from "react-router-dom"; 
import { useLessons } from "../hooks/useLessons";
import { lessonService } from "../services/lessonService";
import { useAuth } from "../context/AuthContext";

export default function Lessons() {
  //Τραβαμε ολα τα states & συναρτήσεις από το Custom Hook
  const { user } = useAuth();
  //Ελεγχος αν ο χρήστης είναι admin
  const token = localStorage.getItem("token");
  const isAdmin = Boolean(user?.is_admin || user?.role === "admin" || user?.is_superuser || token);
  
  const {
    lessons,
    loading,
    error,
    page,
    totalPages,
    search,
    difficulty,
    setPage,
    setSearch,
    setDifficulty,
    refetch,
  } = useLessons();


  //Χειρισμός αναζήτησης
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1); //Επαναφορά στην 1η σελίδα
    refetch();  //Επανεκτέλεση αιτήματος
  };

  const handleDeleteLesson = async (lessonId) => {
    const confirmDelete = window.confirm("Είστε σίγουροι ότι θέλετε να διαγράψετε αυτό το μάθημα;");
    if (!confirmDelete) return;

    try {
      await lessonService.deleteLesson(lessonId);
      alert("Το μάθημα διαγράφηκε επιτυχώς.");
      refetch(); //Aνανεωση της λίστας μαθημάτων μετά τη διαγραφή
    } catch (err) {
      alert("Σφάλμα κατά τη διαγραφή του μαθήματος. Παρακαλώ δοκιμάστε ξανά.");
    }
  };
    
    
  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 max-w-7xl mx-auto">
      {/* HEADER ΜΕ ΤΙΤΛΟ ΚΑΙ ΚΟΥΜΠΙ ΠΡΟΣΘΗΚΗΣ */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-4xl font-extrabold text-amber-400">
          🎸 Μαθήματα Κιθάρας
        </h1>

        {/* ΚΟΥΜΠΙ που οδηγεί στη φορμα δημιουργιας /lessons/add */}
        <Link
          to="/lessons/add"
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2"
        >
          <span className="text-xl leading-none">+</span> Νέο Μάθημα
        </Link>
      </div>

      {/* ΜΠΑΡΑ ΦΙΛΤΡΩΝ & ΑΝΑΖΗΤΗΣΗΣ */}
      <div className="bg-slate-800 p-4 rounded-xl mb-8 border border-slate-700 flex flex-col md:flex-row gap-4 justify-between items-center">
        
        {/* Μπάρα Αναζήτησης */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full md:w-1/2">
          <input
            type="text"
            placeholder="Αναζήτηση μαθήματος..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500"
          />
          <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg transition">
            Search
          </button>
        </form>

        {/* Dropdown Φίλτρου Δυσκολίας */}
        <div className="w-full md:w-1/4">
          <select
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value);
              setPage(1);
            }}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500"
          >
            <option value="">Όλα τα επίπεδα</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* STATES: LOADING & ERROR */}
      {loading && <div className="text-center text-amber-400 text-xl py-8">Φόρτωση...</div>}
      {error && <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-lg mb-6 text-center">{error}</div>}

      {/* ΛΙΣΤΑ ΜΑΘΗΜΑΤΩΝ */}
      {!loading && !error && (
        <>
          {lessons.length === 0 ? (
            <div className="text-center text-slate-400 py-12">Δεν βρέθηκαν μαθήματα.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-amber-500/50 transition flex flex-col justify-between">
                  <div>
                    <span className="inline-block bg-amber-500/10 text-amber-400 text-xs px-2.5 py-1 rounded-full border border-amber-500/20 mb-3 font-semibold">
                      {lesson.difficulty || "General"}
                    </span>

                    {/* Εμφάνιση κουμπιού διαγραφής μόνο για admin χρήστες */}
                    {isAdmin && (
                      <div className="flex gap-2">
                        <Link
                          to={`/lessons/edit/${lesson.id}`}
                          className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 px-2 py-1 rounded-lg transition text-xs font-semibold border border-transparent hover:border-amber-500/30"
                        >
                          Επεξεργασία
                        </Link>
                        <button
                          onClick={() => handleDeleteLesson(lesson.id)}
                          className="text-red-400 hover:text-red-300 hover:text-bg-red-500/10 px-2 py-1 rounded-lg transition text-sm font-semibold border border-transparent hover:border-red-500/30"
                          title = "Διαγραφή μαθήματος"
                        >
                          Διαγραφή
                        </button>
                      </div>
                    )}
                    <h3 className="text-xl font-bold text-slate-100 mb-2">{lesson.title}</h3>
                    <p className="text-slate-400 text-sm line-clamp-3 mb-4">{lesson.description}</p>
                  </div>
                  
                  {/* Χρήση Link αντί για button για να οδηγεί στο /lessons/:id */}
                  <Link
                    to={`/lessons/${lesson.id}`}
                    className="w-full block text-center bg-slate-700 hover:bg-slate-600 text-amber-400 font-semibold py-2 rounded-lg border border-slate-600 transition"
                  >
                    Προβολή Μαθήματος
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* ΣΕΛΙΔΟΠΟΙΗΣΗ (PAGINATION) */}
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold px-4 py-2 rounded-lg disabled:opacity-40 transition"
            >
               Προηγούμενο
            </button>
            <span className="text-slate-400 font-medium">
              Σελίδα <strong className="text-amber-400">{page}</strong> από {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold px-4 py-2 rounded-lg disabled:opacity-40 transition"
            >
              Επόμενο →
            </button>
          </div>
        </>
      )}
    </div>
  );
}