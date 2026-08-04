import { apiFetch } from "./api";

export const lessonService = {
  // Ανάκτηση μαθημάτων με δυνατότητα Αναζήτησης, Φίλτρων και Σελιδοποίησης
  getLessons: async ({ page = 1, limit = 6, search = "", difficulty = "" } = {}) => {
    const params = new URLSearchParams({ page, limit });

    if (search) params.append("search", search);
    if (difficulty) params.append("difficulty", difficulty);

    return apiFetch(`/lessons/?${params.toString()}`);
  },

  // Ανάκτηση μαθήματος μέσω ID
  getLessonById: async (id) => {
    return apiFetch(`/lessons/${id}`);
  },

  // Δημιουργία νέου μαθήματος 
  createLesson: async (lessonData) => {
    return apiFetch("/lessons/", {
      method: "POST",
      body: JSON.stringify(lessonData),
    });
  },

 //Διαγραφή μαθήματος μέσω ID 
  deleteLesson: async (id) => {
    return apiFetch(`/lessons/${id}`, {
      method: "DELETE",
    });
  },

  //Ενημέρωση μαθήματος μέσω ID
  updateLesson: async (id, lessonData) => {
    return apiFetch(`/lessons/${id}`, {
      method: "PUT",
      body: JSON.stringify(lessonData),
    });
  },
};