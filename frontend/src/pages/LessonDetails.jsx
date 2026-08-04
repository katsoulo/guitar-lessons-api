import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { lessonService } from "../services/lessonService";
import { enrollmentService } from "../services/enrollmentService";

export default function LessonDetails() {
  const { id } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //States για την εγγραφή
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        //Φόρτωση λεπτομερειών μαθήματος
        const lessonData = await lessonService.getLessonById(id);
        setLesson(lessonData);

        //Έλεγχος αν ο χρήστης είναι ήδη εγγεγραμμένος
        try {
          const myEnrollments = await enrollmentService.getMyEnrollments();
          const alreadyEnrolled = myEnrollments.some(
            (item) => Number(item.lesson_id || item.lesson?.id || item.id) === Number(id)
          );
          setIsEnrolled(alreadyEnrolled);
        } catch (e) {
          console.warn("Δεν ήταν δυνατός ο έλεγχος εγγραφής:", e);
        }
      } catch (err) {
        setError(err.message || "Αποτυχία φόρτωσης μαθήματος.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  //Συνάρτηση για την εγγραφή στο μάθημα
  const handleEnroll = async () => {
    try {
      setEnrolling(true);
      await enrollmentService.enroll(lesson.id);
      setIsEnrolled(true);
      alert("Εγγράφηκες επιτυχώς στο μάθημα!");
    } catch (err) {
      alert(err.message || "Αποτυχία εγγραφής στο μάθημα.");
    } finally {
      setEnrolling(false);
    }
  };

  //Συνάρτηση για απεγγραφή από μάθημα
  const handleUnenroll = async () => {
    if (!window.confirm("Είστε σίγουροι ότι θέλετε να απεγγραφείτε από αυτό το μάθημα;")) {
      return;
    }

    try {
      setEnrolling(true);
      await enrollmentService.unenroll(lesson.id);
      setIsEnrolled(false);
      alert("Η εγγραφη σας ακυρώθηκε!");
    } catch (err) {
      alert(err.message || "Αποτυχία απεγγραφής από το μάθημα.");
    } finally {
      setEnrolling(false);
    } 
  };

  // Συνάρτηση μετατροπής URL σε Embed URL για το YouTube
  const getEmbedUrl = (url) => {
    if (!url) return null;

    // Ελέγχουμε αν πρόκειται για έγκυρο YouTube link
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      if (url.includes("watch?v=")) {
        return url.replace("watch?v=", "embed/");
      }
      if (url.includes("youtu.be/")) {
        const videoId = url.split("youtu.be/")[1];
        return `https://www.youtube.com/embed/${videoId}`;
      }
      return url;
    }

    // Αν ΔΕΝ είναι YouTube link (π.χ. είναι σχετικό path), επιστρέφουμε null για να μην κρασάρει/φορτώνει το app μέσα στο iframe
    return null;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400"></div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl mb-6">
          {error || "Το μάθημα δεν βρέθηκε."}
        </div>
        <Link
          to="/lessons"
          className="bg-slate-800 hover:bg-slate-700 text-amber-400 px-6 py-2.5 rounded-lg font-medium transition"
        >
          Επιστροφή στη λίστα μαθημάτων
        </Link>
      </div>
    );
  }

  const embedVideoUrl = getEmbedUrl(lesson.video_url || lesson.videoUrl);

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Σύνδεσμος επιστροφής */}
      <Link
        to="/lessons"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-400 transition mb-6 text-sm font-medium"
      >
        ← Πίσω στη λίστα
      </Link>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-slate-700 pb-4">
          <div>
            <h1 className="text-3xl font-extrabold text-amber-400 mb-2">
              {lesson.title}
            </h1>
            <span className="inline-block bg-slate-700 text-amber-300 text-xs px-3 py-1 rounded-full font-semibold">
              Επίπεδο: {lesson.difficulty || "Όλα τα επίπεδα"}
            </span>
          </div>

          {/* ΚΟΥΜΠΙ ΕΓΓΡΑΦΗΣ */}
          {isEnrolled ? (
             <button
              onClick={handleUnenroll}
              disabled={enrolling}
              className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 px-5 py-2.5 rounded-xl font-bold text-sm transition"
            >
              {enrolling ? "Ακύρωση..." : "❌ Ακύρωση Εγγραφής"}
            </button>
          ) : (
            <button
              onClick={handleEnroll}
              disabled={enrolling}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-5 py-2.5 rounded-xl font-bold text-sm transition shadow-md"
            >
              {enrolling ? "Εγγραφή..." : "🎓 Εγγραφή στο Μάθημα"}
            </button>
          )}
        </div>

        {/* Video Player (Προβάλλεται ΜΟΝΟ αν το URL είναι έγκυρο βίντεο) */}
        {embedVideoUrl ? (
          <div className="mb-8 aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-700">
            <iframe
              src={embedVideoUrl}
              title={lesson.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <div className="mb-8 p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl text-center text-slate-400 text-sm">
            🎬 Δεν διατίθεται βίντεο για αυτό το μάθημα.
          </div>
        )}

        {/* Περιγραφή */}
        <div className="prose prose-invert max-w-none">
          <h3 className="text-xl font-bold text-slate-200 mb-3">Περιγραφή Μαθήματος</h3>
          <p className="text-slate-300 whitespace-pre-line leading-relaxed">
            {lesson.description || lesson.content || "Δεν διατίθεται περιγραφή."}
          </p>
        </div>
      </div>
    </div>
  );
}