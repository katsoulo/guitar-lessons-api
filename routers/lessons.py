from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Optional

import models
import schemas
import security
from database import get_db

#Αρχικοποιηση τοθ Router για τα μαθήματα
router = APIRouter(
    prefix="/lessons",
    tags=["Lessons"]  #καηγοριοποίηση στο SwagerUI
)

#Προσθήκη νέου μαθήματος
@router.post("/", response_model=schemas.LessonResponse, summary="Προσθήκη νέου μαθήματος")
def create_lesson(lesson: schemas.LessonCreate, db: Session = Depends(get_db),current_user: models.User = Depends(security.get_current_user)):

    #Ελεγχος αν δώθηκε ID καθηγητη και αν υπαρχει στην βάση
    if lesson.instructor_id:
        instructor = db.query(models.Instructor).filter(models.Instructor.id == lesson.instructor_id).first()
        if not instructor:
            raise HTTPException(status_code=404, detail="Ο καθηγητής δεν βρέθηκε!")

    #Δημιουργια αντικειμένου για την ΒΔ
    db_lesson = models.Lesson(
        title=lesson.title,
        description=lesson.description,
        difficulty=lesson.difficulty,
        duration_minutes=lesson.duration_minutes,
        video_url=lesson.video_url,
        instructor_id=lesson.instructor_id
    )

    db.add(db_lesson)           #Προσθήκη στο session
    db.commit()                 #Aποθήκευση στη Βάση
    db.refresh(db_lesson)       #Ανανέωση για λήψη του νέου ID
    return db_lesson            #Επιστροφ΄στο χρήστη


#Λήψη όλων των μαθημάτων με φίλτρα
@router.get("/", response_model=list[schemas.LessonResponse], summary="Λήψη και αναζήτηση μαθημάτων")
def get_all_lessons(
    difficulty: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    query = db.query(models.Lesson)


    #Φιλτρο αναλογα με δυσκολία
    if difficulty:
        query = query.filter(models.Lesson.difficulty.ilike(f"%{difficulty}%"))

    #Αναζήτηση στον τιτλο η στην πριγράφη
    if search:
        query = query.filter(
            (models.Lesson.title.ilike(f"%{search}%")) |
            (models.Lesson.description.ilike(f"%{search}%"))
        )


    #Εκτελεση του query
    return query.offset(skip).limit(limit).all()


#Ληψη συγκεκριμένου μαθήματος βαση id
@router.get("/{lesson_id}", response_model=schemas.LessonResponse, summary="Λήψη μαθήματος μέσω ID")
def get_lesson_by_id(lesson_id: int, db: Session = Depends(get_db)):

    #Aναζήτηση μαθήματος στη ΒΔ
    lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()

    #ΑΝ δεν υπαρχει σφάλμα 404
    if lesson is None:
        raise HTTPException(status_code=404, detail="Το μάθημα δεν βρέθηκε!")
    return lesson


#Ενημέρωση υπαρχοντος μαθήματος
@router.put("/{lesson_id}", response_model=schemas.LessonResponse, summary="Ενημέρωση μαθήματος")
def update_lesson(lesson_id: int, updated_lesson: schemas.LessonCreate, db: Session = Depends(get_db),current_user: models.User = Depends(security.get_current_user)):

    #Ελεγχος αν υπαρχει στη ΒΔ
    db_lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()
    if db_lesson is None:
        raise HTTPException(status_code=404, detail="Το μάθημα δεν βρέθηκε!")

    #Ενημέρωση των πεδίων με τ νεα στοιχεία
    db_lesson.title = updated_lesson.title
    db_lesson.description = updated_lesson.description
    db_lesson.difficulty = updated_lesson.difficulty
    db_lesson.duration_minutes = updated_lesson.duration_minutes
    db_lesson.video_url = updated_lesson.video_url
    db_lesson.instructor_id = updated_lesson.instructor_id

    db.commit()                 #Αποθήκευση αλλαγων
    db.refresh(db_lesson)       #Ανανέωση αντικειμένοθυ
    return db_lesson


#Διαγραφή μαθήματος
@router.delete("/{lesson_id}", summary="Διαγραφή μαθήματος")
def delete_lesson(lesson_id: int, db: Session = Depends(get_db),current_user: models.User = Depends(security.get_current_user)):

    #Ελεγχος αν υπαρχει το μαάθημα στη ΒΔ
    db_lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()
    if db_lesson is None:
        raise HTTPException(status_code=404, detail="Το μάθημα δεν βρέθηκε για να διαγραφεί!")

    db.delete(db_lesson)        #Διαγραφη απο sessionn
    db.commit()                 #Οριστικοποίηση διαγργαφής στη ΒΔ
    return {"message": f"Το μάθημα με ID {lesson_id} διαγράφηκε επιτυχώς!"}