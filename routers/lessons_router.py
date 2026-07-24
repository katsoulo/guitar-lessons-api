from typing import Optional, List
from fastapi import APIRouter, Depends, status, Query, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from security import get_current_admin_user
from services import lesson_service

import models
import schemas


#Αρχικοποιηση τοθ Router για τα μαθήματα
router = APIRouter(
    prefix="/lessons",
    tags=["Lessons"]  #καηγοριοποίηση στο SwagerUI
)

# ===============
#ΠΡΟΣΒΑΣΙΜΑ ΣΕ ΟΛΟΥΣ

#Λήψη και αναζήτηση μαθημάτων 
@router.get("/", response_model=List[schemas.LessonResponse], summary="Λήψη και αναζήτηση μαθημάτων")
def get_all_lessons(
    db: Session = Depends(get_db),
    #Pagination
    skip: int = Query( 0, ge=0, description = "Αριθμός εγγραφών για προσπεραση"),
    limit: int = Query(10, ge=1, le=100, description = "Μεγιστος αριθμός εγγραφών ανα σελίδα"),
    #Filtering
    search : Optional[str] = Query( None, description = "Αναζήτηση στον τίτλο ή την περιγραφή"),
    difficulty: Optional[str] = Query( None, description = "Φιλτράρισμα βαση δυσκολίας(Beginner,Intermediaate,Advanced)"),
):
    query = db.query(models.Lesson)

    #Φιλτραρισμα βαση δυσκολίας
    if difficulty:
        query = query.filter(models.Lesson.difficulty.ilike(f"%{difficulty}%"))

    #Φιλτραρισμα βαση αναζήτησης στον τίτλο η την περιγραφή
    if search:
        query = query.filter((models.Lesson.title.ilike(f"%{search}%")) | (models.Lesson.description.ilike(f"%{search}%")))

    #Εφαρμογη και εκτελεση Pagination(offset,limit) 
    lessons = query.offset(skip).limit(limit).all()

    return lessons


#Ληψη συγκεκριμένου μαθήματος βαση id
@router.get("/{lesson_id}", response_model=schemas.LessonResponse, summary="Λήψη μαθήματος μέσω ID")
def get_lesson_by_id(lesson_id: int, db: Session = Depends(get_db)):
    return lesson_service.get_lesson_by_id(db, lesson_id)


# =======================
#ΑΠΑΙΤΕΙΤΑΙ ΡΟΛΟΣ ADMIN


#Προσθήκη νέου μαθήματος
@router.post("/", response_model=schemas.LessonResponse, status_code=status.HTTP_201_CREATED,summary="Προσθήκη νέου μαθήματος")
def create_lesson(lesson: schemas.LessonCreate, db: Session = Depends(get_db),admin_user: models.User = Depends(get_current_admin_user)):
    return lesson_service.create_lesson(db, lesson)            




#Ενημέρωση υπαρχοντος μαθήματος
@router.put("/{lesson_id}", response_model=schemas.LessonResponse, summary="Ενημέρωση μαθήματος")
def update_lesson(lesson_id: int, updated_lesson: schemas.LessonCreate, db: Session = Depends(get_db),admin_user: models.User = Depends(get_current_admin_user)):
    return lesson_service.update_lesson(db, lesson_id, updated_lesson)


#Διαγραφή μαθήματος
@router.delete("/{lesson_id}", summary="Διαγραφή μαθήματος")
def delete_lesson(lesson_id: int, db: Session = Depends(get_db),admin_user: models.User = Depends(get_current_admin_user)):
    return lesson_service.delete_lesson(db, lesson_id)