import { useState, useEffect, useCallback } from "react";
import { lessonService } from "../services/lessonService";

export function useLessons() {
    //States για δεδομενα και κατασταση εφαρμογς
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError]= useState("");
    const [totalPages, setTotalPages] = useState(1);

    //States για φιλτρα και σελιδοποιησησ
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [difficulty, setDifficulty] = useState("");

    //Συναρτηηση φόρτωησς μαθημάτων
    const loadLessons = useCallback(async () =>{
        setLoading(true);
        setError("");
        try {
            const data = await lessonService.getLessons({ page, search, difficulty});

            //Έλεγχος αν το API επιστρέφει απλό πίνακα ή paginated object
            if (Array.isArray(data)) {
                setLessons(data);
                setTotalPages(1);
            } else {
                setLessons (data.items || data.results || []);
                setTotalPages(data.total_pages || Math.ceil(( data.total ||0) / 6) || 1);
            }
        }catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [page, search, difficulty]);


    //Αυτόματη εκτέλεση όταν αλλάζει η σελίδα, η αναζήτηση ή η δυσκολία
    useEffect(() => {
        loadLessons();
    }, [loadLessons]);

    //Επιστροφή των states και των συναρτήσεων στο UI component
    return {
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
        refetch: loadLessons,
    };
}