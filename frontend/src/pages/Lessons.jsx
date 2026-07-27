// src/pages/Lessons.jsx
import React from "react";
import { useLessons } from "../hooks/useLessons";

export default function Lessons() {
  // Άντληση όλων των states & συναρτήσεων από το Custom Hook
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

  // Χειρισμός αναζήτησης
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1); // Επαναφορά στην 1η σελίδα
    refetch();  // Επανεκτέλεση αιτήματος
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-extrabold text-amber-400 mb-8 text-center">
        🎸 Μαθήματα Κιθάρας
      </h1>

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
                    <h3 className="text-xl font-bold text-slate-100 mb-2">{lesson.title}</h3>
                    <p className="text-slate-400 text-sm line-clamp-3 mb-4">{lesson.description}</p>
                  </div>
                  <button className="w-full bg-slate-700 hover:bg-slate-600 text-amber-400 font-semibold py-2 rounded-lg border border-slate-600 transition">
                    Προβολή Μαθήματος
                  </button>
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
              ← Προηγούμενο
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