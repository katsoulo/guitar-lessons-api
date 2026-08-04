import { apiFetch } from "./api";

export const enrollmentService = {
    //Eγγραφή χρήστη σε μάθημα
    enroll: async (lessonId) => {
        return apiFetch(`/enrollments/`, {
            method: "POST",
            body: JSON.stringify({ lesson_id: Number(lessonId) }),
        });
    },

    //Aποεγγραφή χρήστη από μάθημα
    unenroll: async (lessonId) => {
        return apiFetch(`/enrollments/${Number(lessonId)}/`, {
            method: "DELETE",
        });
    },

    //Λήψη όλων των εγγραφών του χρήστη
    getMyEnrollments: async () => {
        return apiFetch(`/enrollments/me`);
    },
};