import { apiFetch } from './api';

export const lessonService = {
    //Aνάκτηση μαθημάτων με δυνατότητα Αναζητησης, ΦΙλτων και Σελιδοποίησης
    getLessons: async ({ page = 1, limit = 6,search = "", difficulty = "" }) => {
        //Δημιουργια των URL query parameters
        const params = new URLSearchParams ({ page, limit});

        if (search) params.append ("search", search);
        if (difficulty) params.append("difficulty", difficulty);

        //κληση μεσω κεντρικολυ apiFetch
        return apiFetch (`/lessons/?${params.toString()}`);
    },

    //Ανακτηση μαθήματος μεσω id
    getLessonsById: async (id) => {
        return apiFetch(`/lessons/${id}`);
    },
};
