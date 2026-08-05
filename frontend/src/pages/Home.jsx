import React from "react";
import { Link } from "react-router-dom";
import { Music, BookOpen, GraduationCap, Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 max-w-7xl mx-auto flex flex-col justify-center items-center">
      {/* HERO SECTION */}
      <div className="text-center max-w-3xl mx-auto my-12">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-violet-500/10 text-violet-300 text-xs px-3 py-1.5 rounded-full border border-violet-500/20 mb-6 font-medium">
          <Sparkles className="w-4 h-4 text-violet-400" />
          <span>Ξεκίνα το μουσικό σου ταξίδι σήμερα</span>
        </div>

        {/* Τίτλος με Gradient */}
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent mb-6 leading-tight">
          Καλώς ήρθες στο Guitar App
        </h1>

        {/* Υπότιτλος */}
        <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-8">
          Μάθε κιθάρα βήμα-βήμα μέσα από διαδραστικά μαθήματα. Οργανώστε τη μελέτη σου και παρακολούθησε την πρόοδό σου εύκολα και γρήγορα.
        </p>

        {/* Κουμπιά Ενεργειών */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/lessons"
            className="flex items-center gap-2 bg-gradient-to-r from-violet-500 to-indigo-600 hover:from-violet-600 hover:to-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition shadow-lg shadow-violet-500/20"
          >
            <BookOpen className="w-5 h-5" /> Εξερεύνηση Μαθημάτων
          </Link>
          <Link
            to="/my-lessons"
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold px-6 py-3 rounded-xl border border-slate-800 transition"
          >
            <GraduationCap className="w-5 h-5 text-cyan-400" /> Τα Μαθήματά μου
          </Link>
        </div>
      </div>

      {/* FEATURE CARDS SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-6 mb-12">
        {/* Κάρτα 1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 hover:border-violet-500/40 transition duration-300 shadow-lg">
          <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center mb-4 text-violet-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-100 mb-2">Πλούσιο Υλικό</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Πρόσβαση σε μαθήματα για όλα τα επίπεδα, από αρχάριους έως προχωρημένους.
          </p>
        </div>

        {/* Κάρτα 2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition duration-300 shadow-lg">
          <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-4 text-cyan-400">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-100 mb-2">Προσωπική Πρόοδος</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Κάνε εγγραφή στα μαθήματα που σε ενδιαφέρουν και παρακολούθα την εξέλιξή σου.
          </p>
        </div>

        {/* Κάρτα 3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 hover:border-fuchsia-500/40 transition duration-300 shadow-lg">
          <div className="w-12 h-12 bg-fuchsia-500/10 rounded-xl flex items-center justify-center mb-4 text-fuchsia-400">
            <Music className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-100 mb-2">Εξάσκηση με Ρυθμό</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Μελέτησε τα αγαπημένα σου κομμάτια και τεχνικές στο δικό σου ρυθμό.
          </p>
        </div>
      </div>
    </div>
  );
}