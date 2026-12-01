# Guitar Academy – πλατφόρμα μαθημάτων κιθάρας

Full-stack εφαρμογή για μαθήματα κιθάρας: οι μαθητές βλέπουν μαθήματα και εγγράφονται, οι διαχειριστές (admin) προσθέτουν και επεξεργάζονται μαθήματα και καθηγητές.

## Features

- Εγγραφή και σύνδεση με **JWT** και bcrypt hashing
- Ρόλοι χρηστών (student / admin), με endpoints που απαιτούν admin
- Λίστα μαθημάτων με **αναζήτηση, φιλτράρισμα ανά δυσκολία και pagination**
- Εγγραφή σε μάθημα, ακύρωση εγγραφής και σελίδα «Τα μαθήματά μου»
- Διαχείριση μαθημάτων και καθηγητών (CRUD)
- Αυτόματη τεκμηρίωση API (Swagger) στο `/docs`
- Automated tests με **pytest** (in-memory SQLite)

## Tech stack

**Backend:** Python · FastAPI · SQLAlchemy · SQLite · JWT (python-jose) · passlib/bcrypt · pytest
**Frontend:** React 19 · Vite · React Router · Tailwind CSS · lucide-react

## Δομή

```
main.py, models.py, schemas.py, security.py   FastAPI εφαρμογή, μοντέλα, authentication
routers/        Endpoints (auth, lessons, instructors, enrollments)
services/       Επιχειρησιακή λογική
test_main.py    Tests
frontend/       React εφαρμογή (pages, components, context, services)
```

## Εγκατάσταση

### Backend (Python 3.9+)

```bash
git clone https://github.com/katsoulo/guitar-app.git
cd guitar-app
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Δημιούργησε αρχείο `.env` (δες το `.env.example`):

```env
DATABASE_URL=sqlite:///./guitar_academy.db
SECRET_KEY=βάλε-ένα-μεγάλο-τυχαίο-κείμενο
```

Ξεκίνησε τον server:

```bash
uvicorn main:app --reload
```

Το API τρέχει στο `http://127.0.0.1:8000` και η τεκμηρίωση στο `http://127.0.0.1:8000/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Η εφαρμογή ανοίγει στο `http://localhost:5173`.

## Tests

```bash
pytest
```

## Screenshots

<img width="1915" height="1040" alt="image" src="https://github.com/user-attachments/assets/bdb3e61b-543e-4fdb-a37b-f2641f4f5491" />

<img width="1920" height="1040" alt="image" src="https://github.com/user-attachments/assets/4ba8cdfa-8eb3-4f0e-a030-f2c1cad7121b" />

<img width="1918" height="1038" alt="image" src="https://github.com/user-attachments/assets/f91b92df-2cdb-41ec-bccc-c979d418a1ef" />


