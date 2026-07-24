//Η βασικη διευθυση του FastApi backend
const BASE_URL = "http://127.0.0.1:8000";

/**
 * custom wrapper γυρω απο το Νative Fetch API
 * @param {string} endpoint - To Api route(πχ '/auth/login)
 * @param {string} option   - Option για το fetch(method,body klp) 
 */

export async function apiRequest(endpoint, options = {}) {
    //Παιρνουμε,αμα υπαρχει, το JWT token απο το localStorage
    const token = localStorage.getItem("token");

    //Προετοιμαζουμε τα Headers
    const headers = {
        "Content=Type": "application/json",
        ...options.headers,
    };

    //Aν υπαρχει τοκεν το προσθετουμε στο Αuthorization header
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    //Εκτελουμε το Native Fetch
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    //Ειδικος χειρισμός για 204 No Content(Πχ DELETE endpoints)
    if(response.status === 204) {
        return null;
    }
    
    //Μετατρεπουμε την απάντηση σε JSON
    const data = await response.json().catch(() => ({}));

    //Χειροκινητος ελεγχος για Error(λογω FETCH(δεν πεταει error στο 4xx,5xx status codes))
    if (!response.ok) {
        const errorMessage = data.detail || "Κατι πήγε λάθος στην επικοινωνία με το σερβερ";
        throw new Error(errorMessage);
    }

    return data;
}