import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BookOpen, CheckCircle, GraduationCap, UserCheck, UserPlus,VideoOff} from "lucide-react";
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
    <div className="min-h-screen bg-slate-950 text-white p-6 max-w-5xl mx-auto">
      {/* Σύνδεσμος επιστροφής */}
      <Link
        to="/lessons"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 transition mb-6 text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" /> Πίσω στη λίστα
      </Link>

      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-violet-500/10 text-violet-300 text-xs px-3 py-1.5 rounded-full border border-violet-500/20 font-semibold">
                Επίπεδο: {lesson.difficulty || "Όλα τα επίπεδα"}
              </span>
              {isEnrolled && (
                <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full font-medium">
                  <CheckCircle className="w-3.5 h-3.5" /> Εγγεγραμμένος
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {lesson.title}
            </h1>
          </div>

          {/* ΚΟΥΜΠΙ ΕΓΓΡΑΦΗΣ / ΑΠΕΓΓΡΑΦΗΣ */}
          {isEnrolled ? (
            <button
              onClick={handleUnenroll}
              disabled={enrolling}
              className="flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 px-5 py-2.5 rounded-xl font-bold text-sm transition disabled:opacity-50 cursor-pointer shadow-lg shadow-rose-500/5"
            >
              <UserCheck className="w-4 h-4" />
              {enrolling ? "Ακύρωση..." : "Ακύρωση Εγγραφής"}
            </button>
          ) : (
            <button
              onClick={handleEnroll}
              disabled={enrolling}
              className="flex items-center gap-2 bg-gradient-to-r from-violet-500 to-indigo-600 hover:from-violet-600 hover:to-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition disabled:opacity-50 cursor-pointer shadow-lg shadow-violet-500/20"
            >
              <UserPlus className="w-4 h-4" />
              {enrolling ? "Εγγραφή..." : "Εγγραφή στο Μάθημα"}
            </button>
          )}
        </div>

        {/* Video Player */}
        {embedVideoUrl ? (
          <div className="mb-8 aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl">
            <iframe
              src={embedVideoUrl}
              title={lesson.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <div className="mb-8 p-6 bg-slate-950/50 border border-slate-800 rounded-2xl text-center text-slate-400 text-sm flex items-center justify-center gap-2">
            <VideoOff className="w-5 h-5 text-slate-500" />
            <span>Δεν διατίθεται βίντεο για αυτό το μάθημα.</span>
          </div>
        )}

        {/* Περιγραφή */}
        <div className="prose prose-invert max-w-none">
          <h3 className="text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-violet-400" /> Περιγραφή Μαθήματος
          </h3>
          <p className="text-slate-300 text-base leading-relaxed whitespace-pre-line bg-slate-950/50 p-6 rounded-2xl border border-slate-800/80">
            {lesson.description || lesson.content || "Δεν διατίθεται περιγραφή."}
          </p>
        </div>

        {/* Banner Παρότρυνσης */}
        <div className="mt-8 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">
                {isEnrolled ? "Παρακολουθείτε αυτό το μάθημα" : "Θέλετε να ξεκινήσετε;"}
              </h4>
              <p className="text-slate-400 text-xs mt-0.5">
                {isEnrolled 
                  ? "Το μάθημα είναι αποθηκευμένο στη λίστα 'Τα Μαθήματά μου'." 
                  : "Κάντε εγγραφή για να παρακολουθείτε την πρόοδό σας."}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}