export const authService = {
//συνδεση χρήστη 
    login: async (username, password) => {
        const formData = new URLSearchParams();
        formData.append('username',username); //Το OAuth2 του FastAPI θέλει το πεδίο username
        formData.append('password',password);

        //Κληση στο backend me to native Fetch
        const response = await fetch('http://127.0.0.1:8000/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formData,
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(data.detail || 'Aποτυχία σύνδεσης');
        }
        
        return data;
    },

    //Εγγραφη νεου χρηστη
    register: async (userData) => {
        const response = await fetch('http://127.0.0.1:8000/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': "application/json",
            },
            body: JSON.stringify(userData),
        });
        
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(data.detail || 'Aποτυχία εγγραφής');
        }
        return data;
    },
    
    logout: () => {
        localStorage.removeItem("token");
    },
};