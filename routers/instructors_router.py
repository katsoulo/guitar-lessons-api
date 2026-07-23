from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db
from security import get_current_admin_user
from services import instructor_service


router = APIRouter(
    prefix = "/instructors",    #ολα τα endpoints ξεκινάνε "/instructos"
    tags = ["Instructors"]      #ομαδοποιηση των endpoints στο SWAGGERUI
)


#=========
#ΠΡΟΣΒΑΣΙΜΑ ΣΕ ΟΛΟΥΣ

#Ληψη όλων των καθηγητών
@router.get("/", response_model = list[schemas.InstructorResponse], summary = "Λήψη ολων των καθηγητών")
def get_all_instructors( db: Session = Depends(get_db)):
    return instructor_service.get_all_instructors(db)

#Ληψη καθηγητη μεσω ID
@router.get("{/instructor_id}", response_model= schemas.InstructorResponse, summary = "Ληψη καθηγητη μεσω ID")
def get_instructor_by_id( instructor_id: int,db: Session = Depends(get_db)):
    return instructor_service.get_instructor_by_id(db, instructor_id)


#============
#ΑΠΑΙΤΕΙΤΑΙ ΡΟΛΟΣ ADMIN

#Προσθήκη νεου καθηγητή
@router.post("/", response_model=schemas.InstructorResponse, status_code = status.HTTP_201_CREATED, summary ="Προσθήκη καθηγητή")
def create_instructor(instructor: schemas.InstructorCreate, db: Session = Depends(get_db), admin_user: models.User = Depends(get_current_admin_user)):
    return instructor_service.create_instructor(db, instructor)


#Ενημέρωση καθηγητή
@router.put("/{instructor_id}", response_model = schemas.InstructorResponse, summary = "Ενημέρωση καθηγητή")
def update_instructor(
    instructor_id: int,
    updated_instructor: schemas.InstructorCreate,
    db: Session = Depends(get_db),
    admin_user: models.User = Depends(get_current_admin_user)
):
    return instructor_service.update_instructor(db, instructor_id, updated_instructor)


#Διαγραφή καθηγητή
@router.delete("/{instructor_id}", summary = "Διαγραφή καθηγητή")
def delete_instructor(
    instructor_id: int,
    db: Session = Depends (get_db),
    admin_user: models.User = Depends(get_current_admin_user)
):
    return instructor_service.delete_instructor(db, instructor_id)
