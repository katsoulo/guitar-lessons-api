from typing import Optional
from sqlalchemy.orm import Session
from fastapi import APIRouter, Depends, HTTPException, status

import models
import schemas

#Λήψη όλων των μαθημάτων με φίλτρα αναζητησης
def get_all_lessons(
    db: Session,          
    difficulty: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 10,
):
    
    query = db.query(models.Lesson)

    if difficulty:
            query = query.filter(models.Lesson.difficulty.ilike(f"%{difficulty}%"))
    
#Αναζήτηση στον τιτλο η στην πριγράφη
    if search:
        query = query.filter(
            (models.Lesson.title.ilike(f"%{search}%")) |
            (models.Lesson.description.ilike(f"%{search}%"))
            )
    
    return query.offset(skip).limit(limit).all()

#Ληψη συγκεκριμένου μαθήματος βαση id
def get_lesson_by_id( db: Session, lesson_id: int ):

    #Aναζήτηση μαθήματος στη ΒΔ
    lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()

    #ΑΝ δεν υπαρχει σφάλμα 404
    if lesson is None:
        raise HTTPException(status_code=404, detail="Το μάθημα δεν βρέθηκε!")
    
    return lesson



#Προσθήκη νέου μαθήματος
def create_lesson(db: Session, lesson: schemas.LessonCreate):

    #Ελεγχος αν δώθηκε ID καθηγητη και αν υπαρχει στην βάση
    if lesson.instructor_id:
        instructor = db.query(models.Instructor).filter(models.Instructor.id == lesson.instructor_id).first()
        if not instructor:
            raise HTTPException(status_code=404, detail="Ο καθηγητής δεν βρέθηκε!")

    #Δημιουργια αντικειμένου για την ΒΔ
    db_lesson = models.Lesson(
        title = lesson.title,
        description = lesson.description,
        difficulty = lesson.difficulty,
        duration_minutes = lesson.duration_minutes,
        video_url = lesson.video_url,
        instructor_id = lesson.instructor_id
    )

    db.add(db_lesson)           #Προσθήκη στο session
    db.commit()                 #Aποθήκευση στη Βάση
    db.refresh(db_lesson)       #Ανανέωση για λήψη του νέου ID
    return db_lesson            #Επιστροφ΄στο χρήστη



#Ενημέρωση υπαρχοντος μαθήματος
def update_lesson( db: Session, lesson_id: int, updated_lesson: schemas.LessonCreate):
    db_lesson = get_lesson_by_id(db, lesson_id)

    if updated_lesson.instructor_id:
        instructor = db.query(models.Instructor).filter(models.Instructor.id == updated_lesson.instructor_id).first()
        if not instructor:
            raise HTTPException(status_code=404, detail="Ο καθηγητής δεν βρέθηκε!")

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
def delete_lesson( db: Session, lesson_id: int):

    db_lesson = get_lesson_by_id(db, lesson_id)

    db.delete(db_lesson)        
    db.commit()                 #Οριστικοποίηση διαγργαφής στη ΒΔ
    return {"message": f"Το μάθημα με ID {lesson_id} διαγράφηκε επιτυχώς!"}