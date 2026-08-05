import React from "react";
import { Link } from "react-router-dom"; 
import { useLessons } from "../hooks/useLessons";
import { lessonService } from "../services/lessonService";
import { useAuth } from "../context/AuthContext";
import { Trash2, Pencil } from 'lucide-react'; 

export default function Lessons() {
  //Τραβαμε ολα τα states & συναρτήσεις από το Custom Hook
  const { user, isAdmin } = useAuth();

  
  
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
    <div className="min-h-screen bg-slate-950 text-white p-6 max-w-7xl mx-auto">
      
      {/* HEADER ΜΕ ΤΙΤΛΟ ΚΑΙ ΚΟΥΜΠΙ ΠΡΟΣΘΗΚΗΣ */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
       <div> 
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-violet-400 via-fuchia-400 to-cyan-400 bg-clip-text text-transparent">
          🎸 Μαθήματα Κιθάρας
        </h1>
        <p className="text-slate-400 text-sm mt-1">
            Εξερευνήστε τα διαθέσιμα μαθήματα και βελτιώστε τις τεχνικές σας.
        </p>
       </div>

        {/* ΚΟΥΜΠΙ που οδηγεί στη φορμα δημιουργιας /lessons/add */}
       {isAdmin && (
        <Link
          to="/lessons/add"
          className="bg-gradient-to-r from-violet-400 via-fuchia-400 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-violet-600/20 transition flex items-center gap-2 whitespace-nowrap"
        >
          <span className="text-xl leading-none">+</span> Νέο Μάθημα
        </Link>
       )}
      </div>

      {/* ΜΠΑΡΑ ΦΙΛΤΡΩΝ & ΑΝΑΖΗΤΗΣΗΣ */}
      <div className="bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl mb-8 border border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-center shadow-xl">
        
        {/* Μπάρα Αναζήτησης */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full md:w-1/2">
          <input
            type="text"
            placeholder="Αναζήτηση μαθήματος..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition"
          />
          <button type="submit" className="bg-slate-800 hover:bg-slate-700 text-cyan-400 font-semibold px-5 py-2.5 rounded-xl border border-slate-700 transition cursor-pointer">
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
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition cursor-pointer"
          >
            <option value="">Όλα τα επίπεδα</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* STATES: LOADING & ERROR */}
      {loading && <div className="text-center text-cyan-400 text-xl py-12">Φόρτωση...</div>}
      {error && <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl mb-6 text-center">{error}</div>}

      {/* ΛΙΣΤΑ ΜΑΘΗΜΑΤΩΝ */}
      {!loading && !error && (
        <>
          {lessons.length === 0 ? (
            <div className="text-center text-slate-500 py-16 bg-slate-900/50 rounded-2xl border border-slate-800">
              Δεν βρέθηκαν μαθήματα.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="bg-slate-900/90 border border-slate-800 hover:border-violet-500/40 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-violet-500/5">
                  <div>
                    <div className = "flex justify-between items-center mb-4">
                     <span className = "bg-violet-500/10 text-violet-300 text-xs px-2.5 py-1 rounded-full border border-violet-500/20 mb-3">
                       {lesson.difficulty || "General"}
                     </span>

                     {/* Εμφάνιση κουμπιού διαγραφής μόνο για admin χρήστες */}
                     {isAdmin && (
                        <div className="flex items-center gap-1">
                          <Link
                            to = {`/lessons/edit/${lesson.id}`}
                            title = "Επεξεργασία μαθήματος"
                            className = "p-1.5 text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 rounded-lg transition-colors duration-200"
                          >
                            <Pencil className = "w-5 h-5 "/>
                          </Link>
                          <button
                            onClick = {() => handleDeleteLesson(lesson.id)}
                            className = "p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors duration-200 cursor-pointer"
                            title = "Διαγραφή μαθήματος"
                          >
                            <Trash2 className = "w-5 h-5"/>
                          </button>
                        </div>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-cyan-300 transition">{lesson.title}</h3>
                    <p className="text-slate-400 text-sm line-clamp-3 mb-6 leading-relaxed">{lesson.description}</p>
                  </div>
                  
                  {/* Χρήση Link αντί για button για να οδηγεί στο /lessons/:id */}
                  <Link
                    to={`/lessons/${lesson.id}`}
                    className="w-full block text-center bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold py-2.5 rounded-xl border border-slate-700/80 transition"
                  >
                    Προβολή Μαθήματος
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* ΣΕΛΙΔΟΠΟΙΗΣΗ (PAGINATION) */}
          <div className="flex justify-center items-center gap-4 mt-12">
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium px-4 py-2 rounded-xl disabled:opacity-40 transition cursor-pointer"
            >
               Προηγούμενο
            </button>
            <span className="text-slate-400 font-medium">
              Σελίδα <strong className="text-cyan-400">{page}</strong> από {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium px-4 py-2 rounded-xl disabled:opacity-40 transition cursor-pointer"
            >
              Επόμενο →
            </button>
          </div>
        </>
      )}
    </div>
  );
}