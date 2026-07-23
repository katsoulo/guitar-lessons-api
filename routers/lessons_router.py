from typing import Optional
from fastapi import APIRouter, Depends, status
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
@router.get("/", response_model=list[schemas.LessonResponse], summary="Λήψη και αναζήτηση μαθημάτων")
def get_all_lessons(
    difficulty: Optional[str] = None,
    search: Optional[str] = None,
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    return lesson_service.get_all_lessons(
        db = db,
        difficulty = difficulty,
        search = search,
        skip = skip,
        limit = limit  
    ) 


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